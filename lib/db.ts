import { Pool } from '@neondatabase/serverless';

export const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS app_status (
      id SERIAL PRIMARY KEY,
      service_name TEXT NOT NULL,
      status TEXT NOT NULL,
      initialized_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);
}