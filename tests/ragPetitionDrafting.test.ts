import { describe, it, expect, beforeAll } from 'vitest';
import path from 'path';
import { LegalSourceService } from '../apps/api/src/services/legalSourceService';
import { LegalProvisionService } from '../apps/api/src/services/legalProvisionService';
import { EmbeddingService } from '../apps/api/src/services/embeddingService';
import { RAGService } from '../apps/api/src/services/ragService';
import { PIIRedactionService } from '../apps/api/src/services/piiRedactionService';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const corpusDir = path.join(__dirname, '../legal-corpus');

describe('Phase 3 RAG Petition Drafting & Human-in-the-Loop Test Suite', () => {
  beforeAll(async () => {
    await LegalSourceService.scanCorpusDirectory(corpusDir);
    await LegalProvisionService.ingestAllCorpusSources();
    await EmbeddingService.indexAllProvisions();
  }, 60000);

  it('Redacts PII (phone numbers, emails) from prompt text', () => {
    const rawPrompt = 'Contact Kavitha at +919876543210 or email family@demo.urimaikavalan.org regarding accused Murugan S.';
    const { redactedText, redactedFields } = PIIRedactionService.redactPII(rawPrompt);

    expect(redactedText).not.toContain('+919876543210');
    expect(redactedText).not.toContain('family@demo.urimaikavalan.org');
    expect(Object.keys(redactedFields).length).toBe(2);
  });

  it('Generates human-supervised RAG petition draft with verified citations and AI_DRAFT status', async () => {
    const advocate = await prisma.user.findFirst({ where: { role: 'ADVOCATE' } });
    expect(advocate).toBeDefined();

    const draft = await RAGService.generatePetitionDraft(
      {
        petitionType: 'SECTION_479_BNSS_BAIL_PETITION',
        accusedName: 'Murugan S.',
        offenceSection: 'Section 303 BNS',
        custodyDays: 180,
        maxSentenceYears: 7,
        courtName: 'Principal Sessions Court, Chennai',
      },
      advocate!.id
    );

    expect(draft).toBeDefined();
    expect(draft.reviewStatus).toBe('AI_DRAFT');
    expect(draft.citationValidationStatus).toBe('VALIDATED');
    expect(draft.generatedDraft).toContain('Section 479 BNSS');
  });

  it('Supports human advocate sign-off (AI_DRAFT -> HUMAN_REVIEWED)', async () => {
    const advocate = await prisma.user.findFirst({ where: { role: 'ADVOCATE' } });
    const draft = await RAGService.generatePetitionDraft(
      {
        petitionType: 'SECTION_479_BNSS_BAIL_PETITION',
        custodyDays: 190,
      },
      advocate!.id
    );

    const reviewed = await RAGService.reviewPetitionDraft({
      draftId: draft.id,
      reviewerId: advocate!.id,
      newStatus: 'HUMAN_REVIEWED',
      notes: 'Reviewed against PDF page 161 of BNSS 2023. Signed off by LADCS Panel Advocate.',
    });

    expect(reviewed.reviewStatus).toBe('HUMAN_REVIEWED');
  });

  it('Records immutable prompt logs in RAGPromptLog table', async () => {
    const advocate = await prisma.user.findFirst({ where: { role: 'ADVOCATE' } });
    const log = await prisma.rAGPromptLog.findFirst({
      where: { userId: advocate!.id },
    });

    expect(log).toBeDefined();
    expect(log?.providerName).toBeDefined();
    expect(log?.retrievedCitations).toBeDefined();
  });
});
