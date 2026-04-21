import { Router } from 'express';
import { authMiddleware } from '../../middlewares/auth.middleware.js';
import { subscribeController, getPublicKeyController } from './push.controller.js';

export const pushRoutes = Router();

pushRoutes.get('/public-key', getPublicKeyController);
pushRoutes.post('/subscribe', authMiddleware, subscribeController);