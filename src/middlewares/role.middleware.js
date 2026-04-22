import { AppError } from '../utils/AppError.js';

export const roleMiddleware = (...allowedRoles) => {
  return (req, _res, next) => {
    if (!req.user) {
      return next(new AppError('Usuario no autenticado', 401));
    }

    if (!allowedRoles.includes(req.user.role)) {
      return next(new AppError('No tenés permisos para acceder a este recurso', 403));
    }

    next();
  };
};