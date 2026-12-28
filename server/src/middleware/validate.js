import { AppError } from '../utils/AppError.js';

// Parsed values go to req.valid (req.query is read-only in Express 5).
export const validate = (schema, source = 'body') => (req, res, next) => {
  const result = schema.safeParse(req[source] ?? {});
  if (!result.success) {
    const details = result.error.issues.map((i) => ({ field: i.path.join('.') || source, message: i.message }));
    throw new AppError(400, 'VALIDATION_ERROR', 'Invalid request data', details);
  }
  req.valid = { ...req.valid, [source]: result.data };
  next();
};
