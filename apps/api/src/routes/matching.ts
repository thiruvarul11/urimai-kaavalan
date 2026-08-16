import { Router, Response } from 'express';
import { authenticateToken, requireRole, AuthenticatedRequest } from '../middleware/auth';
import { MatchingService } from '../services/matchingService';
import { CaseService } from '../services/caseService';
import { AuditService } from '../services/auditService';
import { UserRole } from '@urimai-kaavalan/types';

export const matchingRouter = Router();

matchingRouter.post('/recommend-lawyer', authenticateToken, requireRole(['DLSA', 'ADMIN']), async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { caseId, district, language } = req.body;
    const candidates = await MatchingService.recommendLawyers(caseId, district, language);

    return res.status(200).json({ success: true, data: candidates });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

matchingRouter.post('/recommend-plv', authenticateToken, requireRole(['DLSA', 'ADMIN']), async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { caseId, district, language } = req.body;
    const candidates = await MatchingService.recommendPLVs(caseId, district, language);

    return res.status(200).json({ success: true, data: candidates });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

matchingRouter.post('/assign', authenticateToken, requireRole(['DLSA', 'ADMIN']), async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { caseId, targetUserId, roleAssigned } = req.body;

    const assignment = await CaseService.assignUserToCase(caseId, targetUserId, roleAssigned as UserRole);

    await AuditService.record({
      userId: req.user!.userId,
      action: 'DLSA_MATCH_AND_ASSIGN',
      entityType: 'CASE_ASSIGNMENT',
      entityId: caseId,
      payload: { targetUserId, roleAssigned },
      ipAddress: req.ip,
    });

    return res.status(200).json({ success: true, data: assignment });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});
