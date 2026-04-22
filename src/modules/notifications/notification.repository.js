import {
  mockPushSubscriptions,
  mockNotifications,
} from '../../mocks/data.js';

export const getSubscriptionsByUserIdRepository = async (userId) => {
  return mockPushSubscriptions.filter((item) => item.user_id === userId);
};

export const getAllSubscriptionsRepository = async () => {
  return [...mockPushSubscriptions];
};

export const createNotificationLogRepository = async ({
  title,
  body,
  targetUserId,
  createdBy,
  sendToAll,
}) => {
  const notification = {
    id: `notification-${mockNotifications.length + 1}`,
    title,
    body,
    target_user_id: targetUserId,
    created_by: createdBy,
    send_to_all: sendToAll,
    status: 'pending',
    success_count: 0,
    fail_count: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
    recipients: [],
  };

  mockNotifications.push(notification);

  return notification;
};

export const createNotificationRecipientsRepository = async ({
  notificationId,
  userIds,
}) => {
  const notification = mockNotifications.find((item) => item.id === notificationId);

  if (!notification) {
    return null;
  }

  const createdAt = new Date().toISOString();

  notification.recipients = userIds.map((userId) => ({
    id: `${notificationId}-recipient-${userId}`,
    user_id: userId,
    read: false,
    created_at: createdAt,
  }));

  notification.updated_at = createdAt;

  return notification.recipients;
};

export const getNotificationsByUserIdRepository = async (userId) => {
  return mockNotifications
    .filter(
      (notification) =>
        Array.isArray(notification.recipients) &&
        notification.recipients.some((recipient) => recipient.user_id === userId)
    )
    .map((notification) => {
      const recipient = notification.recipients.find(
        (item) => item.user_id === userId
      );

      return {
        id: notification.id,
        title: notification.title,
        body: notification.body,
        read: recipient?.read ?? false,
        created_at: recipient?.created_at ?? notification.created_at,
        status: notification.status,
      };
    })
    .sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
};

export const markNotificationAsReadRepository = async (notificationId, userId) => {
  const notification = mockNotifications.find((item) => item.id === notificationId);

  if (!notification || !Array.isArray(notification.recipients)) {
    return null;
  }

  const recipient = notification.recipients.find((item) => item.user_id === userId);

  if (!recipient) {
    return null;
  }

  recipient.read = true;
  notification.updated_at = new Date().toISOString();

  return recipient;
};

export const markNotificationAsSentRepository = async (
  notificationId,
  { successCount, failCount }
) => {
  const notification = mockNotifications.find((item) => item.id === notificationId);

  if (!notification) {
    return null;
  }

  notification.status = 'sent';
  notification.success_count = successCount;
  notification.fail_count = failCount;
  notification.updated_at = new Date().toISOString();

  return notification;
};

export const markNotificationAsFailedRepository = async (
  notificationId,
  { successCount, failCount }
) => {
  const notification = mockNotifications.find((item) => item.id === notificationId);

  if (!notification) {
    return null;
  }

  notification.status = 'failed';
  notification.success_count = successCount;
  notification.fail_count = failCount;
  notification.updated_at = new Date().toISOString();

  return notification;
};

export const getRecipientUserIdsBySubscriptionsRepository = async (subscriptions) => {
  return [...new Set(subscriptions.map((item) => item.user_id))];
};
/*
export const getSubscriptionsByUserIdRepository = async (userId) => {
  const query = `
    SELECT id, user_id, endpoint, p256dh, auth
    FROM push_subscriptions
    WHERE user_id = $1
  `;

  const result = await db.query(query, [userId]);
  return result.rows;
};

export const getAllSubscriptionsRepository = async () => {
  const query = `
    SELECT id, user_id, endpoint, p256dh, auth
    FROM push_subscriptions
  `;

  const result = await db.query(query);
  return result.rows;
};

export const createNotificationLogRepository = async ({
  title,
  body,
  targetUserId,
  createdBy,
  sendToAll,
}) => {
  const query = `
    INSERT INTO notifications (title, body, target_user_id, created_by, send_to_all, status)
    VALUES ($1, $2, $3, $4, $5, 'pending')
    RETURNING id, title, body, target_user_id, created_by, send_to_all, status, created_at
  `;

  const values = [title, body, targetUserId, createdBy, sendToAll];
  const result = await db.query(query, values);

  return result.rows[0];
};

export const markNotificationAsSentRepository = async (
  notificationId,
  { successCount, failCount }
) => {
  const query = `
    UPDATE notifications
    SET status = 'sent',
        success_count = $2,
        fail_count = $3,
        updated_at = NOW()
    WHERE id = $1
  `;

  await db.query(query, [notificationId, successCount, failCount]);
};

export const markNotificationAsFailedRepository = async (
  notificationId,
  { successCount, failCount }
) => {
  const query = `
    UPDATE notifications
    SET status = 'failed',
        success_count = $2,
        fail_count = $3,
        updated_at = NOW()
    WHERE id = $1
  `;

  await db.query(query, [notificationId, successCount, failCount]);
};
*/