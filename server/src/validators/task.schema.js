import { z } from 'zod';
import { STATUSES, PRIORITIES } from '../models/task.model.js';
import { TASK_DEFAULTS, TASK_LIMITS } from '../constants/task.constants.js';

// ---------- Single fields ----------
const title = z.string().trim().min(1).max(TASK_LIMITS.titleMax);
const description = z.string().trim().max(TASK_LIMITS.descriptionMax);
const status = z.enum(STATUSES);
const priority = z.enum(PRIORITIES);
const dueDate = z
  .string()
  .date('Use YYYY-MM-DD')
  .transform((value) => new Date(value));

// ---------- Create ----------
export const createTaskSchema = z
  .object({
    title,
    description: description.default(TASK_DEFAULTS.description),
    status: status.default(TASK_DEFAULTS.status),
    priority: priority.default(TASK_DEFAULTS.priority),
    dueDate,
  })
  .strict();

// ---------- Update ----------
const hasAtLeastOneField = (body) => Object.keys(body).length > 0;

export const updateTaskSchema = z
  .object({ title, description, status, priority, dueDate })
  .partial()
  .strict()
  .refine(hasAtLeastOneField, 'Provide at least one field');

// ---------- List (query string) ----------
export const listTasksSchema = z
  .object({
    search: z.string().trim().max(TASK_LIMITS.titleMax).optional(),
    status: status.optional(),
    priority: priority.optional(),
    order: z.enum(['asc', 'desc']).default('asc'),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(50).default(10),
  })
  .strict();

// ---------- URL id ----------
const MONGO_ID_PATTERN = /^[a-f\d]{24}$/i;

export const idSchema = z.object({
  id: z.string().regex(MONGO_ID_PATTERN, 'Invalid task id'),
});