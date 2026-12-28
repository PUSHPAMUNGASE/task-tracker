import { z } from 'zod';

// Fail fast at startup if configuration is wrong.
export const env = z.object({
  PORT: z.coerce.number().default(4000),
  MONGODB_URI: z.string().min(1),
  JWT_SECRET: z.string().min(32),
  JWT_EXPIRES_IN: z.string().default('1d'),
  CLIENT_ORIGIN: z.string().url().default('http://localhost:5173'),
}).parse(process.env);
