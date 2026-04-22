import { sendNotificationService } from './notification.service.js';
import { successResponse } from '../../utils/response.js';

export const sendNotificationController = async (req, res, next) => {
  try {
    const result = await sendNotificationService(req.body, req.user.id);
    return successResponse(res, 200, 'Notificación procesada correctamente', result);
  } catch (error) {
    return next(error);
  }
};