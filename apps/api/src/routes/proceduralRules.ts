import { Router, Response } from 'express';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth';
import { ProceduralRuleService } from '../services/proceduralRuleService';

export const proceduralRulesRouter = Router();

// GET /api/procedural-rules — Query procedural knowledge rules
proceduralRulesRouter.get('/', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const roleBoundary = req.query.roleBoundary as string | undefined;
    const rules = roleBoundary
      ? await ProceduralRuleService.getRulesByRole(roleBoundary)
      : await ProceduralRuleService.getAllRules();

    return res.status(200).json({ success: true, data: rules });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// GET /api/procedural-rules/:id — Query specific procedural rule
proceduralRulesRouter.get('/:id', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const rule = await ProceduralRuleService.getRuleById(req.params.id);
    if (!rule) {
      return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Procedural rule not found.' } });
    }
    return res.status(200).json({ success: true, data: rule });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});
