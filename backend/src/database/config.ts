import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

export const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5437'),
  user: process.env.DB_USER || 'expenseuser',
  password: process.env.DB_PASSWORD || 'expensepass',
  database: process.env.DB_NAME || 'expense_tracker',
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});
