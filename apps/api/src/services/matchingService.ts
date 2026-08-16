import { prisma } from '../prisma';
import { LawyerMatchCandidate, PLVMatchCandidate } from '@urimai-kaavalan/types';

export class MatchingService {
  public static async recommendLawyers(
    caseId: string,
    preferredDistrict?: string,
    requiredLanguage: string = 'Tamil'
  ): Promise<LawyerMatchCandidate[]> {
    const lawyers = await prisma.lawyer.findMany({
      where: { isAvailable: true },
      include: { user: true },
    });

    const results: LawyerMatchCandidate[] = [];

    for (const lawyer of lawyers) {
      let score = 50;
      const reasons: string[] = [];

      // District Match (+30 points)
      if (preferredDistrict && lawyer.district?.toLowerCase() === preferredDistrict.toLowerCase()) {
        score += 30;
        reasons.push(`Based in target district (${lawyer.district})`);
      } else {
        score += 15;
        reasons.push('State panel advocate');
      }

      // Language Match (+20 points)
      const spoken = lawyer.languagesSpoken || 'English, Tamil';
      if (spoken.toLowerCase().includes(requiredLanguage.toLowerCase())) {
        score += 20;
        reasons.push(`Fluent in required language (${requiredLanguage})`);
      }

      // Specialization (+15 points)
      if (lawyer.specialization?.toLowerCase().includes('criminal') || lawyer.specialization?.toLowerCase().includes('bail')) {
        score += 15;
        reasons.push(`Specialized in ${lawyer.specialization}`);
      }

      // Workload Penalty (-5 points per active case)
      const activeWorkload = lawyer.currentWorkload || 0;
      const workloadPenalty = activeWorkload * 5;
      score = Math.max(10, score - workloadPenalty);
      reasons.push(`Current caseload: ${activeWorkload} active cases`);

      results.push({
        lawyerId: lawyer.id,
        userId: lawyer.userId,
        fullName: lawyer.user.fullName,
        district: lawyer.district || 'Chennai',
        specialization: lawyer.specialization || 'Criminal Law & Remand',
        languagesSpoken: spoken.split(',').map((s) => s.trim()),
        currentWorkload: activeWorkload,
        isAvailable: lawyer.isAvailable,
        matchScore: Math.min(100, score),
        matchReasons: reasons,
      });
    }

    // Sort highest match score first
    return results.sort((a, b) => b.matchScore - a.matchScore);
  }

  public static async recommendPLVs(
    caseId: string,
    preferredDistrict?: string,
    requiredLanguage: string = 'Tamil'
  ): Promise<PLVMatchCandidate[]> {
    const plvs = await prisma.pLV.findMany({
      where: { isAvailable: true },
      include: { user: true },
    });

    const results: PLVMatchCandidate[] = [];

    for (const plv of plvs) {
      let score = 50;
      const reasons: string[] = [];

      if (preferredDistrict && plv.district?.toLowerCase() === preferredDistrict.toLowerCase()) {
        score += 35;
        reasons.push(`Assigned to local district (${plv.district})`);
      }

      const spoken = plv.languagesSpoken || 'English, Tamil';
      if (spoken.toLowerCase().includes(requiredLanguage.toLowerCase())) {
        score += 20;
        reasons.push(`Fluent in ${requiredLanguage}`);
      }

      const activeWorkload = plv.currentWorkload || 0;
      score = Math.max(10, score - activeWorkload * 5);
      reasons.push(`Active family assignments: ${activeWorkload}`);

      results.push({
        plvId: plv.id,
        userId: plv.userId,
        fullName: plv.user.fullName,
        district: plv.district || 'Chennai',
        assignedArea: plv.assignedArea || 'Central Zone',
        languagesSpoken: spoken.split(',').map((s) => s.trim()),
        currentWorkload: activeWorkload,
        isAvailable: plv.isAvailable,
        matchScore: Math.min(100, score),
        matchReasons: reasons,
      });
    }

    return results.sort((a, b) => b.matchScore - a.matchScore);
  }
}
