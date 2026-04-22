import { webpush } from '../../config/push.js';
import { AppError } from '../../utils/AppError.js';
import {
  getSubscriptionsByUserIdRepository,
  getAllSubscriptionsRepository,
  createNotificationLogRepository,
  createNotificationRecipientsRepository,
  getNotificationsByUserIdRepository,
  markNotificationAsReadRepository,
  getRecipientUserIdsBySubscriptionsRepository,
  markNotificationAsSentRepository,
  markNotificationAsFailedRepository,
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

  if (sendToAll) {
    subscriptions = await getAllSubscriptionsRepository();
  } else if (targetUserId) {
    subscriptions = await getSubscriptionsByUserIdRepository(targetUserId);
  } else if (Array.isArray(targetUserIds)) {
    for (const userId of targetUserIds) {
      const subs = await getSubscriptionsByUserIdRepository(userId);
      subscriptions.push(...subs);
    }
  }

  if (!subscriptions.length) {
    throw new AppError('No hay suscripciones push disponibles para el destino', 404);
  }

  const notificationLog = await createNotificationLogRepository({
    title,
    body,
    targetUserId: sendToAll ? null : targetUserId ?? null,
    createdBy,
    sendToAll,
  });

  const recipientUserIds =
    sendToAll || Array.isArray(targetUserIds)
      ? await getRecipientUserIdsBySubscriptionsRepository(subscriptions)
      : [targetUserId];

  await createNotificationRecipientsRepository({
    notificationId: notificationLog.id,
    userIds: recipientUserIds.filter(Boolean),
  });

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

      successCount += 1;
    } catch (error) {
      failCount += 1;

      console.error('❌ Push send error');
      console.error('statusCode:', error?.statusCode);
      console.error('body:', error?.body);
      console.error('message:', error?.message);
    }
  }

  if (successCount > 0) {
    await markNotificationAsSentRepository(notificationLog.id, {
      successCount,
      failCount,
    });
  } else {
    await markNotificationAsFailedRepository(notificationLog.id, {
      successCount,
      failCount,
    });
  }

  return {
    notificationId: notificationLog.id,
    successCount,
    failCount,
    total: subscriptions.length,
    mode: 'real-push',
  };
};

export const getMyNotificationsService = async (userId) => {
  return getNotificationsByUserIdRepository(userId);
};

export const markMyNotificationAsReadService = async (notificationId, userId) => {
  const result = await markNotificationAsReadRepository(notificationId, userId);

  if (!result) {
    throw new AppError('Notificación no encontrada', 404);
  }

  return result;
};