import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';

const prisma = new PrismaClient();

export interface CreateDocumentParams {
  caseId: string;
  title: string;
  category: string;
  mimeType: string;
  fileUrl: string;
  uploadedBy: string;
}

export class DocumentService {
  static async createDocument(params: CreateDocumentParams) {
    const fileHash = crypto.createHash('sha256').update(params.fileUrl + Date.now()).digest('hex');

    const document = await prisma.document.create({
      data: {
        caseId: params.caseId,
        title: params.title,
        category: params.category,
        mimeType: params.mimeType,
        fileUrl: params.fileUrl,
        versions: {
          create: {
            versionNo: 1,
            fileHash,
            uploadedBy: params.uploadedBy,
          },
        },
      },
      include: { versions: true },
    });

    return document;
  }

  static async getDocumentsForCase(caseId: string) {
    return prisma.document.findMany({
      where: { caseId },
      include: { versions: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
