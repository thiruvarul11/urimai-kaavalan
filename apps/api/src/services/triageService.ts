import { prisma } from '../prisma';
import { TriageScoreResult, PriorityLevel } from '@urimai-kaavalan/types';

export class TriageService {
  public static async calculateCasePriority(caseId: string): Promise<TriageScoreResult> {
    const caseRecord = await prisma.case.findUnique({
      where: { id: caseId },
      include: {
        assignments: true,
        parties: { include: { prisoner: true } },
        familyMembers: true,
      },
    });

    if (!caseRecord) {
      throw new Error(`Case ${caseId} not found.`);
    }

    const prisoner = caseRecord.parties.find((p) => p.prisoner)?.prisoner;
    const hasAssignedAdvocate = caseRecord.assignments.some((a) => a.roleAssigned === 'ADVOCATE');
    const custodyDays = caseRecord.custodyDurationDays || (
      caseRecord.arrestDate ? Math.floor((Date.now() - new Date(caseRecord.arrestDate).getTime()) / (1000 * 60 * 60 * 24)) : 30
    );

    let triageScore = 30; // base baseline score
    const urgencyReasons: string[] = [];
    let statutoryDeadlineApproaching = false;
    let representationMissing = !hasAssignedAdvocate;
    let vulnerabilityFlag = false;

    // Trigger 1: Lack of assigned lawyer (+30 points)
    if (!hasAssignedAdvocate) {
      triageScore += 30;
      urgencyReasons.push('No assigned legal aid advocate (Unrepresented Undertrial)');
    }

    // Trigger 2: Custody duration threshold (+25 points if > 60 days)
    if (custodyDays >= 90) {
      triageScore += 30;
      urgencyReasons.push(`Prolonged detention in custody (${custodyDays} days served)`);
    } else if (custodyDays >= 60) {
      triageScore += 20;
      urgencyReasons.push(`Significant detention in custody (${custodyDays} days served)`);
    }

    // Trigger 3: Statutory chargesheet deadline (+25 points if exceeded or approaching)
    const deadlineDays = (prisoner?.maxSentenceYears && prisoner.maxSentenceYears >= 10) ? 90 : 60;
    if (!caseRecord.chargesheetFiled && custodyDays >= deadlineDays) {
      triageScore += 25;
      urgencyReasons.push(`Statutory chargesheet deadline (${deadlineDays} days) EXCEEDED — Default bail trigger active`);
      statutoryDeadlineApproaching = true;
    } else if (!caseRecord.chargesheetFiled && custodyDays >= deadlineDays - 10) {
      triageScore += 15;
      urgencyReasons.push(`Statutory chargesheet deadline (${deadlineDays} days) approaching within ${deadlineDays - custodyDays} days`);
      statutoryDeadlineApproaching = true;
    }

    // Trigger 4: Vulnerability Indicators (+15 points)
    if (prisoner?.age && (prisoner.age >= 60 || prisoner.age <= 21)) {
      triageScore += 15;
      vulnerabilityFlag = true;
      urgencyReasons.push(`Vulnerable age indicator (${prisoner.age} years old)`);
    }

    // Map score to priority band
    let priorityLevel: PriorityLevel = 'LOW';
    if (triageScore >= 85) {
      priorityLevel = 'CRITICAL';
    } else if (triageScore >= 65) {
      priorityLevel = 'HIGH';
    } else if (triageScore >= 45) {
      priorityLevel = 'MEDIUM';
    }

    // Update case record in DB
    await prisma.case.update({
      where: { id: caseId },
      data: {
        priorityLevel,
        triageScore,
        triageReasons: JSON.stringify(urgencyReasons),
      },
    });

    return {
      caseId,
      priorityLevel,
      triageScore,
      urgencyReasons,
      statutoryDeadlineApproaching,
      custodyDurationDays: custodyDays,
      representationMissing,
      vulnerabilityFlag,
    };
  }

  public static async getDLSAPriorityQueue(district?: string) {
    const cases = await prisma.case.findMany({
      include: {
        court: true,
        policeStation: true,
        assignments: { include: { user: true } },
        parties: { include: { prisoner: true } },
        bailAssessments: { orderBy: { createdAt: 'desc' }, take: 1 },
      },
      orderBy: [
        { triageScore: 'desc' },
        { createdAt: 'asc' },
      ],
    });

    return cases.map((c) => {
      let reasons: string[] = [];
      try {
        reasons = JSON.parse(c.triageReasons || '[]');
      } catch {
        reasons = [];
      }

      const assignedAdvocate = c.assignments.find((a) => a.roleAssigned === 'ADVOCATE')?.user?.fullName;
      const assignedPLV = c.assignments.find((a) => a.roleAssigned === 'PLV')?.user?.fullName;

      return {
        id: c.id,
        caseNumber: c.caseNumber,
        firNumber: c.firNumber,
        prisonerName: c.parties.find((p) => p.prisoner)?.prisoner?.fullName || 'Undertrial',
        courtName: c.court?.name || 'Sessions Court',
        policeStation: c.policeStation?.name || 'North Beach PS',
        priorityLevel: (c.priorityLevel || 'MEDIUM') as PriorityLevel,
        triageScore: c.triageScore || 50,
        urgencyReasons: reasons,
        custodyDaysServed: c.custodyDurationDays || 30,
        chargesheetFiled: c.chargesheetFiled,
        assignedAdvocate: assignedAdvocate || null,
        assignedPLV: assignedPLV || null,
        latestBailStatus: c.bailAssessments[0]?.eligibilityStatus || 'PENDING_EVALUATION',
      };
    });
  }
}
