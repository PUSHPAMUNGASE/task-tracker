import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from '../utils/AppError.js';

export function requireAuth(req, res, next) {
  const [scheme, token] = req.headers.authorization?.split(' ') ?? [];
  try {
    if (scheme !== 'Bearer') throw new Error();
    req.userId = jwt.verify(token, env.JWT_SECRET, { algorithms: ['HS256'] }).sub;
  } catch {
    throw new AppError(401, 'UNAUTHORIZED', 'Please log in again');
  }
  next();
}