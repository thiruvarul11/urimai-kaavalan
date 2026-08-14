import { Router, Response } from 'express';
import { authenticateToken, requireRole, AuthenticatedRequest } from '../middleware/auth';
import { LegalRuleService } from '../services/legalRuleService';

export const legalRulesRouter = Router();

// GET /api/legal-rules — Query registered legal rules
legalRulesRouter.get('/', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const statusFilter = req.query.status as string | undefined;
    const rules = await LegalRuleService.getAllRules(statusFilter);

    return res.status(200).json({ success: true, data: rules });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// GET /api/legal-rules/:id — Query legal rule detail with provision provenance
legalRulesRouter.get('/:id', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const rule = await LegalRuleService.getRuleById(req.params.id);
    if (!rule) {
      return res.status(404).json({ success: false, error: { code: 'NOT_FOUND', message: 'Legal rule not found.' } });
    }
    return res.status(200).json({ success: true, data: rule });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// POST /api/legal-rules — Create versioned legal rule with mandatory LegalProvision provenance (LEGAL_REVIEWER or ADMIN)
legalRulesRouter.post(
  '/',
  authenticateToken,
  requireRole(['LEGAL_REVIEWER', 'ADMIN']),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { ruleCode, title, description, jurisdiction, sourceLegalProvisionId, effectiveFrom } = req.body;

      if (!ruleCode || !title || !sourceLegalProvisionId) {
        return res.status(400).json({
          success: false,
          error: { code: 'MISSING_FIELDS', message: 'ruleCode, title, and sourceLegalProvisionId are required.' },
        });
      }

      const rule = await LegalRuleService.createRule(
        {
          ruleCode,
          title,
          description,
          jurisdiction,
          sourceLegalProvisionId,
          effectiveFrom: effectiveFrom ? new Date(effectiveFrom) : undefined,
        },
        req.user!.userId
      );

      return res.status(201).json({ success: true, data: rule });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      if (errorMsg.startsWith('INVALID_PROVENANCE')) {
        return res.status(400).json({ success: false, error: { code: 'INVALID_PROVENANCE', message: errorMsg } });
      }
      return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
    }
  }
);

// PATCH /api/legal-rules/:id/review — Update rule status (VERIFIED / SUPERSEDED) (LEGAL_REVIEWER or ADMIN)
legalRulesRouter.patch(
  '/:id/review',
  authenticateToken,
  requireRole(['LEGAL_REVIEWER', 'ADMIN']),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const { newStatus, notes } = req.body;

      const updated = await LegalRuleService.updateRuleStatus({
        ruleId: req.params.id,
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
