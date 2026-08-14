import { Router, Response } from 'express';
import { authenticateToken, requireRole, AuthenticatedRequest } from '../middleware/auth';
import { LegalRetrievalService } from '../services/legalRetrievalService';
import { CitationValidatorService } from '../services/citationValidatorService';

export const legalRetrievalRouter = Router();

// GET /api/legal-retrieval/search — Search provisions with explainability metadata
legalRetrievalRouter.get('/search', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const query = req.query.q as string | undefined;
    const actShortTitle = req.query.actShortTitle as string | undefined;
    const sectionNumber = req.query.sectionNumber as string | undefined;
    const chapterNumber = req.query.chapterNumber as string | undefined;
    const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
    const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 20;

    const results = await LegalRetrievalService.searchProvisions(
      { query, actShortTitle, sectionNumber, chapterNumber, page, limit },
      req.user!.userId
    );

    return res.status(200).json({
      success: true,
      data: results,
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// GET /api/legal-retrieval/section — Retrieve specific section record (e.g. BNSS Section 479)
legalRetrievalRouter.get('/section', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const actShortTitle = req.query.actShortTitle as string;
    const sectionNumber = req.query.sectionNumber as string;

    if (!actShortTitle || !sectionNumber) {
      return res.status(400).json({
        success: false,
        error: { code: 'MISSING_PARAMS', message: 'Parameters actShortTitle and sectionNumber are required.' },
      });
    }

    const result = await LegalRetrievalService.getProvisionBySection(actShortTitle, sectionNumber, req.user!.userId);
    if (!result) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: `Section ${sectionNumber} in ${actShortTitle} not found in verified corpus.` },
      });
    }

    return res.status(200).json({ success: true, data: result });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// GET /api/legal-retrieval/provenance/:id — Retrieve full document provenance & disk SHA-256 match
legalRetrievalRouter.get('/provenance/:id', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const provenance = await LegalRetrievalService.getProvenanceInfo(req.params.id);
    return res.status(200).json({ success: true, data: provenance });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// POST /api/legal-retrieval/validate-citation — Validate citations against 1,060 provisions
legalRetrievalRouter.post('/validate-citation', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { inputText } = req.body;
    const result = await CitationValidatorService.validateCitations(inputText, req.user!.userId);

    return res.status(200).json({ success: true, data: result });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// POST /api/legal-retrieval/submit-review — Submit draft for human review
legalRetrievalRouter.post('/submit-review', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { caseId, draftText, reviewerNotes } = req.body;
    const result = await CitationValidatorService.submitForHumanReview({
      reviewerId: req.user!.userId,
      caseId,
      draftText,
      reviewerNotes,
    });

    return res.status(201).json({ success: true, data: result });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// PATCH /api/legal-retrieval/reviews/:id — Reviewer update status (HUMAN_REVIEWED or REJECTED)
legalRetrievalRouter.patch(
  '/reviews/:id',
  authenticateToken,
  requireRole(['ADVOCATE', 'LEGAL_REVIEWER', 'ADMIN']),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { newStatus, notes } = req.body;
      if (!['HUMAN_REVIEWED', 'REJECTED'].includes(newStatus)) {
        return res.status(400).json({
          success: false,
          error: { code: 'INVALID_STATUS', message: 'Status must be HUMAN_REVIEWED or REJECTED.' },
        });
      }

      const updated = await CitationValidatorService.updateHumanReviewStatus({
        reviewId: req.params.id,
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
