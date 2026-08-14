import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserRole } from '@urimai-kaavalan/types';
import { config } from '@urimai-kaavalan/config';

export interface TokenPayload {
  userId: string;
  email: string;
  fullName: string;
  role: UserRole;
  institutionId?: string;
}

export class AuthService {
  private static readonly JWT_SECRET = config.JWT_SECRET || 'development-secret-do-not-use-in-production-32chars';
  private static readonly EXPIRES_IN = '24h';

  static async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, 10);
  }

  static async comparePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  static generateToken(payload: TokenPayload): string {
    return jwt.sign(payload, this.JWT_SECRET, { expiresIn: this.EXPIRES_IN });
  }

  static verifyToken(token: string): TokenPayload {
    return jwt.verify(token, this.JWT_SECRET) as TokenPayload;
  }
}
