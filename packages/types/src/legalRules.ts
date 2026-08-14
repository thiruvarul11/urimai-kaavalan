export type LegalRuleStatus =
  | 'DRAFT'
  | 'SOURCE_VALIDATED'
  | 'HUMAN_REVIEW_REQUIRED'
  | 'VERIFIED'
  | 'SUPERSEDED'
  | 'RETIRED';

export type ProceduralCategory =
  | 'STATUTORY_REQUIREMENT'
  | 'PROCEDURAL_STEP'
  | 'DOCUMENT_REQUIREMENT'
  | 'ROLE_RESPONSIBILITY'
  | 'DEADLINE_WINDOW'
  | 'HUMAN_DECISION_POINT';

export type SystemRoleBoundary =
  | 'FAMILY'
  | 'ADVOCATE'
  | 'DLSA'
  | 'POLICE'
  | 'PRISON'
  | 'COURT'
  | 'JUDICIAL'
  | 'LEGAL_REVIEWER'
  | 'ADMIN';

export interface LegalRuleRecord {
  id: string;
  ruleCode: string;
  title: string;
  description: string;
  jurisdiction: string;
  sourceLegalProvisionId: string;
  legalSourceId?: string;
  actShortTitle: string;
  sectionNumber: string;
  sourceHash: string;
  status: LegalRuleStatus;
  isDeterministic: boolean;
  effectiveFrom: Date;
  effectiveTo?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProceduralRuleRecord {
  id: string;
  ruleCode: string;
  category: ProceduralCategory;
  title: string;
  description: string;
  sourceStatus: 'VERIFIED_SOURCE' | 'SOURCE_REQUIRED';
  roleBoundary: SystemRoleBoundary;
  deadlineDays?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface DecisionSupportEvaluationInput {
  caseId?: string;
  requestType: string; // e.g. "UNDER_TRIAL_BAIL_CHECK"
  factualInputs: {
    arrestDate?: string;
    custodyDays?: number;
    maxSentenceYears?: number;
    offenceSection?: string;
    isBailable?: boolean;
    hasChargesheetBeenFiled?: boolean;
  };
}

export interface DecisionSupportEvaluationResult {
  id: string;
  caseId?: string;
  requestType: string;
  factualInputs: Record<string, any>;
  verifiedLegalSources: any[];
  applicableRules: any[];
  missingInformation: string[];
  proceduralWarnings: string[];
  humanReviewRequired: boolean; // Always true
  recommendationStatus: string; // Always "REVIEW REQUIRED"
  generatedExplanation: string;
  citationValidationStatus: string;
  createdAt: Date;
}
