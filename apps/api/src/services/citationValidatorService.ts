import { PrismaClient } from '@prisma/client';
import { CitationValidationResult, ExplainableSearchResult } from '@urimai-kaavalan/types';
import { LegalRetrievalService } from './legalRetrievalService';
import { AuditService } from './auditService';

const prisma = new PrismaClient();

export class CitationValidatorService {
  /**
   * Enforces "No Citation = No Legal Claim".
   * Validates draft legal text against the 1,060 verified provisions in database.
   */
  static async validateCitations(inputText: string, userId?: string): Promise<CitationValidationResult> {
    if (!inputText || inputText.trim().length === 0) {
      return {
        isValid: false,
        citationsCount: 0,
        validCitationsCount: 0,
        invalidCitations: [],
        verifiedProvisions: [],
        rejectionReason: 'NO_TEXT_PROVIDED: Input text cannot be empty.',
      };
    }

    // Pattern matcher for statutory section citations e.g. "Section 479 BNSS", "Section 103 BNS", "Section 66 BSA", "Section 9999 BNSS", "IPC Section 302"
    const citationPattern = /(?:Section|Sec\.)\s+(\d+[A-Z]?)\s+([A-Z]{2,10})/gi;
    const matches = Array.from(inputText.matchAll(citationPattern));

    if (matches.length === 0) {
      // Enforce NO CITATION = NO LEGAL CLAIM rule
      const validationRecord = await prisma.legalCitationValidation.create({
        data: {
          userId: userId || undefined,
          inputText,
          isValid: false,
          validCitations: JSON.stringify([]),
          invalidCitations: JSON.stringify([]),
          rejectionReason: 'NO_CITATION_NO_LEGAL_CLAIM: Text contains no statutory source citations.',
        },
      });

      await AuditService.record({
        userId,
        action: 'VALIDATE_LEGAL_CITATIONS',
        entityType: 'CITATION_VALIDATION',
        entityId: validationRecord.id,
        payload: { isValid: false, reason: 'NO_CITATION_NO_LEGAL_CLAIM' },
      });

      return {
        isValid: false,
        citationsCount: 0,
        validCitationsCount: 0,
        invalidCitations: [],
        verifiedProvisions: [],
        rejectionReason: 'NO_CITATION_NO_LEGAL_CLAIM: AI/Legal explanations must cite a verified statutory provision in the corpus.',
      };
    }

    const verifiedProvisions: ExplainableSearchResult[] = [];
    const invalidCitations: string[] = [];

    for (const match of matches) {
      const sectionNum = match[1];
      const actRaw = match[2].toUpperCase();

      // Normalize Act code e.g. BNSS, BNS, BSA
      const actShortTitle = actRaw.includes('BNSS') ? 'BNSS' : actRaw.includes('BNS') ? 'BNS' : actRaw.includes('BSA') ? 'BSA' : actRaw;

      const found = await LegalRetrievalService.getProvisionBySection(actShortTitle, sectionNum);

      if (found) {
        verifiedProvisions.push(found);
      } else {
        invalidCitations.push(`${match[0]} (Section ${sectionNum} in ${actShortTitle} not found in verified corpus)`);
      }
    }

    const isValid = invalidCitations.length === 0 && verifiedProvisions.length > 0;
    const rejectionReason = !isValid
      ? `HALLUCINATED_CITATION_DETECTED: Found ${invalidCitations.length} invalid citation(s): ${invalidCitations.join(', ')}`
      : undefined;

    const validationRecord = await prisma.legalCitationValidation.create({
      data: {
        userId: userId || undefined,
        inputText,
        isValid,
        validCitations: JSON.stringify(verifiedProvisions.map((p) => p.provisionId)),
        invalidCitations: JSON.stringify(invalidCitations),
        rejectionReason,
      },
    });

    await AuditService.record({
      userId,
      action: 'VALIDATE_LEGAL_CITATIONS',
      entityType: 'CITATION_VALIDATION',
      entityId: validationRecord.id,
      payload: { isValid, validCount: verifiedProvisions.length, invalidCount: invalidCitations.length },
    });

    return {
      isValid,
      citationsCount: matches.length,
      validCitationsCount: verifiedProvisions.length,
      invalidCitations,
      verifiedProvisions,
      rejectionReason,
    };
  }

  /**
   * Submits a draft for human advocate review.
   */
  static async submitForHumanReview(params: {
    reviewerId: string;
    caseId?: string;
    draftText: string;
    reviewerNotes?: string;
  }) {
    const validation = await this.validateCitations(params.draftText, params.reviewerId);
    const initialStatus = validation.isValid ? 'SOURCE_VALIDATED' : 'HUMAN_REVIEW_REQUIRED';

    const review = await prisma.humanLegalReview.create({
      data: {
        reviewerId: params.reviewerId,
        caseId: params.caseId,
        draftText: params.draftText,
        reviewStatus: initialStatus,
        reviewerNotes: params.reviewerNotes || (validation.isValid ? 'Automated citation check passed.' : validation.rejectionReason),
      },
    });

    await AuditService.record({
      userId: params.reviewerId,
      action: 'SUBMIT_HUMAN_LEGAL_REVIEW',
      entityType: 'HUMAN_LEGAL_REVIEW',
      entityId: review.id,
      payload: { status: initialStatus },
    });

    return { review, validation };
  }

  /**
   * Allows an authorized advocate / legal reviewer to approve or reject a draft.
   */
  static async updateHumanReviewStatus(params: {
    reviewId: string;
    reviewerId: string;
    newStatus: 'HUMAN_REVIEWED' | 'REJECTED';
    notes?: string;
  }) {
    const existing = await prisma.humanLegalReview.findUnique({ where: { id: params.reviewId } });
    if (!existing) throw new Error('Human legal review record not found.');

    const updated = await prisma.humanLegalReview.update({
      where: { id: params.reviewId },
      data: {
        reviewStatus: params.newStatus,
        reviewerNotes: params.notes ? `${existing.reviewerNotes || ''}\n[Review Update]: ${params.notes}` : existing.reviewerNotes,
        reviewedAt: new Date(),
      },
    });

    await AuditService.record({
      userId: params.reviewerId,
      action: 'UPDATE_HUMAN_LEGAL_REVIEW',
      entityType: 'HUMAN_LEGAL_REVIEW',
      entityId: params.reviewId,
      payload: { previousStatus: existing.reviewStatus, newStatus: params.newStatus, notes: params.notes },
    });

    return updated;
  }
}
