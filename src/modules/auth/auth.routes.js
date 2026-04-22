import { Router } from 'express';
import {
  loginController,
  meController,
} from './auth.controller.js';
import { authMiddleware } from '../../middlewares/auth.middleware.js';

export const authRoutes = Router();

authRoutes.post('/login', loginController);
authRoutes.get('/me', authMiddleware, meController);