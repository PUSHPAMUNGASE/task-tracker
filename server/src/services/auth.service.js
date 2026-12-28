import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { User } from '../models/user.model.js';
import { AppError } from '../utils/AppError.js';

const SALT_ROUNDS = 12;
const DUMMY_HASH = bcrypt.hashSync('dummy-password', SALT_ROUNDS);

function createSession(user) {
  const token = jwt.sign({}, env.JWT_SECRET, {
    subject: user.id,
    expiresIn: env.JWT_EXPIRES_IN,
  });

  return {
    token,
    user: { id: user.id, name: user.name, email: user.email },
  };
}

export async function register({ name, email, password }) {
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.create({ name, email, passwordHash });

  return createSession(user);
}

export async function login({ email, password }) {
  const user = await User.findOne({ email }).select('+passwordHash');

  // Always compare, so response time doesn't reveal which emails exist.
  const hashToCheck = user?.passwordHash ?? DUMMY_HASH;
  const isPasswordCorrect = await bcrypt.compare(password, hashToCheck);

  if (!user || !isPasswordCorrect) {
    throw new AppError(401, 'INVALID_CREDENTIALS', 'Wrong email or password');
  }

  return createSession(user);
}