import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export interface CreateAuditLogParams {
  userId?: string;
  action: string;
  entityType: string;
  entityId?: string;
  ipAddress?: string;
  userAgent?: string;
  payload?: Record<string, unknown>;
}

export class AuditService {
  static async record(params: CreateAuditLogParams): Promise<void> {
    try {
      // Sanitize payload to prevent logging passwords/tokens
      const sanitizedPayload = params.payload ? { ...params.payload } : undefined;
      if (sanitizedPayload) {
        delete sanitizedPayload.password;
        delete sanitizedPayload.token;
        delete sanitizedPayload.jwt;
      }

      await prisma.auditLog.create({
        data: {
          userId: params.userId,
          action: params.action,
          entityType: params.entityType,
          entityId: params.entityId,
          ipAddress: params.ipAddress,
          userAgent: params.userAgent,
          payload: sanitizedPayload ? JSON.stringify(sanitizedPayload) : null,
        },
      });
    } catch (err) {
      console.error('[AUDIT LOG FAILED]', err);
    }
  }
}
