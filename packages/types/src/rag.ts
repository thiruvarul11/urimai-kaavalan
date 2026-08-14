export type RAGReviewStatus =
  | 'AI_DRAFT'
  | 'HUMAN_REVIEW_REQUIRED'
  | 'HUMAN_REVIEWED'
  | 'REJECTED';

export interface VectorSearchResult {
  chunkId: string;
  provisionId: string;
  actShortTitle: string;
  sectionNumber: string;
  sectionTitle: string;
  chunkText: string;
  pageNumber: number;
  sourceHash: string;
  similarityScore: number;
}

export interface RAGPetitionDraftInput {
  caseId?: string;
  petitionType: string; // e.g. "SECTION_479_BNSS_BAIL_PETITION"
  accusedName?: string;
  offenceSection?: string;
  custodyDays?: number;
  maxSentenceYears?: number;
  courtName?: string;
  additionalFacts?: string;
}

export interface RAGPetitionDraftResult {
  id: string;
  caseId?: string;
  petitionType: string;
  promptInput: string;
  generatedDraft: string;
  citationValidationStatus: string;
  reviewStatus: RAGReviewStatus;
  retrievedCitations: string[];
  createdAt: Date;
}
