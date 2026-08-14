import { describe, it, expect, beforeAll } from 'vitest';
import path from 'path';
import { LegalSourceService } from '../apps/api/src/services/legalSourceService';
import { LegalProvisionService } from '../apps/api/src/services/legalProvisionService';
import { EmbeddingService } from '../apps/api/src/services/embeddingService';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const corpusDir = path.join(__dirname, '../legal-corpus');

describe('Phase 3 RAG Vector Embedding & Similarity Search Test Suite', () => {
  beforeAll(async () => {
    await LegalSourceService.scanCorpusDirectory(corpusDir);
    await LegalProvisionService.ingestAllCorpusSources();
    await EmbeddingService.indexAllProvisions();
  }, 60000);

  it('Indexes all 1,060 provisions into LegalEmbeddingChunk records', async () => {
    const totalChunks = await prisma.legalEmbeddingChunk.count();
    expect(totalChunks).toBeGreaterThanOrEqual(1060);
  });

  it('Performs vector similarity search and returns BNSS Section 479 for undertrial detention query', async () => {
    const results = await EmbeddingService.searchVector('undertrial prisoner detention maximum period bail', 5);

    expect(results.length).toBeGreaterThan(0);
    expect(results[0].sourceHash).toBeDefined();

    const sec479Match = results.find((r) => r.sectionNumber === '479' && r.actShortTitle.includes('BNSS'));
    expect(sec479Match).toBeDefined();
    expect(sec479Match?.similarityScore).toBeGreaterThan(0);
  });

  it('Computes cosine similarity normalized scores between 0 and 1', () => {
    const vecA = EmbeddingService.generateEmbedding('undertrial prisoner bail');
    const vecB = EmbeddingService.generateEmbedding('undertrial prisoner bail application');

    const similarity = EmbeddingService.cosineSimilarity(vecA, vecB);
    expect(similarity).toBeGreaterThan(0);
    expect(similarity).toBeLessThanOrEqual(1.0);
  });
});
