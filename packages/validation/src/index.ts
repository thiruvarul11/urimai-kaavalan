import { z } from 'zod';

export const userRoleEnum = z.enum([
  'FAMILY',
  'ADVOCATE',
  'PLV',
  'DLSA',
  'POLICE',
  'PRISON',
  'COURT',
  'JUDICIAL_RESEARCH',
  'NGO',
  'ADMIN',
  'LEGAL_REVIEWER',
]);

export const appEnvironmentEnum = z.enum([
  'development',
  'test',
  'demo',
  'pilot',
  'production',
]);

export const healthCheckResponseSchema = z.object({
  status: z.literal('ok'),
  service: z.string(),
  environment: z.string(),
  timestamp: z.string(),
});

export const caseSearchQuerySchema = z.object({
  caseNumber: z.string().min(3).optional(),
  firNumber: z.string().min(3).optional(),
  district: z.string().optional(),
});

export const paginationSchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
});
