import { saveSubscriptionService } from './push.service.js';
import { successResponse } from '../../utils/response.js';
import { VAPID_PUBLIC_KEY } from '../../config/push.js';

export const getPublicKeyController = async (_req, res, next) => {
  try {
    return successResponse(res, 200, 'Clave pública obtenida', {
      publicKey: VAPID_PUBLIC_KEY,
    });
  } catch (error) {
    return next(error);
  }
};

export const subscribeController = async (req, res, next) => {
  try {
    const result = await saveSubscriptionService(req.user.id, req.body);
    return successResponse(res, 201, 'Suscripción guardada correctamente', result);
  } catch (error) {
    return next(error);
  }
};