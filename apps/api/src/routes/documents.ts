import { Router, Response } from 'express';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth';
import { DocumentService } from '../services/documentService';
import { AuditService } from '../services/auditService';

export const documentsRouter = Router();

documentsRouter.get('/case/:caseId', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const caseId = req.params.caseId;
    const documents = await DocumentService.getDocumentsForCase(caseId);

    await AuditService.record({
      userId: req.user!.userId,
      action: 'VIEW_DOCUMENTS_FOR_CASE',
      entityType: 'DOCUMENT',
      entityId: caseId,
      ipAddress: req.ip,
    });

    return res.status(200).json({ success: true, data: documents });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

documentsRouter.post('/upload', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { caseId, title, category, mimeType, fileUrl } = req.body;

    const doc = await DocumentService.createDocument({
      caseId,
      title,
      category,
      mimeType: mimeType || 'application/pdf',
      fileUrl,
      uploadedBy: req.user!.userId,
    });

    await AuditService.record({
      userId: req.user!.userId,
      action: 'UPLOAD_DOCUMENT',
      entityType: 'DOCUMENT',
      entityId: doc.id,
      ipAddress: req.ip,
    });

    return res.status(201).json({ success: true, data: doc });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});
