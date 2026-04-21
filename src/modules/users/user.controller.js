import { listUsersService } from './user.service.js';
import { successResponse } from '../../utils/response.js';

export const listUsersController = async (_req, res, next) => {
  try {
    const users = await listUsersService();
    return successResponse(res, 200, 'Usuarios obtenidos correctamente', users);
  } catch (error) {
    return next(error);
  }
};