import {
  loginService,
  meService,
} from './auth.service.js';
import { successResponse } from '../../utils/response.js';

export const loginController = async (req, res, next) => {
  try {
    const result = await loginService(req.body);
    return successResponse(res, 200, 'Login exitoso', result);
  } catch (error) {
    return next(error);
  }
};

export const meController = async (req, res, next) => {
  try {
    const result = await meService(req.user.id);
    return successResponse(res, 200, 'Usuario autenticado', result);
  } catch (error) {
    return next(error);
  }
};