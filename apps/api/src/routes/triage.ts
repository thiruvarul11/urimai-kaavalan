import { Router, Response } from 'express';
import { authenticateToken, requireRole, AuthenticatedRequest } from '../middleware/auth';
import { TriageService } from '../services/triageService';

export const triageRouter = Router();

triageRouter.get('/queue', authenticateToken, requireRole(['DLSA', 'ADMIN']), async (req: AuthenticatedRequest, res: Response) => {
  try {
    const district = req.query.district as string | undefined;
    const queue = await TriageService.getDLSAPriorityQueue(district);

    return res.status(200).json({ success: true, data: queue });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

triageRouter.post('/evaluate/:caseId', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const caseId = req.params.caseId;
    const result = await TriageService.calculateCasePriority(caseId);

    return res.status(200).json({ success: true, data: result });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});
