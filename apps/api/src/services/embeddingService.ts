import { PrismaClient } from '@prisma/client';
import { VectorSearchResult } from '@urimai-kaavalan/types';
import { AuditService } from './auditService';

const prisma = new PrismaClient();

export class EmbeddingService {
  /**
   * Deterministic 128-dimensional term frequency vector generator for zero-cost offline embeddings.
   */
  static generateEmbedding(text: string): number[] {
    const vector = new Array(128).fill(0);
    const cleanText = text.toLowerCase().replace(/[^a-z0-9\s]/g, '');
    const tokens = cleanText.split(/\s+/).filter((t) => t.length > 2);

    for (const token of tokens) {
      let hash = 0;
      for (let i = 0; i < token.length; i++) {
        hash = (hash << 5) - hash + token.charCodeAt(i);
        hash |= 0;
      }
      const idx = Math.abs(hash) % 128;
      vector[idx] += 1;
    }

    // L2 Normalize
    const magnitude = Math.sqrt(vector.reduce((sum, val) => sum + val * val, 0));
    return magnitude > 0 ? vector.map((v) => v / magnitude) : vector;
  }

  /**
   * Cosine similarity between two normalized float vectors.
   */
  static cosineSimilarity(vecA: number[], vecB: number[]): number {
    if (vecA.length !== vecB.length) return 0;
    let dotProduct = 0;
    for (let i = 0; i < vecA.length; i++) {
      dotProduct += vecA[i] * vecB[i];
    }
    return dotProduct;
  }

  /**
   * Indexes all 1,060 stored LegalProvisions into vector embedding chunks.
   */
  static async indexAllProvisions(userId?: string) {
    const provisions = await prisma.legalProvision.findMany({
      include: { legalSource: true },
    });

    let indexedCount = 0;

    for (const p of provisions) {
      const chunkText = `[${p.legalSource.shortTitle} Section ${p.sectionNumber}] ${p.sectionTitle}: ${p.provisionText}`;
      const vector = this.generateEmbedding(chunkText);

      await prisma.legalEmbeddingChunk.upsert({
        where: { id: `chunk-${p.id}` },
        update: {
          chunkText,
          embeddingJson: JSON.stringify(vector),
          sourceHash: p.sourceHash,
        },
        create: {
          id: `chunk-${p.id}`,
          legalProvisionId: p.id,
          chunkIndex: 0,
          chunkText,
          embeddingJson: JSON.stringify(vector),
          sourceHash: p.sourceHash,
        },
      });
      indexedCount++;
    }

    await AuditService.record({
      userId,
      action: 'INDEX_LEGAL_EMBEDDINGS',
      entityType: 'VECTOR_EMBEDDING',
      payload: { totalIndexed: indexedCount },
    });

    return indexedCount;
  }

  /**
   * Cosine similarity search over LegalEmbeddingChunk.
   */
  static async searchVector(queryText: string, limit = 5): Promise<VectorSearchResult[]> {
    const queryVector = this.generateEmbedding(queryText);
    const chunks = await prisma.legalEmbeddingChunk.findMany({
      include: { legalProvision: { include: { legalSource: true } } },
    });

    const scoredResults = chunks.map((chunk) => {
      const chunkVector: number[] = JSON.parse(chunk.embeddingJson);
      const similarityScore = this.cosineSimilarity(queryVector, chunkVector);

      return {
        chunkId: chunk.id,
        provisionId: chunk.legalProvisionId,
        actShortTitle: chunk.legalProvision.legalSource.shortTitle,
        sectionNumber: chunk.legalProvision.sectionNumber,
        sectionTitle: chunk.legalProvision.sectionTitle,
        chunkText: chunk.chunkText,
        pageNumber: chunk.legalProvision.pageNumber,
        sourceHash: chunk.sourceHash,
        similarityScore,
      };
    });

    scoredResults.sort((a, b) => b.similarityScore - a.similarityScore);
    return scoredResults.slice(0, limit);
  }
}
