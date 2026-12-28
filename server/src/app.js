import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { env } from './config/env.js';
import { authRoutes } from './routes/auth.routes.js';
import { taskRoutes } from './routes/task.routes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

export const app = express();
app.use(helmet(), cors({ origin: env.CLIENT_ORIGIN }), express.json({ limit: '10kb' }));
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use(notFound, errorHandler);
