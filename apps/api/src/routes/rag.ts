import { Router, Response } from 'express';
import { authenticateToken, requireRole, AuthenticatedRequest } from '../middleware/auth';
import { EmbeddingService } from '../services/embeddingService';
import { RAGService } from '../services/ragService';

export const ragRouter = Router();

// POST /api/rag/embeddings/generate-corpus — Index all 1,060 provisions into vector embeddings (ADMIN or LEGAL_REVIEWER)
ragRouter.post(
  '/embeddings/generate-corpus',
  authenticateToken,
  requireRole(['LEGAL_REVIEWER', 'ADMIN']),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const indexedCount = await EmbeddingService.indexAllProvisions(req.user!.userId);
      return res.status(200).json({
        success: true,
        data: { message: `Successfully indexed ${indexedCount} provisions into vector embedding chunks.`, indexedCount },
      });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
    }
  }
);

// POST /api/rag/search-vector — Vector cosine similarity search
ragRouter.post('/search-vector', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { queryText, limit } = req.body;
    if (!queryText) {
      return res.status(400).json({ success: false, error: { code: 'MISSING_QUERY', message: 'queryText is required.' } });
    }

    const results = await EmbeddingService.searchVector(queryText, limit || 5);
    return res.status(200).json({ success: true, data: results });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// POST /api/rag/draft-petition — Generate human-supervised RAG petition draft (ADVOCATE, DLSA, LEGAL_REVIEWER, ADMIN)
ragRouter.post(
  '/draft-petition',
  authenticateToken,
  requireRole(['ADVOCATE', 'DLSA', 'LEGAL_REVIEWER', 'ADMIN']),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { caseId, petitionType, accusedName, offenceSection, custodyDays, maxSentenceYears, courtName, additionalFacts } = req.body;

      if (!petitionType) {
        return res.status(400).json({ success: false, error: { code: 'MISSING_FIELDS', message: 'petitionType is required.' } });
      }

      const draft = await RAGService.generatePetitionDraft(
        {
          caseId,
          petitionType,
          accusedName,
          offenceSection,
          custodyDays,
          maxSentenceYears,
          courtName,
          additionalFacts,
        },
        req.user!.userId
      );

      return res.status(201).json({ success: true, data: draft });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
    }
  }
);

// GET /api/rag/drafts — List user petition drafts
ragRouter.get('/drafts', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const drafts = await RAGService.getDraftsForUser(req.user!.userId);
    return res.status(200).json({ success: true, data: drafts });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// GET /api/rag/drafts/:id — Get draft petition detail
ragRouter.get('/drafts/:id', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const draft = await RAGService.getDraftById(req.params.id);
    if (!draft) {
      return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Draft petition not found.' } });
    }
    return res.status(200).json({ success: true, data: draft });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// PATCH /api/rag/drafts/:id/review — Advocate sign-off endpoint (HUMAN_REVIEWED or REJECTED)
ragRouter.patch(
  '/drafts/:id/review',
  authenticateToken,
  requireRole(['ADVOCATE', 'DLSA', 'LEGAL_REVIEWER', 'ADMIN']),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { newStatus, notes } = req.body;
      if (!['HUMAN_REVIEWED', 'REJECTED'].includes(newStatus)) {
        return res.status(400).json({ success: false, error: { code: 'INVALID_STATUS', message: 'Status must be HUMAN_REVIEWED or REJECTED.' } });
      }

      const updated = await RAGService.reviewPetitionDraft({
        draftId: req.params.id,
        reviewerId: req.user!.userId,
        newStatus,
        notes,
      });

      return res.status(200).json({ success: true, data: updated });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
    }
  }
);
