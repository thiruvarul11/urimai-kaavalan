import { PrismaClient } from '@prisma/client';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { AuditService } from './auditService';

const prisma = new PrismaClient();

export interface RegisterSourceInput {
  officialTitle: string;
  shortTitle: string;
  actNumber?: string;
  year: number;
  sourceAuthority?: string;
  sourceRepository?: string;
  officialSourceUrl?: string;
  filename: string;
  filePath: string;
  language?: string;
  documentVersion?: string;
  jurisdiction?: string;
  notes?: string;
}

export class LegalSourceService {
  /**
   * Calculates SHA-256 hash byte-for-byte of a file on disk.
   */
  static calculateSHA256(filePath: string): string {
    const fileBuffer = fs.readFileSync(filePath);
    return crypto.createHash('sha256').update(fileBuffer).digest('hex');
  }

  /**
   * Registers a new legal source document in the registry.
   */
  static async registerSource(input: RegisterSourceInput, userId?: string) {
    if (!fs.existsSync(input.filePath)) {
      throw new Error(`File not found on disk at path: ${input.filePath}`);
    }

    const stat = fs.statSync(input.filePath);
    const sha256Hash = this.calculateSHA256(input.filePath);

    // Duplicate Detection Check by SHA-256
    const existingByHash = await prisma.legalSource.findUnique({
      where: { sha256Hash },
    });

    if (existingByHash) {
      throw new Error(`DUPLICATE_SOURCE_HASH: Legal source with hash ${sha256Hash} is already registered (${existingByHash.filename}).`);
    }

    // Register with default status SOURCE_IMPORTED
    const legalSource = await prisma.legalSource.create({
      data: {
        officialTitle: input.officialTitle,
        shortTitle: input.shortTitle,
        actNumber: input.actNumber,
        year: input.year,
        sourceAuthority: input.sourceAuthority || 'India Code / Government of India',
        sourceRepository: input.sourceRepository || 'India Code Repository (indiacode.nic.in)',
        officialSourceUrl: input.officialSourceUrl,
        filename: input.filename,
        filePath: input.filePath,
        language: input.language || 'en',
        documentVersion: input.documentVersion || `${input.year} Official Publication`,
        jurisdiction: input.jurisdiction || 'India / Central',
        fileSizeBytes: stat.size,
        sha256Hash,
        sourceType: 'STATUTE_ACT',
        verificationStatus: 'SOURCE_IMPORTED',
        notes: input.notes,
      },
    });

    await AuditService.record({
      userId,
      action: 'REGISTER_LEGAL_SOURCE',
      entityType: 'LEGAL_SOURCE',
      entityId: legalSource.id,
      payload: {
        filename: legalSource.filename,
        sha256Hash,
        status: 'SOURCE_IMPORTED',
      },
    });

    return legalSource;
  }

  /**
   * Scans legal-corpus directory and registers known official PDFs.
   */
  static async scanCorpusDirectory(corpusDir: string, userId?: string) {
    const defaultMeta: Record<string, { officialTitle: string; shortTitle: string; actNumber: string; year: number; url: string }> = {
      'Bharatiya Nagarik Suraksha Sanhita 2023.pdf': {
        officialTitle: 'The Bharatiya Nagarik Suraksha Sanhita, 2023',
        shortTitle: 'BNSS 2023',
        actNumber: 'Act No. 46 of 2023',
        year: 2023,
        url: 'https://www.indiacode.nic.in/handle/123456789/20063',
      },
      'Bharatiya Nyaya Sanhita 2023.pdf': {
        officialTitle: 'The Bharatiya Nyaya Sanhita, 2023',
        shortTitle: 'BNS 2023',
        actNumber: 'Act No. 45 of 2023',
        year: 2023,
        url: 'https://www.indiacode.nic.in/handle/123456789/20062',
      },
      'Bharatiya Sakshya Adhiniyam 2023.pdf': {
        officialTitle: 'The Bharatiya Sakshya Adhiniyam, 2023',
        shortTitle: 'BSA 2023',
        actNumber: 'Act No. 47 of 2023',
        year: 2023,
        url: 'https://www.indiacode.nic.in/handle/123456789/20064',
      },
    };

    const results = [];
    const files = fs.readdirSync(corpusDir).filter((f) => f.endsWith('.pdf'));

    for (const filename of files) {
      const filePath = path.join(corpusDir, filename);
      const meta = defaultMeta[filename] || {
        officialTitle: filename.replace('.pdf', ''),
        shortTitle: filename.replace('.pdf', ''),
        actNumber: 'Act of 2023',
        year: 2023,
        url: 'https://www.indiacode.nic.in',
      };

      const existing = await prisma.legalSource.findUnique({
        where: { filename },
      });

      if (existing) {
        results.push(existing);
      } else {
        const source = await this.registerSource(
          {
            officialTitle: meta.officialTitle,
            shortTitle: meta.shortTitle,
            actNumber: meta.actNumber,
            year: meta.year,
            sourceAuthority: 'India Code / Government of India',
            sourceRepository: 'India Code Repository (indiacode.nic.in)',
            officialSourceUrl: meta.url,
            filename,
            filePath,
            language: 'en',
            notes: 'Imported from official India Code PDF repository.',
          },
          userId
        );
        results.push(source);
      }
    }

    return results;
  }

  /**
   * Verifies disk file SHA-256 against stored hash to catch tampering.
   */
  static async verifyFileIntegrity(sourceId: string): Promise<{ isIntact: boolean; storedHash: string; currentHash: string }> {
    const source = await prisma.legalSource.findUnique({ where: { id: sourceId } });
    if (!source) throw new Error('Legal source not found.');

    if (!fs.existsSync(source.filePath)) {
      throw new Error(`File missing on disk at path: ${source.filePath}`);
    }

    const currentHash = this.calculateSHA256(source.filePath);
    const isIntact = currentHash === source.sha256Hash;

    return { isIntact, storedHash: source.sha256Hash, currentHash };
  }

  /**
   * Updates verification status with reviewer audit history.
   */
  static async updateVerificationStatus(params: {
    sourceId: string;
    reviewerId: string;
    newStatus: string;
    notes?: string;
  }) {
    const source = await prisma.legalSource.findUnique({ where: { id: params.sourceId } });
    if (!source) throw new Error('Legal source not found.');

    const previousStatus = source.verificationStatus;

    // Record verification audit event in LegalSourceVerification table
    await prisma.legalSourceVerification.create({
      data: {
        legalSourceId: params.sourceId,
        reviewerId: params.reviewerId,
        previousStatus,
        newStatus: params.newStatus,
        notes: params.notes,
      },
    });

    // Update LegalSource status
    const updatedSource = await prisma.legalSource.update({
      where: { id: params.sourceId },
      data: {
        verificationStatus: params.newStatus,
        notes: params.notes ? `${source.notes || ''}\n[Status Change]: ${params.notes}` : source.notes,
      },
      include: { verifications: { include: { reviewer: true } } },
    });

    await AuditService.record({
      userId: params.reviewerId,
      action: 'UPDATE_LEGAL_SOURCE_VERIFICATION',
      entityType: 'LEGAL_SOURCE',
      entityId: params.sourceId,
      payload: { previousStatus, newStatus: params.newStatus, notes: params.notes },
    });

    return updatedSource;
  }

  static async getAllSources(statusFilter?: string) {
    return prisma.legalSource.findMany({
      where: statusFilter ? { verificationStatus: statusFilter } : undefined,
      include: { verifications: { include: { reviewer: true } } },
      orderBy: { officialTitle: 'asc' },
    });
  }

  static async getSourceById(id: string) {
    return prisma.legalSource.findUnique({
      where: { id },
      include: { verifications: { include: { reviewer: true } } },
    });
  }
}
