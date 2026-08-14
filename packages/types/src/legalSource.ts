export type LegalSourceVerificationStatus =
  | 'SOURCE_IMPORTED'
  | 'PENDING_REVIEW'
  | 'VERIFIED'
  | 'SUPERSEDED'
  | 'REJECTED';

export interface LegalSourceRecord {
  id: string;
  officialTitle: string;
  shortTitle: string;
  actNumber?: string;
  year: number;
  sourceAuthority: string;
  sourceRepository: string;
  officialSourceUrl?: string;
  filename: string;
  filePath: string;
  language: string;
  documentVersion?: string;
  jurisdiction: string;
  fileSizeBytes: number;
  sha256Hash: string;
  sourceType: string;
  verificationStatus: LegalSourceVerificationStatus;
  supersededById?: string;
  notes?: string;
  ingestedAt: Date;
  updatedAt: Date;
}

export interface LegalSourceVerificationRecord {
  id: string;
  legalSourceId: string;
  reviewerId: string;
  previousStatus: LegalSourceVerificationStatus;
  newStatus: LegalSourceVerificationStatus;
  notes?: string;
  verifiedAt: Date;
}
