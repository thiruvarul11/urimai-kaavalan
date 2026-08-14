import { PrismaClient } from '@prisma/client';
import { ExplainableSearchResult, LegalSearchQuery } from '@urimai-kaavalan/types';
import { LegalSourceService } from './legalSourceService';
import { AuditService } from './auditService';

const prisma = new PrismaClient();

export class LegalRetrievalService {
  /**
   * Deterministic search over LegalProvision database with complete explainability metadata.
   */
  static async searchProvisions(params: LegalSearchQuery, userId?: string): Promise<ExplainableSearchResult[]> {
    const { query, actShortTitle, sectionNumber, chapterNumber, page = 1, limit = 20 } = params;

    const whereClause: any = {};

    if (actShortTitle) {
      whereClause.legalSource = {
        shortTitle: { contains: actShortTitle },
      };
    }

    if (sectionNumber) {
      whereClause.sectionNumber = { equals: sectionNumber };
    }

    if (chapterNumber) {
      whereClause.chapterNumber = { contains: chapterNumber };
    }

    if (query) {
      whereClause.OR = [
        { sectionTitle: { contains: query } },
        { sectionNumber: { contains: query } },
        { provisionText: { contains: query } },
        { chapterTitle: { contains: query } },
      ];
    }

    const provisions = await prisma.legalProvision.findMany({
      where: whereClause,
      include: {
        legalSource: true,
        legalChapter: true,
      },
      take: limit,
      skip: (page - 1) * limit,
      orderBy: { createdAt: 'asc' },
    });

    await AuditService.record({
      userId,
      action: 'SEARCH_LEGAL_PROVISIONS',
      entityType: 'LEGAL_PROVISION',
      payload: { query, actShortTitle, sectionNumber, resultsCount: provisions.length },
    });

    return provisions.map((p) => ({
      provisionId: p.id,
      actName: p.actName,
      actShortTitle: p.legalSource.shortTitle,
      actNumber: p.actNumber || undefined,
      year: p.year,
      chapterNumber: p.chapterNumber || undefined,
      chapterTitle: p.chapterTitle || undefined,
      sectionNumber: p.sectionNumber,
      sectionTitle: p.sectionTitle,
      provisionText: p.provisionText,
      pageNumber: p.pageNumber,
      sourceHash: p.sourceHash,
      sourceAuthority: p.legalSource.sourceAuthority,
      officialSourceUrl: p.legalSource.officialSourceUrl || undefined,
      verificationStatus: p.legalSource.verificationStatus,
    }));
  }

  /**
   * Fetches exact section record by Act short title & Section Number.
   */
  static async getProvisionBySection(actShortTitle: string, sectionNumber: string, userId?: string): Promise<ExplainableSearchResult | null> {
    const results = await this.searchProvisions({ actShortTitle, sectionNumber, limit: 1 }, userId);
    return results.length > 0 ? results[0] : null;
  }

  /**
   * Fetches provenance and disk SHA-256 integrity verification details for a provision.
   */
  static async getProvenanceInfo(provisionId: string) {
    const provision = await prisma.legalProvision.findUnique({
      where: { id: provisionId },
      include: { legalSource: { include: { verifications: true } }, legalChapter: true },
    });

    if (!provision) throw new Error('Legal provision not found.');

    const integrity = await LegalSourceService.verifyFileIntegrity(provision.legalSourceId);

    return {
      provisionId: provision.id,
      actName: provision.actName,
      shortTitle: provision.legalSource.shortTitle,
      sectionNumber: provision.sectionNumber,
      sectionTitle: provision.sectionTitle,
      pageNumber: provision.pageNumber,
      storedSHA256: provision.sourceHash,
      currentDiskSHA256: integrity.currentHash,
      isIntact: integrity.isIntact,
      sourceAuthority: provision.legalSource.sourceAuthority,
      sourceRepository: provision.legalSource.sourceRepository,
      officialSourceUrl: provision.legalSource.officialSourceUrl,
      verificationStatus: provision.legalSource.verificationStatus,
      verificationTrail: provision.legalSource.verifications,
    };
  }
}
