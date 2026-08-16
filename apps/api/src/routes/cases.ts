import { Router, Response } from 'express';
import { authenticateToken, requireRole, AuthenticatedRequest } from '../middleware/auth';
import { CaseService } from '../services/caseService';
import { AuditService } from '../services/auditService';
import { UserRole } from '@urimai-kaavalan/types';

export const casesRouter = Router();

casesRouter.get('/', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    const role = req.user!.role as UserRole;

    const cases = await CaseService.getCasesForUser(userId, role);

    await AuditService.record({
      userId,
      action: 'VIEW_CASES_LIST',
      entityType: 'CASE',
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    return res.status(200).json({ success: true, data: cases });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

casesRouter.get('/:id', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const userId = req.user!.userId;
    const role = req.user!.role as UserRole;
    const caseId = req.params.id;

    const caseData = await CaseService.getCaseById(caseId, userId, role);
    if (!caseData) {
      return res.status(404).json({
        success: false,
        error: { code: 'NOT_FOUND', message: 'Case not found.' },
      });
    }

    await AuditService.record({
      userId,
      action: 'VIEW_CASE_DETAILS',
      entityType: 'CASE',
      entityId: caseId,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    return res.status(200).json({ success: true, data: caseData });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    if (errorMsg === 'FORBIDDEN_IDOR') {
      return res.status(403).json({
        success: false,
        error: { code: 'FORBIDDEN', message: 'You are not authorized to view this case.' },
      });
    }
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

casesRouter.post('/:id/events', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const caseId = req.params.id;
    const { eventType, description, eventDate, location } = req.body;

    const event = await CaseService.addCaseEvent({
      caseId,
      eventType,
      description,
      eventDate: eventDate ? new Date(eventDate) : new Date(),
      location,
    });

    await AuditService.record({
      userId: req.user!.userId,
      action: 'ADD_CASE_TIMELINE_EVENT',
      entityType: 'CASE_EVENT',
      entityId: event.id,
      ipAddress: req.ip,
    });

    return res.status(201).json({ success: true, data: event });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

casesRouter.post(
  '/:id/assignments',
  authenticateToken,
  requireRole(['DLSA', 'ADMIN']),
  async (req: AuthenticatedRequest, res: Response) => {
    try {
      const caseId = req.params.id;
      const { targetUserId, roleAssigned } = req.body;

      const result = await CaseService.assignUserToCase(caseId, targetUserId, roleAssigned as UserRole);

      await AuditService.record({
        userId: req.user!.userId,
        action: 'DLSA_ASSIGN_STAKEHOLDER',
        entityType: 'CASE_ASSIGNMENT',
        entityId: caseId,
        payload: { targetUserId, roleAssigned },
        ipAddress: req.ip,
      });

      return res.status(200).json({ success: true, data: result });
    } catch (err: unknown) {
      const errorMsg = err instanceof Error ? err.message : 'Unknown error';
      return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
    }
  }
);

// Get latest bail eligibility assessment
casesRouter.get('/:id/eligibility', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const caseId = req.params.id;
    const { BailEligibilityService } = await import('../services/bailEligibilityService');
    
    let assessment = await BailEligibilityService.getLatestAssessment(caseId);
    if (!assessment) {
      // Evaluate on-the-fly if not evaluated yet
      assessment = await BailEligibilityService.evaluateCase({ caseId });
    }

    return res.status(200).json({ success: true, data: assessment });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// Run fresh bail eligibility assessment
casesRouter.post('/:id/eligibility/evaluate', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const caseId = req.params.id;
    const { isFirstTimeOffender, maxSentenceYears, custodyDaysServed, chargesheetFiled, isBailable } = req.body;
    const { BailEligibilityService } = await import('../services/bailEligibilityService');

    const assessment = await BailEligibilityService.evaluateCase({
      caseId,
      isFirstTimeOffender,
      maxSentenceYears,
      custodyDaysServed,
      chargesheetFiled,
      isBailable,
    });

    await AuditService.record({
      userId: req.user!.userId,
      action: 'EVALUATE_BAIL_ELIGIBILITY',
      entityType: 'BAIL_ASSESSMENT',
      entityId: assessment.id,
      ipAddress: req.ip,
    });

    return res.status(200).json({ success: true, data: assessment });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// Human legal reviewer signoff / override
casesRouter.post('/:id/eligibility/review', authenticateToken, requireRole(['ADVOCATE', 'DLSA', 'LEGAL_REVIEWER', 'ADMIN']), async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { assessmentId, reviewStatus, notes, overrideReason } = req.body;
    const reviewerId = req.user!.userId;
    const { BailEligibilityService } = await import('../services/bailEligibilityService');

    const result = await BailEligibilityService.updateHumanReview(
      assessmentId,
      reviewerId,
      reviewStatus,
      notes,
      overrideReason
    );

    await AuditService.record({
      userId: reviewerId,
      action: 'HUMAN_REVIEW_BAIL_ASSESSMENT',
      entityType: 'HUMAN_REVIEW',
      entityId: assessmentId,
      payload: { reviewStatus, notes, overrideReason },
      ipAddress: req.ip,
    });

    return res.status(200).json({ success: true, data: result });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

