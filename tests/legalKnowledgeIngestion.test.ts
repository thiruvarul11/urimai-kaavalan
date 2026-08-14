import { describe, it, expect, beforeAll } from 'vitest';
import path from 'path';
import fs from 'fs';
import { LegalProvisionService } from '../apps/api/src/services/legalProvisionService';
import { PDFExtractionService } from '../apps/api/src/services/pdfExtractionService';
import { LegalSourceService } from '../apps/api/src/services/legalSourceService';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const corpusDir = path.join(__dirname, '../legal-corpus');

describe('Phase 2B Legal Knowledge Foundation & Ingestion Test Suite', () => {
  beforeAll(async () => {
    // Register legal sources and trigger PDF provision ingestion
    await LegalSourceService.scanCorpusDirectory(corpusDir);
    await LegalProvisionService.ingestAllCorpusSources();
  }, 60000);

  it('Verifies SHA-256 pre-check and rejects mismatched PDF source hash', async () => {
    const bnssPath = path.join(corpusDir, 'Bharatiya Nagarik Suraksha Sanhita 2023.pdf');
    const fakeHash = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';

    await expect(
      PDFExtractionService.extractCorpusPDF(bnssPath, fakeHash)
    ).rejects.toThrow('SOURCE_HASH_MISMATCH');
  });

  it('Extracts Section 479 BNSS with complete PDF page provenance and exact verbatim text', async () => {
    const sec479 = await prisma.legalProvision.findFirst({
      where: {
        actName: { contains: 'Nagarik' },
        sectionNumber: '479',
      },
      include: { legalSource: true },
    });

    expect(sec479).toBeDefined();
    expect(sec479?.sectionTitle).toContain('Maximum period');
    expect(sec479?.provisionText).toContain('period of investigation');
    expect(sec479?.pageNumber).toBeGreaterThan(0);
    expect(sec479?.sourceHash).toBe(sec479?.legalSource.sha256Hash);
    expect(sec479?.ingestionStatus).toBe('PROCESSED');
  });

  it('Extracts provisions for BNS 2023 (Penal Code)', async () => {
    const bnsProvisions = await prisma.legalProvision.findMany({
      where: { actName: { contains: 'Nyaya' } },
    });

    expect(bnsProvisions.length).toBeGreaterThan(300);
  });

  it('Extracts provisions for BSA 2023 (Evidence Code)', async () => {
    const bsaProvisions = await prisma.legalProvision.findMany({
      where: { actName: { contains: 'Sakshya' } },
    });

    expect(bsaProvisions.length).toBeGreaterThan(150);
  });

  it('Prevents duplicate provisions on re-ingestion (Idempotency)', async () => {
    const initialCount = await prisma.legalProvision.count();

    // Re-run single source ingestion to test idempotency
    const bsaSource = await prisma.legalSource.findFirst({ where: { shortTitle: 'BSA 2023' } });
    if (bsaSource) {
      await LegalProvisionService.ingestLegalSourceProvisions(bsaSource.id);
    }

    const postReingestionCount = await prisma.legalProvision.count();
    expect(postReingestionCount).toBe(initialCount);
  }, 30000);

  it('Provides query service by Act and Section Number', async () => {
    const provisions = await LegalProvisionService.getProvisions({
      actShortTitle: 'BNSS',
      sectionNumber: '479',
    });

    expect(provisions.length).toBe(1);
    expect(provisions[0].sectionNumber).toBe('479');
    expect(provisions[0].legalSource).toBeDefined();
  });
});
