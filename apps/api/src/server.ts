import express, { Express, Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import path from 'path';
import fs from 'fs';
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
import { triageRouter } from './routes/triage';
import { matchingRouter } from './routes/matching';
import { ocrRouter } from './routes/ocr';
import { voiceRouter } from './routes/voice';
import { adminRouter } from './routes/admin';
import { mlRouter } from './routes/ml';
import { apiRateLimiter, authRateLimiter } from './middleware/rateLimiter';
import { MockAIProvider } from './providers/aiMock';
import { MockECourtsProvider } from './providers/govMock';

export function createServer(): Express {
  const app = express();

  // 1. Security Headers (Helmet)
  app.use(
    helmet({
      contentSecurityPolicy: false, // Disabled for REST API compatibility
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );

  // 2. CORS Configuration
  app.use(
    cors({
      origin: process.env.CORS_ORIGIN || '*',
      methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    })
  );

  app.use(express.json({ limit: '5mb' }));

  // 3. Rate Limiting Middleware
  if (process.env.NODE_ENV !== 'test') {
    app.use('/api/auth', authRateLimiter);
    app.use('/api', apiRateLimiter);
  }

  // 4. Mount API Routers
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
  app.use('/api/triage', triageRouter);
  app.use('/api/matching', matchingRouter);
  app.use('/api/ocr', ocrRouter);
  app.use('/api/voice', voiceRouter);
  app.use('/api/admin', adminRouter);
  app.use('/api/ml', mlRouter);

  // 5. Demo Provider Status Routes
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

  // 6. Serve Web Frontend Static Build (Monorepo Deployment)
  const candidatePaths = [
    path.resolve(process.cwd(), 'apps/web/dist'),
    path.resolve(__dirname, '../web/dist'),
    path.resolve(__dirname, '../../apps/web/dist'),
    path.resolve(__dirname, '../../../apps/web/dist'),
  ];
  const webDistPath = candidatePaths.find((p) => fs.existsSync(p));

  if (webDistPath) {
    console.log(`[SERVER FRONTEND] Serving web static build from: ${webDistPath}`);
    const indexHtmlPath = path.resolve(webDistPath, 'index.html');
    app.use(express.static(webDistPath));
    app.get('*', (req: Request, res: Response, next: NextFunction) => {
      if (req.path.startsWith('/api')) {
        return next();
      }
      res.sendFile(indexHtmlPath, (err) => {
        if (err && !res.headersSent) {
          next(err);
        }
      });
    });
  }

  // 7. Global Error Sanitizer (Suppresses stack traces in production)
  app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
    const isProduction = process.env.APP_ENV === 'production' || process.env.NODE_ENV === 'production';

    if (!isProduction) {
      console.error('[SERVER ERROR]', err);
    }

    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: isProduction ? 'An unexpected internal server error occurred.' : err.message || 'Server error',
      },
      meta: {
        timestamp: new Date().toISOString(),
      },
    });
  });

  return app;
}
