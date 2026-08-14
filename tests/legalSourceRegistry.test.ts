import { describe, it, expect, beforeAll } from 'vitest';
import path from 'path';
import fs from 'fs';
import { LegalSourceService } from '../apps/api/src/services/legalSourceService';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const corpusDir = path.join(__dirname, '../legal-corpus');

describe('Phase 2A Legal Source Registry & Provenance Test Suite', () => {
  beforeAll(async () => {
    // Ingest corpus files
    await LegalSourceService.scanCorpusDirectory(corpusDir);
  });

  it('Calculates valid SHA-256 checksums for all 3 India Code PDFs', () => {
    const files = [
      'Bharatiya Nagarik Suraksha Sanhita 2023.pdf',
      'Bharatiya Nyaya Sanhita 2023.pdf',
      'Bharatiya Sakshya Adhiniyam 2023.pdf',
    ];

    for (const file of files) {
      const filePath = path.join(corpusDir, file);
      expect(fs.existsSync(filePath)).toBe(true);

      const hash = LegalSourceService.calculateSHA256(filePath);
      expect(hash).toBeDefined();
      expect(hash.length).toBe(64); // SHA-256 hex string length
    }
  });

  it('Verifies registered sources have status SOURCE_IMPORTED and authority India Code', async () => {
    const sources = await LegalSourceService.getAllSources();
    expect(sources.length).toBeGreaterThanOrEqual(3);

    const bnss = sources.find((s) => s.filename.includes('Nagarik'));
    expect(bnss).toBeDefined();
    expect(bnss?.verificationStatus).toBe('SOURCE_IMPORTED');
    expect(bnss?.sourceAuthority).toBe('India Code / Government of India');
  });

  it('Rejects duplicate registration of identical SHA-256 hash', async () => {
    const filePath = path.join(corpusDir, 'Bharatiya Nyaya Sanhita 2023.pdf');

    await expect(
      LegalSourceService.registerSource({
        officialTitle: 'Duplicate Check',
        shortTitle: 'Duplicate',
        year: 2023,
        filename: 'Duplicate_Test.pdf',
        filePath,
      })
    ).rejects.toThrow('DUPLICATE_SOURCE_HASH');
  });

  it('Verifies file disk integrity matches stored SHA-256 hash', async () => {
    const sources = await LegalSourceService.getAllSources();
    const target = sources[0];

    const integrity = await LegalSourceService.verifyFileIntegrity(target.id);
    expect(integrity.isIntact).toBe(true);
    expect(integrity.storedHash).toBe(integrity.currentHash);
  });

  it('Supports human reviewer verification workflow transitions and audit logging', async () => {
    const reviewer = await prisma.user.findFirst({ where: { role: 'LEGAL_REVIEWER' } });
    expect(reviewer).toBeDefined();

    const sources = await LegalSourceService.getAllSources();
    const target = sources[0];

    // Transition SOURCE_IMPORTED -> VERIFIED
    const updated = await LegalSourceService.updateVerificationStatus({
      sourceId: target.id,
      reviewerId: reviewer!.id,
      newStatus: 'VERIFIED',
      notes: 'Verified against Gazette of India Extraordinary publication.',
    });

    expect(updated.verificationStatus).toBe('VERIFIED');
    expect(updated.verifications.length).toBeGreaterThan(0);

    // Verify AuditLog entry recorded
    const auditLog = await prisma.auditLog.findFirst({
      where: {
        action: 'UPDATE_LEGAL_SOURCE_VERIFICATION',
        entityId: target.id,
      },
    });

    expect(auditLog).toBeDefined();
  });
});
