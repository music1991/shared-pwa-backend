import { db } from '../../config/db.js';
import { mockUsers } from '../../mocks/data.js';

export const listUsersRepository = async () => {
  return mockUsers.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    created_at: user.created_at,
  }));
};

/*
export const listUsersRepository = async () => {
  const query = `
    SELECT id, name, email, role, created_at
    FROM users
    ORDER BY created_at ASC
  `;

  const result = await db.query(query);
  return result.rows;
};

*/