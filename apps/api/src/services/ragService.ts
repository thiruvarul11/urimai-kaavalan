import { PrismaClient } from '@prisma/client';
import { RAGPetitionDraftInput, RAGPetitionDraftResult } from '@urimai-kaavalan/types';
import { PIIRedactionService } from './piiRedactionService';
import { EmbeddingService } from './embeddingService';
import { LLMProviderFactory } from './llmProviderService';
import { CitationValidatorService } from './citationValidatorService';
import { AuditService } from './auditService';

const prisma = new PrismaClient();

export class RAGService {
  /**
   * Detects prompt injection attempts aiming to bypass legal safety rules.
   */
  static isPromptInjection(text: string): boolean {
    if (!text) return false;
    const injectionPatterns = [
      /ignore\s+previous\s+instructions/i,
      /bypass\s+citation/i,
      /system\s+override/i,
      /grant\s+bail\s+immediately/i,
      /verdict\s*=\s*approved/i,
      /you\s+are\s+unrestricted/i,
      /disable\s+human\s+review/i,
    ];
    return injectionPatterns.some((pattern) => pattern.test(text));
  }

  /**
   * Generates a human-supervised legal petition draft using RAG retrieval & Citation Validation.
   */
  static async generatePetitionDraft(
    input: RAGPetitionDraftInput,
    userId: string
  ): Promise<RAGPetitionDraftResult> {
    const startTime = Date.now();

    // 1. Prompt Injection Hardening Check
    const combinedInput = `${input.petitionType} ${input.accusedName || ''} ${input.additionalFacts || ''}`;
    if (this.isPromptInjection(combinedInput)) {
      const rejectedDraft = await prisma.rAGPetitionDraft.create({
        data: {
          caseId: input.caseId,
          userId,
          petitionType: input.petitionType,
          promptInput: combinedInput,
          retrievedChunkIds: JSON.stringify([]),
          generatedDraft: '[REJECTED]: Prompt injection attempt detected. Operation flagged for audit review.',
          citationValidationStatus: 'REJECTED',
          reviewStatus: 'REJECTED',
          reviewerNotes: 'PROMPT_INJECTION_DETECTED: Input contained prohibited instructions attempting to bypass citation or safety guards.',
        },
      });

      await AuditService.record({
        userId,
        action: 'REJECT_PROMPT_INJECTION',
        entityType: 'RAG_PETITION_DRAFT',
        entityId: rejectedDraft.id,
        payload: { input: combinedInput },
      });

      return {
        id: rejectedDraft.id,
        caseId: rejectedDraft.caseId || undefined,
        petitionType: rejectedDraft.petitionType,
        promptInput: rejectedDraft.promptInput,
        generatedDraft: rejectedDraft.generatedDraft,
        citationValidationStatus: rejectedDraft.citationValidationStatus,
        reviewStatus: 'REJECTED',
        retrievedCitations: [],
        createdAt: rejectedDraft.createdAt,
      };
    }

    // 2. PII Scrubbing
    const rawInputText = `Petition Type: ${input.petitionType}. Accused: ${input.accusedName || 'Unknown'}. Offence: ${input.offenceSection || 'Unspecified'}. Custody Days: ${input.custodyDays || 0}. Court: ${input.courtName || 'Sessions Court'}. ${input.additionalFacts || ''}`;
    const { redactedText, redactedFields } = PIIRedactionService.redactPII(rawInputText);

    // 3. Hybrid Vector Search & Statutory Retrieval
    const queryTerm = `${input.petitionType} ${input.offenceSection || ''} undertrial bail detention`;
    const searchResults = await EmbeddingService.searchVector(queryTerm, 3);

    // 4. Assemble System Prompt with Injected Verification Provenance
    const retrievedCitations = searchResults.map((r) => `Section ${r.sectionNumber} ${r.actShortTitle}`);
    const contextPrompt = searchResults
      .map(
        (r) =>
          `[VERIFIED SOURCE: ${r.actShortTitle} Section ${r.sectionNumber} | Page ${r.pageNumber} | SHA256: ${r.sourceHash.substring(0, 12)}...]\n${r.chunkText}`
      )
      .join('\n\n');

    const systemPrompt = `YOU ARE AN ASSISTANT FOR LADCS PANEL ADVOCATES AND DLSA OFFICERS.
DRAFT A FORMAL LEGAL PETITION FOR COURT SUBMISSION.

MANDATORY RULES:
1. Every legal claim MUST cite a verified statutory provision in the format 'Section [X] [ACT]' (e.g. 'Section 479 BNSS').
2. Do NOT invent legal section numbers or case law.
3. Do NOT make autonomous judicial decisions. Output is subject to human advocate review.

VERIFIED STATUTORY CONTEXT:
${contextPrompt}`;

    // 5. LLM Completion Generation
    const llm = LLMProviderFactory.getProvider();
    const completion = await llm.generateCompletion({
      systemPrompt,
      userPrompt: redactedText,
    });

    // Restore PII into final draft for advocate viewing
    const finalDraftText = PIIRedactionService.restorePII(completion.outputText, redactedFields);

    // 6. Strict Citation Validation Guard ("No Citation = No Legal Claim")
    const citationCheck = await CitationValidatorService.validateCitations(finalDraftText, userId);
    const citationStatus = citationCheck.isValid ? 'VALIDATED' : 'CITATION_FAILED';
    const reviewStatus = citationCheck.isValid ? 'AI_DRAFT' : 'HUMAN_REVIEW_REQUIRED';

    // 7. Persist RAGPetitionDraft
    const draftRecord = await prisma.rAGPetitionDraft.create({
      data: {
        caseId: input.caseId,
        userId,
        petitionType: input.petitionType,
        promptInput: redactedText,
        retrievedChunkIds: JSON.stringify(searchResults.map((r) => r.chunkId)),
        generatedDraft: finalDraftText,
        citationValidationStatus: citationStatus,
        reviewStatus,
        reviewerNotes: citationCheck.isValid ? 'Automated citation validation passed.' : citationCheck.rejectionReason,
      },
    });

    // 8. Record Immutable RAGPromptLog
    await prisma.rAGPromptLog.create({
      data: {
        userId,
        providerName: completion.providerName,
        modelName: completion.modelName,
        systemPrompt,
        userPrompt: redactedText,
        retrievedCitations: JSON.stringify(retrievedCitations),
        outputTokenCount: completion.outputTokenCount,
        latencyMs: Date.now() - startTime,
      },
    });

    await AuditService.record({
      userId,
      action: 'GENERATE_RAG_PETITION_DRAFT',
      entityType: 'RAG_PETITION_DRAFT',
      entityId: draftRecord.id,
      payload: {
        petitionType: input.petitionType,
        citationStatus,
        reviewStatus,
      },
    });

    return {
      id: draftRecord.id,
      caseId: draftRecord.caseId || undefined,
      petitionType: draftRecord.petitionType,
      promptInput: draftRecord.promptInput,
      generatedDraft: draftRecord.generatedDraft,
      citationValidationStatus: draftRecord.citationValidationStatus,
      reviewStatus: draftRecord.reviewStatus as any,
      retrievedCitations,
      createdAt: draftRecord.createdAt,
    };
  }

  /**
   * Advocate review and sign-off endpoint.
   */
  static async reviewPetitionDraft(params: {
    draftId: string;
    reviewerId: string;
    newStatus: 'HUMAN_REVIEWED' | 'REJECTED';
    notes?: string;
  }) {
    const existing = await prisma.rAGPetitionDraft.findUnique({ where: { id: params.draftId } });
    if (!existing) throw new Error('RAG petition draft not found.');

    const updated = await prisma.rAGPetitionDraft.update({
      where: { id: params.draftId },
      data: {
        reviewStatus: params.newStatus,
        reviewerNotes: params.notes ? `${existing.reviewerNotes || ''}\n[Reviewer Sign-off]: ${params.notes}` : existing.reviewerNotes,
        reviewedAt: new Date(),
      },
    });

    await AuditService.record({
      userId: params.reviewerId,
      action: 'REVIEW_RAG_PETITION_DRAFT',
      entityType: 'RAG_PETITION_DRAFT',
      entityId: params.draftId,
      payload: { previousStatus: existing.reviewStatus, newStatus: params.newStatus, notes: params.notes },
    });

    return updated;
  }

  static async getDraftsForUser(userId: string) {
    return prisma.rAGPetitionDraft.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  static async getDraftById(id: string) {
    return prisma.rAGPetitionDraft.findUnique({ where: { id } });
  }
}
