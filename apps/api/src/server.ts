import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { healthRouter } from './routes/health';
import { MockAIProvider } from './providers/aiMock';
import { MockECourtsProvider } from './providers/govMock';

export function createServer(): Express {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json());

  // Mount API health router
  app.use('/api', healthRouter);

  // Demo status route for AI provider state check
  app.get('/api/providers/ai-status', async (_req: Request, res: Response) => {
    const provider = new MockAIProvider();
    const result = await provider.generateDraft('Sample Health Check Prompt');
    res.json({
      success: true,
      provider: 'MockAIProvider',
      result,
    });
  });

  // Demo status route for Government integration state check
  app.get('/api/integrations/ecourts-status', async (_req: Request, res: Response) => {
    const provider = new MockECourtsProvider();
    const result = await provider.getCaseStatus('DEMO-CINO-12345');
    res.json({
      success: true,
      provider: 'MockECourtsProvider',
      result,
    });
  });

  // Global Error Handler
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    console.error('[API ERROR]', err);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: err.message || 'An unexpected server error occurred.',
      },
      meta: {
        timestamp: new Date().toISOString(),
        environment: process.env.APP_ENV || 'development',
      },
    });
  });

  return app;
}
