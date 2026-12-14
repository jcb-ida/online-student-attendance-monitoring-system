import pg from 'pg';
const { Pool } = pg;
if (!process.env.DATABASE_URL) console.warn('DATABASE_URL is not set.');
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
  max: 5,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000
});
