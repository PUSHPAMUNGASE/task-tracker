import { z } from 'zod';

const name = z.string().trim().min(2).max(60);
const email = z.string().trim().toLowerCase().email();
const newPassword = z.string().min(8).max(72); // bcrypt ignores bytes past 72
const loginPassword = z.string().min(1).max(72);

export const registerSchema = z
  .object({ name, email, password: newPassword })
  .strict();

export const loginSchema = z
  .object({ email, password: loginPassword })
  .strict();