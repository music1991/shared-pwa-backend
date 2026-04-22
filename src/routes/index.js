import { Router } from 'express';

import { authRoutes } from '../modules/auth/auth.routes.js';
import { userRoutes } from '../modules/users/user.routes.js';
import { pushRoutes } from '../modules/push/push.routes.js';
import { notificationRoutes } from '../modules/notifications/notification.routes.js';

export const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/push', pushRoutes);
router.use('/notifications', notificationRoutes);