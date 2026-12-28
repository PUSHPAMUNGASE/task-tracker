import * as authService from '../services/auth.service.js';

export async function register(req, res) {
  const session = await authService.register(req.valid.body);
  res.status(201).json(session);
}

export async function login(req, res) {
  const session = await authService.login(req.valid.body);
  res.json(session);
}