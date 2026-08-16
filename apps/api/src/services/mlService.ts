export interface MLRiskAssessmentInput {
  custodyDaysServed: number;
  statutoryMaxSentenceDays: number;
  chargesheetFiled: boolean;
  offenseCategory: 'PROPERTY' | 'BODY' | 'FINANCIAL' | 'OTHER';
  isFirstTimeOffender: boolean;
}

export interface MLRiskAssessmentResult {
  modelId: string;
  modelVersion: string;
  status: 'EXPERIMENTAL_DEMO_ONLY';
  researchRiskScore: number; // 0 to 1
  riskCategory: 'LOW_RISK' | 'MODERATE_RISK' | 'HIGH_PROCEDURAL_RISK';
  featureImportance: Array<{ feature: string; weight: number; contribution: string }>;
  explanation: string;
  disclaimer: string;
}

export interface AnomalyDetectionInput {
  caseId: string;
  caseCategory: string;
  actualDaysInCustody: number;
  expectedBaselineDays: number;
}

export interface AnomalyDetectionResult {
  caseId: string;
  actualDays: number;
  expectedBaselineDays: number;
  durationDeviationRatio: number;
  anomalyFlag: 'ELEVATED_DELAY_RISK' | 'NORMAL';
  confidenceScore: number;
  recommendedFollowUp: string;
  disclaimer: string;
}

export class MLService {
  /**
   * Part 9 (GAP-07): Research ML Bail Procedural Risk Indicator
   * Note: This is an explainable research decision-support module operating on synthetic data.
   * It DOES NOT predict judge decisions or guarantee bail outcomes.
   */
  public static async assessBailRisk(input: MLRiskAssessmentInput): Promise<MLRiskAssessmentResult> {
    const { custodyDaysServed, statutoryMaxSentenceDays, chargesheetFiled, isFirstTimeOffender } = input;

    // Feature 1: Ratio of custody served to 1/3rd threshold (0.33)
    const thresholdRatio = statutoryMaxSentenceDays > 0 ? custodyDaysServed / (statutoryMaxSentenceDays * 0.33) : 0;
    
    // Feature 2: Chargesheet compliance
    const chargesheetPenalty = chargesheetFiled ? 0.0 : 0.25;

    // Feature 3: First-time offender factor
    const firstTimeBonus = isFirstTimeOffender ? 0.3 : 0.0;

    // Compute explainable research score (0.0 = high procedural risk, 1.0 = low procedural risk for detention)
    let score = Math.min(1.0, Math.max(0.1, (thresholdRatio * 0.45) + firstTimeBonus - chargesheetPenalty));
    score = Math.round(score * 100) / 100;

    let riskCategory: MLRiskAssessmentResult['riskCategory'] = 'MODERATE_RISK';
    if (score >= 0.7) riskCategory = 'LOW_RISK';
    else if (score < 0.4) riskCategory = 'HIGH_PROCEDURAL_RISK';

    return {
      modelId: 'model-bnss-479-rf-demo',
      modelVersion: 'v1.0.0-experimental',
      status: 'EXPERIMENTAL_DEMO_ONLY',
      researchRiskScore: score,
      riskCategory,
      featureImportance: [
        { feature: 'Custody Served vs 1/3rd Threshold', weight: 0.45, contribution: `${custodyDaysServed} days served` },
        { feature: 'First-time Offender Status', weight: 0.30, contribution: isFirstTimeOffender ? 'First offender bonus applied' : 'Repeat record' },
        { feature: 'Chargesheet Filing Compliance', weight: 0.25, contribution: chargesheetFiled ? 'Chargesheet filed' : 'Delayed chargesheet' },
      ],
      explanation: `Research model evaluates procedural compliance score at ${score * 100}%. Key drivers: detention threshold ratio (${Math.round(thresholdRatio * 100)}%) and offender status.`,
      disclaimer: 'EXPERIMENTAL ML MODEL — SYNTHETIC DATA ONLY — NOT A COURT DECISION — DOES NOT PREDICT JUDICIAL OUTCOMES',
    };
  }

  /**
   * Part 10 (GAP-08): Case Duration Anomaly Detection Module
   * Identifies cases exceeding expected statutory timeline baselines for administrative DLSA review.
   */
  public static async detectDurationAnomaly(input: AnomalyDetectionInput): Promise<AnomalyDetectionResult> {
    const deviation = input.expectedBaselineDays > 0 ? input.actualDaysInCustody / input.expectedBaselineDays : 1.0;
    const deviationRatio = Math.round(deviation * 100) / 100;

    const isAnomaly = deviationRatio >= 1.5;

    return {
      caseId: input.caseId,
      actualDays: input.actualDaysInCustody,
      expectedBaselineDays: input.expectedBaselineDays,
      durationDeviationRatio: deviationRatio,
      anomalyFlag: isAnomaly ? 'ELEVATED_DELAY_RISK' : 'NORMAL',
      confidenceScore: 0.91,
      recommendedFollowUp: isAnomaly
        ? 'Escalate case to DLSA Secretary & UTMC for priority court hearing listing review.'
        : 'Case duration within normal baseline parameters.',
      disclaimer: 'ADMINISTRATIVE RESEARCH INDICATOR — NOT A JUDICIAL OUTCOME PREDICTION',
    };
  }
}
