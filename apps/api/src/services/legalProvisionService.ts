import { PrismaClient } from '@prisma/client';
import { PDFExtractionService, PDFExtractionResult } from './pdfExtractionService';
import { AuditService } from './auditService';
import path from 'path';
import fs from 'fs';

const prisma = new PrismaClient();

export class LegalProvisionService {
  /**
   * Ingests provisions from a registered LegalSource PDF.
   */
  static async ingestLegalSourceProvisions(sourceId: string, userId?: string) {
    const source = await prisma.legalSource.findUnique({ where: { id: sourceId } });
    if (!source) {
      throw new Error(`Legal source not found for ID: ${sourceId}`);
    }

    if (!fs.existsSync(source.filePath)) {
      throw new Error(`File missing on disk at path: ${source.filePath}`);
    }

    // 1. Mark status PROCESSING
    await prisma.legalSource.update({
      where: { id: sourceId },
      data: { ingestionStatus: 'PROCESSING' },
    });

    try {
      // 2. Perform Extraction with pre-extraction SHA-256 hash validation
      const extraction: PDFExtractionResult = await PDFExtractionService.extractCorpusPDF(
        source.filePath,
        source.sha256Hash
      );

      // 3. Upsert Chapters
      for (const ch of extraction.chapters) {
        await prisma.legalChapter.upsert({
          where: {
            legalSourceId_chapterNumber: {
              legalSourceId: source.id,
              chapterNumber: ch.chapterNumber,
            },
          },
          update: {
            chapterTitle: ch.chapterTitle,
            startPage: ch.startPage,
          },
          create: {
            legalSourceId: source.id,
            actShortTitle: source.shortTitle,
            chapterNumber: ch.chapterNumber,
            chapterTitle: ch.chapterTitle,
            startPage: ch.startPage,
          },
        });
      }

      // 4. Upsert Provisions with Idempotency & Duplicate Protection
      let insertedCount = 0;
      for (const sec of extraction.sections) {
        const chapter = sec.chapterNumber
          ? await prisma.legalChapter.findUnique({
              where: {
                legalSourceId_chapterNumber: {
                  legalSourceId: source.id,
                  chapterNumber: sec.chapterNumber,
                },
              },
            })
          : null;

        await prisma.legalProvision.upsert({
          where: {
            legalSourceId_sectionNumber: {
              legalSourceId: source.id,
              sectionNumber: sec.sectionNumber,
            },
          },
          update: {
            actName: source.officialTitle,
            actNumber: source.actNumber,
            year: source.year,
            chapterNumber: sec.chapterNumber,
            chapterTitle: sec.chapterTitle,
            legalChapterId: chapter?.id,
            sectionTitle: sec.sectionTitle,
            provisionText: sec.provisionText,
            pageNumber: sec.pageNumber,
            sourceHash: source.sha256Hash,
            ingestionStatus: 'PROCESSED',
          },
          create: {
            legalSourceId: source.id,
            legalChapterId: chapter?.id,
            actName: source.officialTitle,
            actNumber: source.actNumber,
            year: source.year,
            chapterNumber: sec.chapterNumber,
            chapterTitle: sec.chapterTitle,
            sectionNumber: sec.sectionNumber,
            sectionTitle: sec.sectionTitle,
            provisionText: sec.provisionText,
            pageNumber: sec.pageNumber,
            sourceHash: source.sha256Hash,
            ingestionStatus: 'PROCESSED',
          },
        });
        insertedCount++;
      }

      // 5. Determine final ingestion status
      const finalStatus = extraction.ocrRequiredPages.length > 0 && extraction.sections.length === 0
        ? 'REQUIRES_OCR'
        : 'PROCESSED';

      const updatedSource = await prisma.legalSource.update({
        where: { id: sourceId },
        data: {
          ingestionStatus: finalStatus,
          notes: `${source.notes || ''}\n[Ingestion Summary]: Extracted ${insertedCount} provisions across ${extraction.totalPages} pages (${extraction.ocrRequiredPages.length} pages flagged OCR).`,
        },
        include: { provisions: true, chapters: true },
      });

      await AuditService.record({
        userId,
        action: 'INGEST_LEGAL_PROVISIONS',
        entityType: 'LEGAL_SOURCE',
        entityId: sourceId,
        payload: {
          actShortTitle: source.shortTitle,
          extractedProvisionsCount: insertedCount,
          status: finalStatus,
          sha256Hash: source.sha256Hash,
        },
      });

      return {
        source: updatedSource,
        provisionsCount: insertedCount,
        chaptersCount: extraction.chapters.length,
        totalPages: extraction.totalPages,
        ocrRequiredPages: extraction.ocrRequiredPages,
      };
    } catch (err: unknown) {
      await prisma.legalSource.update({
        where: { id: sourceId },
        data: { ingestionStatus: 'FAILED' },
      });
      throw err;
    }
  }

  /**
   * Ingests all registered corpus sources in legal-corpus directory.
   */
  static async ingestAllCorpusSources(userId?: string) {
    const sources = await prisma.legalSource.findMany();
    const results = [];

    for (const src of sources) {
      const res = await this.ingestLegalSourceProvisions(src.id, userId);
      results.push(res);
    }

    return results;
  }

  static async getProvisions(filters?: { actShortTitle?: string; sectionNumber?: string; chapterNumber?: string }) {
    return prisma.legalProvision.findMany({
      where: {
        legalSource: filters?.actShortTitle
          ? { shortTitle: { contains: filters.actShortTitle } }
          : undefined,
        sectionNumber: filters?.sectionNumber ? { equals: filters.sectionNumber } : undefined,
        chapterNumber: filters?.chapterNumber ? { equals: filters.chapterNumber } : undefined,
      },
      include: {
        legalSource: true,
        legalChapter: true,
      },
      orderBy: { createdAt: 'asc' },
    });
  }

  static async getProvisionById(id: string) {
    return prisma.legalProvision.findUnique({
      where: { id },
      include: { legalSource: true, legalChapter: true },
    });
  }
}
