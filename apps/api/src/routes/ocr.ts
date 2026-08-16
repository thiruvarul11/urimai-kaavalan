import { Router, Response } from 'express';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth';
import { OCRExtractionService } from '../services/ocrExtractionService';
import { AuditService } from '../services/auditService';

export const ocrRouter = Router();

ocrRouter.post('/process', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { documentId, originalText } = req.body;

    const result = await OCRExtractionService.processDocument({
      documentId,
      originalText,
    });

    await AuditService.record({
      userId: req.user!.userId,
      action: 'RUN_DOCUMENT_OCR_EXTRACTION',
      entityType: 'DOCUMENT_OCR',
      entityId: documentId,
      ipAddress: req.ip,
    });

    return res.status(200).json({ success: true, data: result });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

ocrRouter.post('/confirm', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { documentId, confirmedFields } = req.body;

    const result = await OCRExtractionService.confirmOCRFields(documentId, confirmedFields);

    await AuditService.record({
      userId: req.user!.userId,
      action: 'CONFIRM_DOCUMENT_OCR_FIELDS',
      entityType: 'DOCUMENT_OCR',
      entityId: documentId,
      payload: { confirmedFields },
      ipAddress: req.ip,
    });

    return res.status(200).json({ success: true, data: result });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});
