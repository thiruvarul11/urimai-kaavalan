import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { createServer } from '../apps/api/src/server';
import { AuthService } from '../apps/api/src/services/authService';

describe('Phase 1 Security & RBAC Test Suite', () => {
  const app = createServer();

  it('Rejects unauthenticated requests with 401 Unauthorized', async () => {
    const res = await request(app).get('/api/cases');
    expect(res.status).toBe(401);
    expect(res.body.error.code).toBe('UNAUTHORIZED');
  });

  it('Verifies JWT token generation and decryption', () => {
    const token = AuthService.generateToken({
      userId: 'test-user-123',
      email: 'family@demo.urimaikavalan.org',
      fullName: 'Kavitha S.',
      role: 'FAMILY',
    });

    expect(token).toBeDefined();
    const verified = AuthService.verifyToken(token);
    expect(verified.userId).toBe('test-user-123');
    expect(verified.role).toBe('FAMILY');
  });

  it('Enforces server-side RBAC: FAMILY role cannot call DLSA assignment API', async () => {
    const familyToken = AuthService.generateToken({
      userId: 'test-family-id',
      email: 'family@demo.urimaikavalan.org',
      fullName: 'Kavitha S.',
      role: 'FAMILY',
    });

    const res = await request(app)
      .post('/api/cases/dummy-case-id/assignments')
      .set('Authorization', `Bearer ${familyToken}`)
      .send({ targetUserId: 'some-lawyer-id', roleAssigned: 'ADVOCATE' });

    expect(res.status).toBe(403);
    expect(res.body.error.code).toBe('FORBIDDEN');
  });

  it('Verifies password hashing integrity', async () => {
    const hash = await AuthService.hashPassword('SecretPassword123!');
    const isMatch = await AuthService.comparePassword('SecretPassword123!', hash);
    const isWrongMatch = await AuthService.comparePassword('WrongPassword!', hash);

    expect(isMatch).toBe(true);
    expect(isWrongMatch).toBe(false);
  });
});
