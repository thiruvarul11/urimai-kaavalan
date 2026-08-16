import { Router, Response } from 'express';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth';
import { VoiceService } from '../services/voiceService';

export const voiceRouter = Router();

voiceRouter.post('/session', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { language = 'ta', audioBase64 } = req.body;
    const session = await VoiceService.processVoiceQuery({ language, audioBase64 });

    return res.status(200).json({ success: true, data: session });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

voiceRouter.post('/synthesize', async (req: AuthenticatedRequest, res: Response) => {
  try {
    const { text, language = 'ta' } = req.body;
    const result = await VoiceService.synthesizeText({ text, language });

    return res.status(200).json({ success: true, data: result });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});
