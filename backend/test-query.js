const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5437'),
  user: process.env.DB_USER || 'expenseuser',
  password: process.env.DB_PASSWORD || 'expensepass',
  database: process.env.DB_NAME || 'expense_tracker',
});

async function testQueries() {
  try {
    console.log('\n=== All Transactions ===');
    const allTransactions = await pool.query(`
      SELECT t.*, c.name as category_name, c.type as category_type,
             EXTRACT(MONTH FROM t.transaction_date) as month,
             EXTRACT(YEAR FROM t.transaction_date) as year,
             EXTRACT(DAY FROM t.transaction_date) as day
      FROM transactions t
      JOIN categories c ON t.category_id = c.id
      ORDER BY t.transaction_date DESC
    `);
    console.log(allTransactions.rows);

    console.log('\n=== Cashflow Data (December 2025) ===');
    const cashflowData = await pool.query(`
      SELECT
        EXTRACT(DAY FROM t.transaction_date) as day,
        c.type,
        SUM(t.amount) as total
      FROM transactions t
      JOIN categories c ON t.category_id = c.id
      WHERE EXTRACT(MONTH FROM t.transaction_date) = 12
        AND EXTRACT(YEAR FROM t.transaction_date) = 2025
        AND c.type IN ('income', 'expense')
      GROUP BY day, c.type
      ORDER BY day
    `);
    console.log(cashflowData.rows);

    console.log('\n=== Summary (December 2025) ===');
    const summary = await pool.query(`
      SELECT
        c.type,
        COALESCE(SUM(t.amount), 0) as total
      FROM categories c
      LEFT JOIN transactions t ON c.id = t.category_id
        AND EXTRACT(MONTH FROM t.transaction_date) = 12
        AND EXTRACT(YEAR FROM t.transaction_date) = 2025
      WHERE c.type IN ('income', 'expense')
      GROUP BY c.type
    `);
    console.log(summary.rows);

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await pool.end();
  }
}

testQueries();
