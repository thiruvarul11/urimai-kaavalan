import { Router, Response } from 'express';
import { authenticateToken, requireRole, AuthenticatedRequest } from '../middleware/auth';
import { LegalProvisionService } from '../services/legalProvisionService';

export const legalProvisionsRouter = Router();

// GET /api/legal-provisions — Query extracted legal provisions with provenance
legalProvisionsRouter.get('/', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const actShortTitle = req.query.actShortTitle as string | undefined;
    const sectionNumber = req.query.sectionNumber as string | undefined;
    const chapterNumber = req.query.chapterNumber as string | undefined;

    const provisions = await LegalProvisionService.getProvisions({
      actShortTitle,
      sectionNumber,
      chapterNumber,
    });

    return res.status(200).json({
      success: true,
      data: provisions,
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// GET /api/legal-provisions/:id — Get provision detail with exact PDF page and SHA-256 provenance
legalProvisionsRouter.get('/:id', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const provision = await LegalProvisionService.getProvisionById(req.params.id);
    if (!provision) {
      return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Legal provision not found.' } });
    }

    return res.status(200).json({
      success: true,
      data: provision,
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// POST /api/legal-provisions/ingest-all — Trigger PDF section ingestion (LEGAL_REVIEWER or ADMIN)
legalProvisionsRouter.post(
  '/ingest-all',
  authenticateToken,
  requireRole(['LEGAL_REVIEWER', 'ADMIN']),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const results = await LegalProvisionService.ingestAllCorpusSources(req.user!.userId);

      return res.status(200).json({
        success: true,
        data: results,
      });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
    }
  }
);
