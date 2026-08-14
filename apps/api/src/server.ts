import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { healthRouter } from './routes/health';
import { authRouter } from './routes/auth';
import { casesRouter } from './routes/cases';
import { documentsRouter } from './routes/documents';
import { notificationsRouter } from './routes/notifications';
import { legalSourcesRouter } from './routes/legalSources';
import { legalProvisionsRouter } from './routes/legalProvisions';
import { legalRetrievalRouter } from './routes/legalRetrieval';
import { legalRulesRouter } from './routes/legalRules';
import { proceduralRulesRouter } from './routes/proceduralRules';
import { decisionSupportRouter } from './routes/decisionSupport';
import { ragRouter } from './routes/rag';
import { MockAIProvider } from './providers/aiMock';
import { MockECourtsProvider } from './providers/govMock';

export function createServer(): Express {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json());

  // Mount API routers
  app.use('/api', healthRouter);
  app.use('/api/auth', authRouter);
  app.use('/api/cases', casesRouter);
  app.use('/api/documents', documentsRouter);
  app.use('/api/notifications', notificationsRouter);
  app.use('/api/legal-sources', legalSourcesRouter);
  app.use('/api/legal-provisions', legalProvisionsRouter);
  app.use('/api/legal-retrieval', legalRetrievalRouter);
  app.use('/api/legal-rules', legalRulesRouter);
  app.use('/api/procedural-rules', proceduralRulesRouter);
  app.use('/api/decision-support', decisionSupportRouter);
  app.use('/api/rag', ragRouter);

  // Demo status routes for AI and Government mock providers
  app.get('/api/providers/ai-status', async (_req: Request, res: Response) => {
    const provider = new MockAIProvider();
    const result = await provider.generateDraft('Sample Health Check Prompt');
    res.json({ success: true, provider: 'MockAIProvider', result });
  });

  app.get('/api/integrations/ecourts-status', async (_req: Request, res: Response) => {
    const provider = new MockECourtsProvider();
    const result = await provider.getCaseStatus('DEMO-CINO-12345');
    res.json({ success: true, provider: 'MockECourtsProvider', result });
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
