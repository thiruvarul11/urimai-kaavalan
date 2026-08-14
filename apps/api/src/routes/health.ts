import { Router, Request, Response } from 'express';
import { config } from '@urimai-kaavalan/config';

export const healthRouter = Router();

healthRouter.get('/health', (_req: Request, res: Response) => {
  res.status(200).json({
    status: 'ok',
    service: 'urimai-kavalan-api',
    environment: config.APP_ENV,
    timestamp: new Date().toISOString(),
  });
});
