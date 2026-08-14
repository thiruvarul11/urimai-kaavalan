export type LegalReviewStatus =
  | 'AI_DRAFT'
  | 'SOURCE_VALIDATED'
  | 'HUMAN_REVIEW_REQUIRED'
  | 'HUMAN_REVIEWED'
  | 'REJECTED';

export interface LegalSearchQuery {
  query?: string;
  actShortTitle?: string;
  sectionNumber?: string;
  chapterNumber?: string;
  page?: number;
  limit?: number;
}

export interface ExplainableSearchResult {
  provisionId: string;
  actName: string;
  actShortTitle: string;
  actNumber?: string;
  year: number;
  chapterNumber?: string;
  chapterTitle?: string;
  sectionNumber: string;
  sectionTitle: string;
  provisionText: string;
  pageNumber: number;
  sourceHash: string;
  sourceAuthority: string;
  officialSourceUrl?: string;
  verificationStatus: string;
}

export interface CitationValidationResult {
  isValid: boolean;
  citationsCount: number;
  validCitationsCount: number;
  invalidCitations: string[];
  verifiedProvisions: ExplainableSearchResult[];
  rejectionReason?: string;
}
