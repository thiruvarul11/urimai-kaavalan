import { z } from 'zod';
import dotenv from 'dotenv';
import { appEnvironmentEnum } from '@urimai-kaavalan/validation';

dotenv.config();

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  APP_ENV: appEnvironmentEnum.default('development'),
  PORT: z.coerce.number().default(3001),
  API_URL: z.string().url().default('http://localhost:3001'),
  WEB_URL: z.string().url().default('http://localhost:3000'),
  JWT_SECRET: z.string().default('development-secret-do-not-use-in-production-32chars'),
  DATABASE_URL: z.string().default('postgresql://postgres:postgres@localhost:5432/urimai_kavalan_db?schema=public'),
  REDIS_URL: z.string().default('redis://localhost:6379'),
  ENABLE_DEMO_WATERMARK: z.coerce.boolean().default(true),
});

export const config = envSchema.parse(process.env);
export type Config = z.infer<typeof envSchema>;
