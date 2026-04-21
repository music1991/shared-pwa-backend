import { Router } from 'express';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { roleMiddleware } from '../../middlewares/role.middleware.js';
import { listUsersController } from './user.controller.js';

export const userRoutes = Router();

userRoutes.get('/', authMiddleware, roleMiddleware('admin', 'employee'), listUsersController);