import { Router } from 'express';
import * as c from '../controllers/task.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import * as s from '../validators/task.schema.js';

export const taskRoutes = Router();
const id = validate(s.idSchema, 'params');

taskRoutes.use(requireAuth);
taskRoutes.get('/', validate(s.listTasksSchema, 'query'), c.list);
taskRoutes.post('/', validate(s.createTaskSchema), c.create);
taskRoutes.get('/stats', c.stats); // must precede /:id
taskRoutes.get('/:id', id, c.get);
taskRoutes.patch('/:id', id, validate(s.updateTaskSchema), c.update);
taskRoutes.delete('/:id', id, c.remove);
