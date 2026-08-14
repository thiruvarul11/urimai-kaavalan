import { describe, it, expect, beforeAll } from 'vitest';
import path from 'path';
import { LegalSourceService } from '../apps/api/src/services/legalSourceService';
import { LegalProvisionService } from '../apps/api/src/services/legalProvisionService';
import { LegalRuleService } from '../apps/api/src/services/legalRuleService';
import { ProceduralRuleService } from '../apps/api/src/services/proceduralRuleService';
import { DecisionSupportService } from '../apps/api/src/services/decisionSupportService';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const corpusDir = path.join(__dirname, '../legal-corpus');

describe('Phase 2D Legal Rules, Procedural Knowledge & Decision Support Test Suite', () => {
  beforeAll(async () => {
    await LegalSourceService.scanCorpusDirectory(corpusDir);
    await LegalProvisionService.ingestAllCorpusSources();
  }, 60000);

  it('Creates a versioned LegalRule linked to a verified LegalProvision with full provenance', async () => {
    const reviewer = await prisma.user.findFirst({ where: { role: 'LEGAL_REVIEWER' } });
    expect(reviewer).toBeDefined();

    const bnss479 = await prisma.legalProvision.findFirst({
      where: { sectionNumber: '479', actName: { contains: 'Nagarik' } },
    });
    expect(bnss479).toBeDefined();

    const uniqueCode = `TEST-RULE-BNSS-479-${Date.now()}`;
    const rule = await LegalRuleService.createRule(
      {
        ruleCode: uniqueCode,
        title: 'Test Undertrial Detention Rule',
        description: 'Test rule description',
        sourceLegalProvisionId: bnss479!.id,
      },
      reviewer!.id
    );

    expect(rule.ruleCode).toBe(uniqueCode);
    expect(rule.status).toBe('DRAFT');
    expect(rule.sourceLegalProvisionId).toBe(bnss479!.id);
    expect(rule.sourceHash).toBe(bnss479!.sourceHash);
  });

  it('Rejects LegalRule creation if sourceLegalProvisionId is invalid or missing', async () => {
    const reviewer = await prisma.user.findFirst({ where: { role: 'LEGAL_REVIEWER' } });

    await expect(
      LegalRuleService.createRule(
        {
          ruleCode: `TEST-RULE-INVALID-${Date.now()}`,
          title: 'Invalid Provenance Rule',
          description: 'Description',
          sourceLegalProvisionId: 'non-existent-uuid-12345',
        },
        reviewer!.id
      )
    ).rejects.toThrow('INVALID_PROVENANCE');
  });

  it('Supports rule status verification workflow (DRAFT -> VERIFIED)', async () => {
    const reviewer = await prisma.user.findFirst({ where: { role: 'LEGAL_REVIEWER' } });
    const rule = await prisma.legalRule.findFirst({ where: { ruleCode: 'RULE-BNSS-479-UNDERTRIAL-BAIL' } });
    expect(rule).toBeDefined();

    const updated = await LegalRuleService.updateRuleStatus({
      ruleId: rule!.id,
      reviewerId: reviewer!.id,
      newStatus: 'VERIFIED',
      notes: 'Verified against Gazette of India text.',
    });

    expect(updated.status).toBe('VERIFIED');
  });

  it('Tags procedural requirements needing un-imported sources as SOURCE_REQUIRED', async () => {
    const ecourtsRule = await prisma.proceduralRule.findFirst({ where: { ruleCode: 'PROC-ECOURTS-GATEWAY-SYNC' } });
    expect(ecourtsRule).toBeDefined();
    expect(ecourtsRule?.sourceStatus).toBe('SOURCE_REQUIRED');
  });

  it('Evaluates Decision Support and ALWAYS outputs recommendationStatus REVIEW REQUIRED', async () => {
    const evaluation = await DecisionSupportService.evaluateDecisionSupport({
      requestType: 'UNDER_TRIAL_BAIL_CHECK',
      factualInputs: {
        custodyDays: 180,
        maxSentenceYears: 7,
        offenceSection: 'Section 303 BNS',
        hasChargesheetBeenFiled: false,
      },
    });

    expect(evaluation.humanReviewRequired).toBe(true);
    expect(evaluation.recommendationStatus).toBe('REVIEW REQUIRED');
    expect(evaluation.generatedExplanation).toContain('REVIEW REQUIRED');
    expect(evaluation.generatedExplanation).not.toContain('BAIL APPROVED');
    expect(evaluation.generatedExplanation).not.toContain('CONVICT');
    expect(evaluation.verifiedLegalSources.length).toBeGreaterThan(0);
  });

  it('Logs explicit HumanOverrideLog entries upon advocate or reviewer decision', async () => {
    const advocate = await prisma.user.findFirst({ where: { role: 'ADVOCATE' } });
    expect(advocate).toBeDefined();

    const evaluation = await DecisionSupportService.evaluateDecisionSupport({
      requestType: 'UNDER_TRIAL_BAIL_CHECK',
      factualInputs: { custodyDays: 100, maxSentenceYears: 5, offenceSection: '303 BNS' },
    });

    const override = await DecisionSupportService.overrideDecisionSupport({
      recordId: evaluation.id,
      reviewerId: advocate!.id,
      action: 'ACCEPT',
      reviewerNotes: 'Approved for filing before Magistrate court based on Section 479 BNSS.',
    });

    expect(override.overrideLog.action).toBe('ACCEPT');
    expect(override.overrideLog.reviewerId).toBe(advocate!.id);
    expect(override.updatedRecord.reviewerDecision).toBe('ACCEPT');
  });

  it('Records audit logs for legal rule creation and decision support evaluation', async () => {
    const evalAudit = await prisma.auditLog.findFirst({
      where: { action: 'EVALUATE_DECISION_SUPPORT' },
    });
    expect(evalAudit).toBeDefined();

    const overrideAudit = await prisma.auditLog.findFirst({
      where: { action: 'LOG_HUMAN_OVERRIDE' },
    });
    expect(overrideAudit).toBeDefined();
  });
});
