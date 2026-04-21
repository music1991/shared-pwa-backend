import { db } from '../../config/db.js';
import { mockUsers } from '../../mocks/data.js';

export const findUserByEmail = async (email) => {
  const user = mockUsers.find((item) => item.email === email);
  return user || null;
};

export const findUserById = async (id) => {
  const user = mockUsers.find((item) => item.id === id);

  if (!user) {
    return null;
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    created_at: user.created_at,
  };
};
/*
export const findUserByEmail = async (email) => {
  const query = `
    SELECT id, name, email, password, role
    FROM users
    WHERE email = $1
    LIMIT 1
  `;

  const result = await db.query(query, [email]);
  return result.rows[0] || null;
};

export const findUserById = async (id) => {
  const query = `
    SELECT id, name, email, role, created_at
    FROM users
    WHERE id = $1
    LIMIT 1
  `;

  const result = await db.query(query, [id]);
  return result.rows[0] || null;
};
*/

