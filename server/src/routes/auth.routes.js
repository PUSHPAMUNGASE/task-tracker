import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import * as controller from '../controllers/auth.controller.js';
import { validate } from '../middleware/validate.js';
import { registerSchema, loginSchema } from '../validators/auth.schema.js';

export const authRoutes = Router();
authRoutes.use(rateLimit({
  windowMs: 15 * 60 * 1000, limit: 20,
  message: { error: { code: 'RATE_LIMITED', message: 'Too many attempts, try again later' } },
}));
authRoutes.post('/register', validate(registerSchema), controller.register);
authRoutes.post('/login', validate(loginSchema), controller.login);
