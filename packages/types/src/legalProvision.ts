export type IngestionStatus =
  | 'NOT_PROCESSED'
  | 'PROCESSING'
  | 'PROCESSED'
  | 'FAILED'
  | 'REQUIRES_OCR';

export interface LegalChapterRecord {
  id: string;
  legalSourceId: string;
  actShortTitle: string;
  chapterNumber: string;
  chapterTitle: string;
  startPage?: number;
  endPage?: number;
  createdAt: Date;
}

export interface LegalProvisionRecord {
  id: string;
  legalSourceId: string;
  legalChapterId?: string;
  actName: string;
  actNumber?: string;
  year: number;
  chapterNumber?: string;
  chapterTitle?: string;
  sectionNumber: string;
  sectionTitle: string;
  subsection?: string;
  clause?: string;
  provisionText: string;
  pageNumber: number;
  sourceHash: string;
  ingestionStatus: IngestionStatus;
  effectiveFrom?: Date;
  createdAt: Date;
  updatedAt: Date;
}
