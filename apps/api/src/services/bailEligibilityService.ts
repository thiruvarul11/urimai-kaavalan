import { prisma } from '../prisma';
import { BailAssessmentResult, BailFactor, BailEligibilityStatus, ConfidenceBand } from '@urimai-kaavalan/types';

export interface RunBailAssessmentInput {
  caseId: string;
  isFirstTimeOffender?: boolean;
  maxSentenceYears?: number;
  custodyDaysServed?: number;
  chargesheetFiled?: boolean;
  isBailable?: boolean;
}

export class BailEligibilityService {
  public static async evaluateCase(input: RunBailAssessmentInput): Promise<BailAssessmentResult> {
    const { caseId } = input;

    // Fetch case and prisoner data from database
    const caseRecord = await prisma.case.findUnique({
      where: { id: caseId },
      include: {
        parties: {
          include: { prisoner: true },
        },
      },
    });

    if (!caseRecord) {
      throw new Error(`Case with ID ${caseId} not found.`);
    }

    const prisoner = caseRecord.parties.find((p) => p.prisoner)?.prisoner;

    // Inputs derivation
    const isBailable = input.isBailable ?? caseRecord.isBailable;
    const chargesheetFiled = input.chargesheetFiled ?? caseRecord.chargesheetFiled;
    const custodyDays = input.custodyDaysServed ?? caseRecord.custodyDurationDays ?? (
      caseRecord.arrestDate 
        ? Math.floor((Date.now() - new Date(caseRecord.arrestDate).getTime()) / (1000 * 60 * 60 * 24))
        : 30
    );
    const maxSentenceYears = input.maxSentenceYears ?? prisoner?.maxSentenceYears ?? 7;
    const isFirstTimeOffender = input.isFirstTimeOffender ?? prisoner?.is436AEligible ?? true;

    const factors: BailFactor[] = [];
    let eligibilityStatus: BailEligibilityStatus = 'NOT_CURRENTLY_FLAGGED';
    let confidenceBand: ConfidenceBand = 'HIGH';
    let confidenceScore = 0.90;
    let statutoryRef = 'BNSS 2023, Section 479';
    let recommendedAction = 'Maintain regular monitoring by PLV.';

    // Factor 1: Offense Bailable Classification
    if (isBailable) {
      factors.push({
        title: 'Bailable Offense Classification',
        status: 'MET',
        description: 'Offense is classified as bailable as a matter of right under Section 478 BNSS / Section 436 CrPC.',
        sourceRef: 'BNSS 2023, Section 478',
      });
      eligibilityStatus = 'ELIGIBLE';
      statutoryRef = 'BNSS 2023, Section 478 / CrPC Section 436';
      recommendedAction = 'File immediate bail application before Magistrate.';
    } else {
      factors.push({
        title: 'Non-Bailable Offense Classification',
        status: 'ATTENTION',
        description: 'Offense is non-bailable; bail decision is subject to judicial discretion.',
        sourceRef: 'BNSS 2023, Section 479',
      });
    }

    // Factor 2: Custody Duration vs Statutory Maximum (Section 479 BNSS)
    // Sec 479 BNSS: First-time offender eligible after serving 1/3 of max sentence; others after 1/2.
    const maxSentenceDays = maxSentenceYears * 365;
    const thresholdFraction = isFirstTimeOffender ? (1 / 3) : (1 / 2);
    const requiredDays = Math.ceil(maxSentenceDays * thresholdFraction);

    if (custodyDays >= requiredDays) {
      factors.push({
        title: `Statutory Detention Threshold Met (${isFirstTimeOffender ? '1/3rd' : '1/2'} Sentence Served)`,
        status: 'MET',
        description: `Undertrial has served ${custodyDays} days in custody, exceeding the statutory threshold of ${requiredDays} days (${isFirstTimeOffender ? '1/3rd' : '1/2'} of ${maxSentenceYears} years).`,
        sourceRef: 'BNSS 2023, Section 479(1)',
      });
      if (eligibilityStatus !== 'ELIGIBLE') {
        eligibilityStatus = 'ELIGIBLE';
        recommendedAction = 'Urgent referral to DLSA panel advocate for Section 479 BNSS statutory bail petition.';
      }
    } else {
      factors.push({
        title: `Statutory Detention Threshold (${Math.round((custodyDays / requiredDays) * 100)}% of threshold served)`,
        status: 'UNMET',
        description: `Served ${custodyDays} days out of required ${requiredDays} days for mandatory statutory bail.`,
        sourceRef: 'BNSS 2023, Section 479(1)',
      });
    }

    // Factor 3: Chargesheet Filing Deadline (60 / 90 Days Default Bail Trigger)
    const statutoryChargesheetDeadlineDays = maxSentenceYears >= 10 ? 90 : 60;
    if (!chargesheetFiled && custodyDays > statutoryChargesheetDeadlineDays) {
      factors.push({
        title: 'Default Bail Trigger (Default Bail / Section 187 BNSS)',
        status: 'MET',
        description: `Police chargesheet not filed within statutory ${statutoryChargesheetDeadlineDays}-day period. Undertrial entitled to default bail.`,
        sourceRef: 'BNSS 2023, Section 187(3) / CrPC Section 167(2)',
      });
      eligibilityStatus = 'ELIGIBLE';
      recommendedAction = 'File immediate application for Default Bail under Section 187 BNSS.';
    } else if (!chargesheetFiled && custodyDays >= statutoryChargesheetDeadlineDays - 10) {
      factors.push({
        title: 'Chargesheet Deadline Approaching',
        status: 'ATTENTION',
        description: `${statutoryChargesheetDeadlineDays}-day chargesheet deadline approaching in ${statutoryChargesheetDeadlineDays - custodyDays} days.`,
        sourceRef: 'BNSS 2023, Section 187(3)',
      });
      if (eligibilityStatus === 'NOT_CURRENTLY_FLAGGED') {
        eligibilityStatus = 'POTENTIALLY_ELIGIBLE';
      }
    }

    // Factor 4: First-time Offender Indicator
    if (isFirstTimeOffender) {
      factors.push({
        title: 'First-Time Offender Benefit Applicable',
        status: 'MET',
        description: 'First-time offender status enables relaxed 1/3rd detention threshold under BNSS Section 479.',
        sourceRef: 'BNSS 2023, Section 479 Proviso',
      });
    }

    // Save evaluation to database
    const dbRecord = await prisma.evaluatedBailAssessment.create({
      data: {
        caseId,
        eligibilityStatus,
        confidenceBand,
        confidenceScore,
        statutoryRef,
        custodyDaysServed: custodyDays,
        sentenceThreshold: thresholdFraction,
        chargesheetDeadlineStatus: chargesheetFiled ? 'FILED' : (custodyDays > statutoryChargesheetDeadlineDays ? 'EXCEEDED' : 'APPROACHING'),
        reasonsJson: JSON.stringify(factors),
        recommendedAction,
        humanReviewStatus: 'PENDING_REVIEW',
      },
    });

    return {
      id: dbRecord.id,
      caseId,
      eligibilityStatus,
      confidenceBand,
      confidenceScore,
      statutoryRef,
      custodyDaysServed: custodyDays,
      sentenceThreshold: thresholdFraction,
      chargesheetDeadlineStatus: chargesheetFiled ? 'FILED' : (custodyDays > statutoryChargesheetDeadlineDays ? 'EXCEEDED' : 'APPROACHING'),
      factors,
      recommendedAction,
      humanReviewStatus: 'PENDING_REVIEW',
      disclaimer: 'AI-assisted eligibility screening for informational purposes. Final bail decision rests solely with the competent Judicial Court.',
      createdAt: dbRecord.createdAt.toISOString(),
    };
  }

  public static async getLatestAssessment(caseId: string): Promise<BailAssessmentResult | null> {
    const record = await prisma.evaluatedBailAssessment.findFirst({
      where: { caseId },
      orderBy: { createdAt: 'desc' },
    });

    if (!record) return null;

    let factors: BailFactor[] = [];
    try {
      factors = JSON.parse(record.reasonsJson);
    } catch {
      factors = [];
    }

    return {
      id: record.id,
      caseId: record.caseId,
      eligibilityStatus: record.eligibilityStatus as BailEligibilityStatus,
      confidenceBand: record.confidenceBand as ConfidenceBand,
      confidenceScore: record.confidenceScore,
      statutoryRef: record.statutoryRef,
      custodyDaysServed: record.custodyDaysServed,
      sentenceThreshold: record.sentenceThreshold,
      chargesheetDeadlineStatus: record.chargesheetDeadlineStatus,
      factors,
      recommendedAction: record.recommendedAction,
      humanReviewStatus: record.humanReviewStatus as any,
      reviewerNotes: record.reviewerNotes || undefined,
      disclaimer: 'AI-assisted eligibility screening for informational purposes. Final bail decision rests solely with the competent Judicial Court.',
      createdAt: record.createdAt.toISOString(),
    };
  }

  public static async updateHumanReview(
    assessmentId: string,
    reviewerId: string,
    reviewStatus: 'APPROVED' | 'MODIFIED' | 'REJECTED',
    notes?: string,
    overrideReason?: string
  ) {
    const updated = await prisma.evaluatedBailAssessment.update({
      where: { id: assessmentId },
      data: {
        humanReviewStatus: reviewStatus,
        reviewerId,
        reviewerNotes: notes,
        overrideReason,
      },
    });

    // Record human override log
    await prisma.humanOverrideLog.create({
      data: {
        decisionSupportRecordId: assessmentId,
        reviewerId,
        action: reviewStatus,
        originalOutput: updated.eligibilityStatus,
        reviewerNotes: notes || overrideReason || 'Human reviewer signoff recorded.',
      },
    });

    return updated;
  }
}
