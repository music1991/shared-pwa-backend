import { Router } from 'express';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { roleMiddleware } from '../../middlewares/role.middleware.js';
import { sendNotificationController } from './notification.controller.js';

export const notificationRoutes = Router();

notificationRoutes.post(
  '/send',
  authMiddleware,
  roleMiddleware('admin'),
  sendNotificationController
);