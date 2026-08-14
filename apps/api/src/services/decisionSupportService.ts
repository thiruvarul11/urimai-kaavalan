import { PrismaClient } from '@prisma/client';
import { DecisionSupportEvaluationInput, DecisionSupportEvaluationResult } from '@urimai-kaavalan/types';
import { LegalRetrievalService } from './legalRetrievalService';
import { CitationValidatorService } from './citationValidatorService';
import { AuditService } from './auditService';

const prisma = new PrismaClient();

export class DecisionSupportService {
  /**
   * Evaluates structured facts against statutory rules.
   * CORE RULE: Output is ALWAYS "REVIEW REQUIRED". Never automated verdicts.
   */
  static async evaluateDecisionSupport(
    input: DecisionSupportEvaluationInput,
    userId?: string
  ): Promise<DecisionSupportEvaluationResult> {
    const factualInputs = input.factualInputs || {};
    const missingInformation: string[] = [];
    const proceduralWarnings: string[] = [];
    const verifiedLegalSources: any[] = [];
    const applicableRules: any[] = [];

    // 1. Fact Completeness Assessment
    if (factualInputs.custodyDays === undefined) {
      missingInformation.push('Duration of judicial custody in days');
    }
    if (!factualInputs.offenceSection) {
      missingInformation.push('Statutory offence section number');
    }
    if (factualInputs.hasChargesheetBeenFiled === undefined) {
      missingInformation.push('Chargesheet filing status (60-day / 90-day milestone)');
    }

    // 2. Query Applicable Statutory Provisions (e.g., BNSS Section 479 for undertrial custody)
    const bnss479 = await LegalRetrievalService.getProvisionBySection('BNSS', '479');
    if (bnss479) {
      verifiedLegalSources.push(bnss479);

      // Evaluate 1/2 max sentence undertrial detention threshold
      if (factualInputs.custodyDays && factualInputs.maxSentenceYears) {
        const halfSentenceDays = (factualInputs.maxSentenceYears * 365) / 2;
        if (factualInputs.custodyDays >= halfSentenceDays) {
          proceduralWarnings.push(
            `Statutory undertrial custody milestone reached (${factualInputs.custodyDays} days custody exceeds 1/2 maximum sentence of ${halfSentenceDays} days under Section 479 BNSS).`
          );
        }
      }
    }

    // 3. Query Active Legal Rules in DB
    const dbRules = await prisma.legalRule.findMany({
      where: { status: 'VERIFIED' },
      include: { sourceLegalProvision: true },
    });
    applicableRules.push(...dbRules);

    // 4. Synthesize Human-Supervised Explanation
    const explanation = `[HUMAN-SUPERVISED DECISION SUPPORT SUMMARY]
Evaluation Request: ${input.requestType}
Extracted Facts: Custody Duration: ${factualInputs.custodyDays || 'Unknown'} days | Offence: ${factualInputs.offenceSection || 'Unspecified'} | Chargesheet Filed: ${factualInputs.hasChargesheetBeenFiled ?? 'Unknown'}.
Verified Provisions: ${verifiedLegalSources.map((s) => `${s.actShortTitle} Section ${s.sectionNumber} (Page ${s.pageNumber})`).join(', ')}.
Procedural Status: ${proceduralWarnings.length > 0 ? proceduralWarnings.join(' ') : 'Standard procedural timeline.'}
Missing Information: ${missingInformation.length > 0 ? missingInformation.join(', ') : 'None'}.
Status: REVIEW REQUIRED. Formal sign-off by LADCS Panel Advocate or Judicial Authority required prior to court submission.`;

    // 5. Perform Citation Validation
    const citationCheck = await CitationValidatorService.validateCitations(explanation, userId);

    // 6. Record Decision Support Record (ALWAYS recommendationStatus: "REVIEW REQUIRED")
    const record = await prisma.decisionSupportRecord.create({
      data: {
        caseId: input.caseId,
        requestType: input.requestType,
        factualInputs: JSON.stringify(factualInputs),
        verifiedLegalSources: JSON.stringify(verifiedLegalSources),
        applicableRules: JSON.stringify(applicableRules),
        missingInformation: JSON.stringify(missingInformation),
        proceduralWarnings: JSON.stringify(proceduralWarnings),
        humanReviewRequired: true,
        recommendationStatus: 'REVIEW REQUIRED',
        generatedExplanation: explanation,
        citationValidationStatus: citationCheck.isValid ? 'VALIDATED' : 'CITATION_FAILED',
        reviewerId: userId,
      },
    });

    await AuditService.record({
      userId,
      action: 'EVALUATE_DECISION_SUPPORT',
      entityType: 'DECISION_SUPPORT',
      entityId: record.id,
      payload: {
        requestType: input.requestType,
        recommendationStatus: 'REVIEW REQUIRED',
        humanReviewRequired: true,
      },
    });

    return {
      id: record.id,
      caseId: record.caseId || undefined,
      requestType: record.requestType,
      factualInputs,
      verifiedLegalSources,
      applicableRules,
      missingInformation,
      proceduralWarnings,
      humanReviewRequired: true,
      recommendationStatus: 'REVIEW REQUIRED',
      generatedExplanation: explanation,
      citationValidationStatus: record.citationValidationStatus,
      createdAt: record.createdAt,
    };
  }

  /**
   * Log explicit human advocate / judicial override.
   */
  static async overrideDecisionSupport(params: {
    recordId: string;
    reviewerId: string;
    action: 'ACCEPT' | 'REJECT' | 'MODIFY' | 'REQUEST_MORE_INFO' | 'ESCALATE';
    reviewerNotes: string;
    overrideDecision?: string;
  }) {
    const record = await prisma.decisionSupportRecord.findUnique({ where: { id: params.recordId } });
    if (!record) throw new Error('DecisionSupportRecord not found.');

    // Log explicit HumanOverrideLog entry
    const overrideLog = await prisma.humanOverrideLog.create({
      data: {
        decisionSupportRecordId: record.id,
        reviewerId: params.reviewerId,
        action: params.action,
        originalOutput: record.generatedExplanation,
        reviewerNotes: params.reviewerNotes,
      },
    });

    // Update DecisionSupportRecord
    const updatedRecord = await prisma.decisionSupportRecord.update({
      where: { id: params.recordId },
      data: {
        reviewerId: params.reviewerId,
        reviewerDecision: params.action,
        overrideReason: params.reviewerNotes,
      },
    });

    await AuditService.record({
      userId: params.reviewerId,
      action: 'LOG_HUMAN_OVERRIDE',
      entityType: 'HUMAN_OVERRIDE',
      entityId: overrideLog.id,
      payload: {
        recordId: record.id,
        action: params.action,
        notes: params.reviewerNotes,
      },
    });

    return { updatedRecord, overrideLog };
  }

  static async getRecordById(id: string) {
    return prisma.decisionSupportRecord.findUnique({
      where: { id },
      include: { humanOverrides: { include: { reviewer: true } } },
    });
  }
}
