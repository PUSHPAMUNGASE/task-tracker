import * as taskService from '../services/task.service.js';

export async function list(req, res) {
  const result = await taskService.list(req.userId, req.valid.query);
  res.json(result);
}

export async function stats(req, res) {
  const result = await taskService.stats(req.userId);
  res.json(result);
}

export async function get(req, res) {
  const { id } = req.valid.params;
  const task = await taskService.get(req.userId, id);
  res.json(task);
}

export async function create(req, res) {
  const task = await taskService.create(req.userId, req.valid.body);
  res.status(201).json(task); // 201 = created
}

export async function update(req, res) {
  const { id } = req.valid.params;
  const task = await taskService.update(req.userId, id, req.valid.body);
  res.json(task);
}

export async function remove(req, res) {
  const { id } = req.valid.params;
  await taskService.remove(req.userId, id);
  res.status(204).end(); // 204 = success, nothing to return
}