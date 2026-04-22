import {
  sendNotificationService,
  getMyNotificationsService,
  markMyNotificationAsReadService,
} from './notification.service.js';
import { successResponse } from '../../utils/response.js';

export const sendNotificationController = async (req, res, next) => {
  try {
    const result = await sendNotificationService(req.body, req.user.id);

    return successResponse(
      res,
      200,
      'Notificación procesada correctamente',
      result
    );
  } catch (error) {
    return next(error);
  }
};

export const getMyNotificationsController = async (req, res, next) => {
  try {
    const result = await getMyNotificationsService(req.user.id);

    return successResponse(
      res,
      200,
      'Notificaciones obtenidas correctamente',
      result
    );
  } catch (error) {
    return next(error);
  }
};

export const markMyNotificationAsReadController = async (req, res, next) => {
  try {
    const result = await markMyNotificationAsReadService(
      req.params.notificationId,
      req.user.id
    );

    return successResponse(
      res,
      200,
      'Notificación marcada como leída',
      result
    );
  } catch (error) {
    return next(error);
  }
};