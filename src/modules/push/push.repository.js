import { db } from '../../config/db.js';
import { mockPushSubscriptions } from '../../mocks/data.js';

export const upsertPushSubscriptionRepository = async ({
  userId,
  endpoint,
  p256dh,
  auth,
}) => {
  const existingIndex = mockPushSubscriptions.findIndex(
    (item) => item.endpoint === endpoint
  );

  if (existingIndex !== -1) {
    mockPushSubscriptions[existingIndex] = {
      ...mockPushSubscriptions[existingIndex],
      user_id: userId,
      p256dh,
      auth,
      updated_at: new Date().toISOString(),
    };

    return mockPushSubscriptions[existingIndex];
  }

  const newSubscription = {
    id: `sub-${mockPushSubscriptions.length + 1}`,
    user_id: userId,
    endpoint,
    p256dh,
    auth,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  mockPushSubscriptions.push(newSubscription);

  return newSubscription;
};
/*
export const upsertPushSubscriptionRepository = async ({
  userId,
  endpoint,
  p256dh,
  auth,
}) => {
  const query = `
    INSERT INTO push_subscriptions (user_id, endpoint, p256dh, auth)
    VALUES ($1, $2, $3, $4)
    ON CONFLICT (endpoint)
    DO UPDATE SET
      user_id = EXCLUDED.user_id,
      p256dh = EXCLUDED.p256dh,
      auth = EXCLUDED.auth,
      updated_at = NOW()
    RETURNING id, user_id, endpoint, created_at, updated_at
  `;

  const values = [userId, endpoint, p256dh, auth];
  const result = await db.query(query, values);

  return result.rows[0];
};
*/