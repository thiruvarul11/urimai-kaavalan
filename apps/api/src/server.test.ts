import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createServer } from './server';

describe('API Foundation Tests', () => {
  const app = createServer();

  it('GET /api/health returns 200 with status ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toHaveProperty('status', 'ok');
    expect(res.body).toHaveProperty('service', 'urimai-kavalan-api');
    expect(res.body).toHaveProperty('timestamp');
  });

  it('GET /api/providers/ai-status returns mock disclaimer', async () => {
    const res = await request(app).get('/api/providers/ai-status');
    expect(res.status).toBe(200);
    expect(res.body.result.disclaimer).toContain('DEMO / NOT CONFIGURED');
  });

  it('GET /api/integrations/ecourts-status returns authorization required notice', async () => {
    const res = await request(app).get('/api/integrations/ecourts-status');
    expect(res.status).toBe(200);
    expect(res.body.result.message).toContain('OFFICIAL INTEGRATION NOT CONFIGURED');
  });
});
