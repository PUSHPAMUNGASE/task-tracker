import mongoose from 'mongoose';
import { Task, STATUSES } from '../models/task.model.js';
import { AppError } from '../utils/AppError.js';

// ---------- Helpers ----------
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Someone else's task looks the same as a missing one.
function ensureFound(task) {
  if (!task) {
    throw new AppError(404, 'TASK_NOT_FOUND', 'Task not found');
  }
  return task;
}

function buildFilter(owner, { search, status, priority }) {
  const filter = { owner };

  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  if (search) filter.title = { $regex: escapeRegex(search), $options: 'i' };

  return filter;
}

// ---------- Service functions ----------
export async function list(owner, query) {
  const { order, page, limit } = query;

  const filter = buildFilter(owner, query);
  const direction = order === 'asc' ? 1 : -1;
  const skip = (page - 1) * limit;

  const [items, total] = await Promise.all([
    Task.find(filter)
      .sort({ dueDate: direction, _id: direction })
      .skip(skip)
      .limit(limit)
      .lean(),
    Task.countDocuments(filter),
  ]);

  const totalPages = Math.ceil(total / limit);

  return { items, page, limit, total, totalPages };
}

export async function create(owner, data) {
  return Task.create({ ...data, owner });
}

export async function get(owner, _id) {
  const task = await Task.findOne({ _id, owner });
  return ensureFound(task);
}

export async function update(owner, _id, data) {
  const task = await Task.findOneAndUpdate({ _id, owner }, data, {
    new: true,
    runValidators: true,
  });
  return ensureFound(task);
}

export async function remove(owner, _id) {
  const task = await Task.findOneAndDelete({ _id, owner });
  return ensureFound(task);
}

export async function stats(owner) {
  // aggregate() does not auto-cast, so convert the id ourselves
  const ownerId = new mongoose.Types.ObjectId(owner);

  const rows = await Task.aggregate([
    { $match: { owner: ownerId } },
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);

  // Start every status at 0, then fill in the real counts
  const byStatus = Object.fromEntries(STATUSES.map((status) => [status, 0]));
  rows.forEach((row) => {
    byStatus[row._id] = row.count;
  });

  const total = rows.reduce((sum, row) => sum + row.count, 0);

  return { byStatus, total };
}