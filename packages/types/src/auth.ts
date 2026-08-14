export type UserRole =
  | 'FAMILY'
  | 'ADVOCATE'
  | 'PLV'
  | 'DLSA'
  | 'POLICE'
  | 'PRISON'
  | 'COURT'
  | 'JUDICIAL_RESEARCH'
  | 'NGO'
  | 'ADMIN'
  | 'LEGAL_REVIEWER';

export interface UserSession {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  institutionId?: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data: T | null;
  error: {
    code: string;
    message: string;
    details?: unknown;
  } | null;
  meta: {
    timestamp: string;
    environment: string;
  };
}
