import { Router, Response } from 'express';
import { authenticateToken, requireRole, AuthenticatedRequest } from '../middleware/auth';
import { DecisionSupportService } from '../services/decisionSupportService';

export const decisionSupportRouter = Router();

// POST /api/decision-support/evaluate — Fact evaluator (ALWAYS outputs REVIEW REQUIRED)
decisionSupportRouter.post('/evaluate', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { caseId, requestType, factualInputs } = req.body;

    if (!requestType) {
      return res.status(400).json({
        success: false,
        error: { code: 'MISSING_FIELDS', message: 'requestType is required.' },
      });
    }

    const evaluation = await DecisionSupportService.evaluateDecisionSupport(
      { caseId, requestType, factualInputs },
      req.user!.userId
    );

    return res.status(200).json({ success: true, data: evaluation });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// GET /api/decision-support/:id — Query decision support record
decisionSupportRouter.get('/:id', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const record = await DecisionSupportService.getRecordById(req.params.id);
    if (!record) {
      return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Decision support record not found.' } });
    }
    return res.status(200).json({ success: true, data: record });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// POST /api/decision-support/:id/override — Log human advocate / judicial override
decisionSupportRouter.post(
  '/:id/override',
  authenticateToken,
  requireRole(['ADVOCATE', 'DLSA', 'COURT', 'JUDICIAL_RESEARCH', 'LEGAL_REVIEWER', 'ADMIN']),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { action, reviewerNotes, overrideDecision } = req.body;

      if (!action || !['ACCEPT', 'REJECT', 'MODIFY', 'REQUEST_MORE_INFO', 'ESCALATE'].includes(action)) {
        return res.status(400).json({
          success: false,
          error: { code: 'INVALID_ACTION', message: 'Action must be ACCEPT, REJECT, MODIFY, REQUEST_MORE_INFO, or ESCALATE.' },
        });
      }

      if (!reviewerNotes) {
        return res.status(400).json({
          success: false,
          error: { code: 'MISSING_NOTES', message: 'reviewerNotes is required for human override.' },
        });
      }

      const result = await DecisionSupportService.overrideDecisionSupport({
        recordId: req.params.id,
        reviewerId: req.user!.userId,
        action,
        reviewerNotes,
        overrideDecision,
      });

      return res.status(200).json({ success: true, data: result });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
    }
  }
);
