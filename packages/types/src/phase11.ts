export type SupportedLanguage = 
  | 'en' // English
  | 'ta' // Tamil (தமிழ்)
  | 'hi' // Hindi (हिन्दी)
  | 'te' // Telugu (తెలుగు)
  | 'kn' // Kannada (கன்னட)
  | 'ml' // Malayalam (மலையாளம்)
  | 'bn' // Bengali (பங்களா)
  | 'mr' // Marathi (மராத்தி)
  | 'gu' // Gujarati (குஜராத்தி)
  | 'pa'; // Punjabi (பஞ்சாபி)

export interface LanguageOption {
  code: SupportedLanguage;
  name: string;
  nativeName: string;
  flag: string;
}

export type BailEligibilityStatus = 
  | 'ELIGIBLE' 
  | 'POTENTIALLY_ELIGIBLE' 
  | 'NOT_CURRENTLY_FLAGGED' 
  | 'REQUIRES_HUMAN_REVIEW';

export type ConfidenceBand = 'HIGH' | 'MEDIUM' | 'LOW';

export interface BailFactor {
  title: string;
  status: 'MET' | 'UNMET' | 'ATTENTION';
  description: string;
  sourceRef?: string;
}

export interface BailAssessmentResult {
  id: string;
  caseId: string;
  eligibilityStatus: BailEligibilityStatus;
  confidenceBand: ConfidenceBand;
  confidenceScore: number;
  statutoryRef: string;
  custodyDaysServed: number;
  sentenceThreshold: number;
  chargesheetDeadlineStatus: string;
  factors: BailFactor[];
  recommendedAction: string;
  humanReviewStatus: 'PENDING_REVIEW' | 'APPROVED' | 'MODIFIED' | 'REJECTED';
  reviewerNotes?: string;
  disclaimer: string;
  createdAt: string;
}

export type PriorityLevel = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export interface TriageScoreResult {
  caseId: string;
  priorityLevel: PriorityLevel;
  triageScore: number;
  urgencyReasons: string[];
  statutoryDeadlineApproaching: boolean;
  custodyDurationDays: number;
  representationMissing: boolean;
  vulnerabilityFlag: boolean;
}

export interface LawyerMatchCandidate {
  lawyerId: string;
  userId: string;
  fullName: string;
  district: string;
  specialization: string;
  languagesSpoken: string[];
  currentWorkload: number;
  isAvailable: boolean;
  matchScore: number;
  matchReasons: string[];
}

export interface PLVMatchCandidate {
  plvId: string;
  userId: string;
  fullName: string;
  district: string;
  assignedArea: string;
  languagesSpoken: string[];
  currentWorkload: number;
  isAvailable: boolean;
  matchScore: number;
  matchReasons: string[];
}

export interface OCRProcessingResult {
  documentId: string;
  ocrStatus: 'COMPLETED' | 'FAILED' | 'PROCESSING';
  extractedFields: {
    prisonerName?: string;
    firNumber?: string;
    policeStation?: string;
    sections?: string;
    arrestDate?: string;
    courtName?: string;
    cnrNumber?: string;
    chargesheetStatus?: string;
    [key: string]: string | undefined;
  };
  confidenceScore: number;
  summary: string;
  userConfirmed: boolean;
}

export interface VoiceSession {
  sessionId: string;
  language: SupportedLanguage;
  status: 'IDLE' | 'LISTENING' | 'PROCESSING' | 'SPEAKING';
  lastTranscript?: string;
  lastResponseText?: string;
  audioUrl?: string;
}

export type NotificationChannel = 'PUSH' | 'SMS' | 'WHATSAPP' | 'IVR';

export interface NotificationLogEntry {
  id: string;
  userId: string;
  channel: NotificationChannel;
  recipient: string;
  message: string;
  status: 'SENT' | 'DELIVERED' | 'FAILED';
  providerName: string;
  sentAt: string;
}

export interface UTMCReportItem {
  caseNumber: string;
  prisonerName: string;
  custodyNumber: string;
  district: string;
  offenseSections: string;
  custodyDays: number;
  bailStatus: string;
  priority: PriorityLevel;
  recommendation: string;
}

export interface OfflineIntakePayload {
  tempCaseId: string;
  prisonerName: string;
  policeStation: string;
  district: string;
  firNumber?: string;
  sections: string;
  arrestDate: string;
  contactPhone: string;
}
