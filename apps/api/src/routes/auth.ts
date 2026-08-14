import { Router, Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthService } from '../services/authService';
import { authenticateToken, AuthenticatedRequest } from '../middleware/auth';
import { AuditService } from '../services/auditService';
import { UserRole } from '@urimai-kaavalan/types';

const prisma = new PrismaClient();
export const authRouter = Router();

authRouter.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        error: { code: 'MISSING_FIELDS', message: 'Email and password are required.' },
      });
    }

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password.' },
      });
    }

    const isMatch = await AuthService.comparePassword(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password.' },
      });
    }

    const token = AuthService.generateToken({
      userId: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role as UserRole,
      institutionId: user.institutionId || undefined,
    });

    await AuditService.record({
      userId: user.id,
      action: 'USER_LOGIN',
      entityType: 'USER',
      entityId: user.id,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });

    return res.status(200).json({
      success: true,
      data: {
        token,
        user: {
          id: user.id,
          email: user.email,
          fullName: user.fullName,
          role: user.role as UserRole,
          phone: user.phone,
        },
      },
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({
      success: false,
      error: { code: 'SERVER_ERROR', message: errorMsg },
    });
  }
});

authRouter.get('/me', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  return res.status(200).json({
    success: true,
    data: { user: req.user },
  });
});

authRouter.post('/logout', authenticateToken, async (req: AuthenticatedRequest, res: Response) => {
  if (req.user) {
    await AuditService.record({
      userId: req.user.userId,
      action: 'USER_LOGOUT',
      entityType: 'USER',
      entityId: req.user.userId,
      ipAddress: req.ip,
      userAgent: req.get('user-agent'),
    });
  }

  return res.status(200).json({
    success: true,
    data: { message: 'Logged out successfully.' },
  });
});
