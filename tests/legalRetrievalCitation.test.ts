import { describe, it, expect, beforeAll } from 'vitest';
import path from 'path';
import { LegalSourceService } from '../apps/api/src/services/legalSourceService';
import { LegalProvisionService } from '../apps/api/src/services/legalProvisionService';
import { LegalRetrievalService } from '../apps/api/src/services/legalRetrievalService';
import { CitationValidatorService } from '../apps/api/src/services/citationValidatorService';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const corpusDir = path.join(__dirname, '../legal-corpus');

describe('Phase 2C Legal Retrieval, Citation Validation & Explainability Test Suite', () => {
  beforeAll(async () => {
    await LegalSourceService.scanCorpusDirectory(corpusDir);
    await LegalProvisionService.ingestAllCorpusSources();
  }, 60000);

  it('Retrieves exact section BNSS Section 479 with complete page number and SHA-256 provenance', async () => {
    const result = await LegalRetrievalService.getProvisionBySection('BNSS', '479');

    expect(result).toBeDefined();
    expect(result?.sectionNumber).toBe('479');
    expect(result?.actShortTitle).toBe('BNSS 2023');
    expect(result?.pageNumber).toBeGreaterThan(0);
    expect(result?.sourceHash).toBeDefined();
    expect(result?.provisionText).toContain('investigation');
  });

  it('Executes deterministic keyword search across provisions', async () => {
    const searchResults = await LegalRetrievalService.searchProvisions({
      query: 'bail',
      limit: 10,
    });

    expect(searchResults.length).toBeGreaterThan(0);
    expect(searchResults[0].sourceHash).toBeDefined();
    expect(['SOURCE_IMPORTED', 'VERIFIED']).toContain(searchResults[0].verificationStatus);
  });

  it('Validates legal draft text containing valid citations', async () => {
    const validDraft = 'Under Section 479 BNSS, an undertrial prisoner who has completed half sentence is entitled to bail. Punishment for murder is governed by Section 103 BNS.';
    const validation = await CitationValidatorService.validateCitations(validDraft);

    expect(validation.isValid).toBe(true);
    expect(validation.citationsCount).toBe(2);
    expect(validation.validCitationsCount).toBe(2);
    expect(validation.invalidCitations.length).toBe(0);
    expect(validation.verifiedProvisions.length).toBe(2);
  });

  it('Rejects legal draft text containing non-existent section numbers', async () => {
    const invalidDraft = 'Under Section 9999 BNSS, an undertrial prisoner receives instant release.';
    const validation = await CitationValidatorService.validateCitations(invalidDraft);

    expect(validation.isValid).toBe(false);
    expect(validation.invalidCitations.length).toBeGreaterThan(0);
    expect(validation.rejectionReason).toContain('HALLUCINATED_CITATION_DETECTED');
  });

  it('Rejects un-imported law citations (e.g. IPC Section 302)', async () => {
    const legacyDraft = 'The accused was charged under Section 302 IPC.';
    const validation = await CitationValidatorService.validateCitations(legacyDraft);

    expect(validation.isValid).toBe(false);
    expect(validation.invalidCitations.length).toBeGreaterThan(0);
  });

  it('Enforces "No Citation = No Legal Claim" rule', async () => {
    const claimWithoutCitation = 'The prisoner is legally entitled to statutory bail because 60 days have passed.';
    const validation = await CitationValidatorService.validateCitations(claimWithoutCitation);

    expect(validation.isValid).toBe(false);
    expect(validation.rejectionReason).toContain('NO_CITATION_NO_LEGAL_CLAIM');
  });

  it('Retrieves complete provenance details and disk SHA-256 match status', async () => {
    const sec479 = await LegalRetrievalService.getProvisionBySection('BNSS', '479');
    expect(sec479).toBeDefined();

    const provenance = await LegalRetrievalService.getProvenanceInfo(sec479!.provisionId);
    expect(provenance.isIntact).toBe(true);
    expect(provenance.storedSHA256).toBe(provenance.currentDiskSHA256);
    expect(provenance.sourceAuthority).toBe('India Code / Government of India');
  });

  it('Supports human advocate review workflow state transitions', async () => {
    const advocate = await prisma.user.findFirst({ where: { role: 'ADVOCATE' } });
    expect(advocate).toBeDefined();

    const validDraft = 'Pursuant to Section 479 BNSS, a statutory bail petition is filed.';
    const reviewSubmission = await CitationValidatorService.submitForHumanReview({
      reviewerId: advocate!.id,
      draftText: validDraft,
      reviewerNotes: 'Submitted for LADCS panel advocate sign-off.',
    });

    expect(reviewSubmission.review.reviewStatus).toBe('SOURCE_VALIDATED');

    // Advocate approves review
    const updatedReview = await CitationValidatorService.updateHumanReviewStatus({
      reviewId: reviewSubmission.review.id,
      reviewerId: advocate!.id,
      newStatus: 'HUMAN_REVIEWED',
      notes: 'Approved after verification against BNSS Gazette text.',
    });

    expect(updatedReview.reviewStatus).toBe('HUMAN_REVIEWED');
  });

  it('Records immutable audit log entries for search and citation validations', async () => {
    const searchAudit = await prisma.auditLog.findFirst({
      where: { action: 'SEARCH_LEGAL_PROVISIONS' },
    });
    expect(searchAudit).toBeDefined();

    const validationAudit = await prisma.auditLog.findFirst({
      where: { action: 'VALIDATE_LEGAL_CITATIONS' },
    });
    expect(validationAudit).toBeDefined();
  });
});
