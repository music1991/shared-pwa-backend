import 'dotenv/config';
import bcrypt from 'bcrypt';
import { db } from '../config/db.js';

const users = [
  {
    name: 'Admin',
    email: 'admin@test.com',
    role: 'admin',
  },
  {
    name: 'Employee',
    email: 'employee@test.com',
    role: 'employee',
  },
  {
    name: 'User One',
    email: 'user1@test.com',
    role: 'user',
  },
  {
    name: 'User Two',
    email: 'user2@test.com',
    role: 'user',
  },
];

const seed = async () => {
  try {
    const hashedPassword = await bcrypt.hash('hola123', 10);

    for (const user of users) {
      await db.query(
        `
        INSERT INTO users (name, email, password, role)
        VALUES ($1, $2, $3, $4)
        ON CONFLICT (email)
        DO NOTHING
        `,
        [user.name, user.email, hashedPassword, user.role]
      );
    }

    console.log('✅ Seed ejecutado correctamente');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error ejecutando seed:', error);
    process.exit(1);
  }
};

seed();