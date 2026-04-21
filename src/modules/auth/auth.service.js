import bcrypt from 'bcrypt';
import { findUserByEmail, findUserById } from './auth.repository.js';
import { generateToken } from '../../utils/jwt.js';
import { AppError } from '../../utils/AppError.js';

export const loginService = async ({ email, password }) => {
  if (!email || !password) {
    throw new AppError('Email y password son obligatorios', 400);
  }

  const normalizedEmail = email.trim().toLowerCase();
  const user = await findUserByEmail(normalizedEmail);

  if (!user) {
    throw new AppError('Credenciales inválidas', 401);
  }

  const passwordMatches = await bcrypt.compare(password, user.password);

  if (!passwordMatches) {
    throw new AppError('Credenciales inválidas', 401);
  }

  const token = generateToken(user);

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

export const meService = async (userId) => {
  const user = await findUserById(userId);

  if (!user) {
    throw new AppError('Usuario no encontrado', 404);
  }

  return user;
};