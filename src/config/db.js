import pg from 'pg';

const { Pool } = pg;

// Connection string de Neon/PostgreSQL desde variables de entorno
const connectionString = process.env.DATABASE_URL;

export const db = new Pool({
  connectionString,
  ssl: {
    rejectUnauthorized: false,
  },
});

db.on('error', (error) => {
  console.error('❌ PostgreSQL pool error:', error);
});