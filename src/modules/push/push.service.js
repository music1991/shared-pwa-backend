import { AppError } from '../../utils/AppError.js';
import { upsertPushSubscriptionRepository } from './push.repository.js';

export const saveSubscriptionService = async (userId, subscription) => {
  if (!subscription) {
    throw new AppError('La suscripción es obligatoria', 400);
  }

  const { endpoint, keys } = subscription;

  if (!endpoint || !keys?.p256dh || !keys?.auth) {
    throw new AppError('Suscripción push inválida', 400);
  }

  return await upsertPushSubscriptionRepository({
    userId,
    endpoint,
    p256dh: keys.p256dh,
    auth: keys.auth,
  });
};