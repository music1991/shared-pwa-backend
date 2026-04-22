import { webpush } from '../../config/push.js';
import { AppError } from '../../utils/AppError.js';
import {
  getSubscriptionsByUserIdRepository,
  getAllSubscriptionsRepository,
} from './notification.repository.js';

export const sendNotificationService = async (payload, createdBy) => {
  const {
    title,
    body,
    targetUserId,
    targetUserIds,
    sendToAll = false,
  } = payload;

  if (!title || !body) {
    throw new AppError('Title y body son obligatorios', 400);
  }

  // 🚨 Validación de destino
  const optionsUsed = [
    sendToAll,
    !!targetUserId,
    Array.isArray(targetUserIds) && targetUserIds.length > 0,
  ].filter(Boolean);

  if (optionsUsed.length !== 1) {
    throw new AppError(
      'Debés usar SOLO UNA opción: sendToAll, targetUserId o targetUserIds',
      400
    );
  }

  let subscriptions = [];

  // 🔹 Caso 1: todos
  if (sendToAll) {
    subscriptions = await getAllSubscriptionsRepository();
  }

  // 🔹 Caso 2: un usuario
  else if (targetUserId) {
    subscriptions = await getSubscriptionsByUserIdRepository(targetUserId);
  }

  // 🔹 Caso 3: varios usuarios
  else if (Array.isArray(targetUserIds)) {
    for (const userId of targetUserIds) {
      const subs = await getSubscriptionsByUserIdRepository(userId);
      subscriptions.push(...subs);
    }
  }

  if (!subscriptions.length) {
    throw new AppError(
      'No hay suscripciones push disponibles para el destino',
      404
    );
  }

  const pushPayload = JSON.stringify({
    title,
    body,
  });

  let successCount = 0;
  let failCount = 0;

  for (const subscription of subscriptions) {
    try {
      await webpush.sendNotification(
        {
          endpoint: subscription.endpoint,
          keys: {
            p256dh: subscription.p256dh,
            auth: subscription.auth,
          },
        },
        pushPayload
      );

      successCount++;
    } catch (error) {
      failCount++;
 
  console.error('❌ Push send error');
  console.error('statusCode:', error?.statusCode);
  console.error('body:', error?.body);
  console.error('message:', error?.message);
  console.error('headers:', error?.headers);
    }
  }

  return {
    successCount,
    failCount,
    total: subscriptions.length,
    mode: 'real-push',
  };
};