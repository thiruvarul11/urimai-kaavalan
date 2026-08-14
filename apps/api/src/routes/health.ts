import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
export const healthRouter = Router();

// GET /api/health — Hardened health check endpoint with DB ping latency metrics
healthRouter.get('/health', async (_req: Request, res: Response) => {
  const startTime = Date.now();
  try {
    // DB Ping
    await prisma.$queryRaw`SELECT 1`;
    const dbLatencyMs = Date.now() - startTime;

    return res.status(200).json({
      success: true,
      status: 'UP',
      node: 'URIMAI_KAVALAN_API_PILOT',
      environment: process.env.APP_ENV || 'development',
      uptimeSeconds: process.uptime(),
      dbLatencyMs,
      timestamp: new Date().toISOString(),
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Database ping failed';
    return res.status(503).json({
      success: false,
      status: 'DOWN',
      error: { code: 'DATABASE_UNAVAILABLE', message: errorMsg },
      timestamp: new Date().toISOString(),
    });
  }
});
