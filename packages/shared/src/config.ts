import { z } from 'zod';

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().optional().default('4000'),
  DATABASE_URL: z.string().optional().default('postgresql://postgres:postgres@localhost:5432/qpilot'),
  REDIS_URL: z.string().optional().default('redis://localhost:6379'),
  LOG_LEVEL: z.string().optional().default('info')
});

export type AppEnv = z.infer<typeof envSchema>;

export function loadConfig(): AppEnv {
  return envSchema.parse(process.env);
}
