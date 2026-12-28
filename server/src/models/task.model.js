import mongoose from 'mongoose';
import {
  STATUSES,
  PRIORITIES,
  TASK_DEFAULTS,
  TASK_LIMITS,
} from '../constants/task.constants.js';


export { STATUSES, PRIORITIES };

const taskSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: TASK_LIMITS.titleMax,
    },
    description: {
      type: String,
      trim: true,
      maxlength: TASK_LIMITS.descriptionMax,
      default: TASK_DEFAULTS.description,
    },
    status: {
      type: String,
      enum: STATUSES,
      default: TASK_DEFAULTS.status,
    },
    priority: {
      type: String,
      enum: PRIORITIES,
      default: TASK_DEFAULTS.priority,
    },
    dueDate: {
      type: Date,
      required: true,
    },
  },
  { timestamps: true }
);


taskSchema.index({ owner: 1, dueDate: 1 });
taskSchema.index({ owner: 1, status: 1, dueDate: 1 });

export const Task = mongoose.model('Task', taskSchema);