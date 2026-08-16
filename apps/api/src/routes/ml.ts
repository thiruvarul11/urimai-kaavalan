import { Router, Response } from 'express';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth';
import { MLService } from '../services/mlService';
import { AuditService } from '../services/auditService';

export const mlRouter = Router();

mlRouter.post('/risk-assess', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { custodyDaysServed, statutoryMaxSentenceDays, chargesheetFiled, offenseCategory, isFirstTimeOffender } = req.body;

    const result = await MLService.assessBailRisk({
      custodyDaysServed: Number(custodyDaysServed) || 45,
      statutoryMaxSentenceDays: Number(statutoryMaxSentenceDays) || 1095,
      chargesheetFiled: Boolean(chargesheetFiled),
      offenseCategory: offenseCategory || 'PROPERTY',
      isFirstTimeOffender: isFirstTimeOffender !== false,
    });

    await AuditService.record({
      userId: req.user!.userId,
      action: 'RUN_ML_RISK_ASSESSMENT',
      entityType: 'ML_MODEL',
      entityId: result.modelId,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    return res.status(200).json({ success: true, data: result });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

mlRouter.post('/anomaly-detect', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { caseId, caseCategory, actualDaysInCustody, expectedBaselineDays } = req.body;

    const result = await MLService.detectDurationAnomaly({
      caseId: caseId || 'demo-case-1',
      caseCategory: caseCategory || 'UNDERTRIAL_REMAND',
      actualDaysInCustody: Number(actualDaysInCustody) || 120,
      expectedBaselineDays: Number(expectedBaselineDays) || 60,
    });

    await AuditService.record({
      userId: req.user!.userId,
      action: 'RUN_DURATION_ANOMALY_DETECTION',
      entityType: 'ML_MODEL',
      entityId: caseId || 'demo-case-1',
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    return res.status(200).json({ success: true, data: result });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});
