import { Router, Response } from 'express';
import { authenticateToken, requireRole, AuthenticatedRequest } from '../middleware/auth';
import { LegalSourceService } from '../services/legalSourceService';
import path from 'path';

export const legalSourcesRouter = Router();

// GET /api/legal-sources — List all registered legal sources
legalSourcesRouter.get('/', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const statusFilter = req.query.status as string | undefined;
    const sources = await LegalSourceService.getAllSources(statusFilter);

    return res.status(200).json({
      success: true,
      data: sources,
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// GET /api/legal-sources/:id — Get details & disk SHA-256 integrity status
legalSourcesRouter.get('/:id', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const source = await LegalSourceService.getSourceById(req.params.id);
    if (!source) {
      return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Legal source not found.' } });
    }

    const integrity = await LegalSourceService.verifyFileIntegrity(source.id);

    return res.status(200).json({
      success: true,
      data: {
        ...source,
        integrity,
      },
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// POST /api/legal-sources/scan — Scan legal-corpus directory (LEGAL_REVIEWER or ADMIN only)
legalSourcesRouter.post(
  '/scan',
  authenticateToken,
  requireRole(['LEGAL_REVIEWER', 'ADMIN']),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const corpusDir = path.join(__dirname, '../../../../legal-corpus');
      const sources = await LegalSourceService.scanCorpusDirectory(corpusDir, req.user!.userId);

      return res.status(200).json({
        success: true,
        data: sources,
      });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
    }
  }
);

// PATCH /api/legal-sources/:id/verify — Update verification status (LEGAL_REVIEWER or ADMIN only)
legalSourcesRouter.patch(
  '/:id/verify',
  authenticateToken,
  requireRole(['LEGAL_REVIEWER', 'ADMIN']),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { newStatus, notes } = req.body;

      if (!newStatus || !['PENDING_REVIEW', 'VERIFIED', 'SUPERSEDED', 'REJECTED'].includes(newStatus)) {
        return res.status(400).json({
          success: false,
          error: { code: 'INVALID_STATUS', message: 'Invalid verification status provided.' },
        });
      }

      const updated = await LegalSourceService.updateVerificationStatus({
        sourceId: req.params.id,
        reviewerId: req.user!.userId,
        newStatus,
        notes,
      });

      return res.status(200).json({
        success: true,
        data: updated,
      });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
    }
  }
);
