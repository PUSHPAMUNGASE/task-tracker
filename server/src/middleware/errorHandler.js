import { AppError } from '../utils/AppError.js';

export const notFound = (req) => {
  throw new AppError(404, 'NOT_FOUND', `No route for ${req.method} ${req.path}`);
};

export function errorHandler(err, req, res, next) {
  if (err.type === 'entity.parse.failed') err = new AppError(400, 'INVALID_JSON', 'Request body is not valid JSON');
  if (err.type === 'entity.too.large') err = new AppError(413, 'TOO_LARGE', 'Request body is too large');
  if (err.code === 11000) err = new AppError(409, 'EMAIL_TAKEN', 'Email is already registered');

  const known = err instanceof AppError;
  if (!known) console.error(err);
  res.status(known ? err.status : 500).json({
    error: {
      code: known ? err.code : 'INTERNAL_ERROR',
      message: known ? err.message : 'Something went wrong',
      details: err.details,
    },
  });
}
