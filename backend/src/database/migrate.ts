import { pool } from './config';

const createTables = async () => {
  const client = await pool.connect();

  try {
    await client.query('BEGIN');

    // Categories table
    await client.query(`
      CREATE TABLE IF NOT EXISTS categories (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        type VARCHAR(50) NOT NULL CHECK (type IN ('income', 'expense', 'account')),
        is_active BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Transactions table
    await client.query(`
      CREATE TABLE IF NOT EXISTS transactions (
        id SERIAL PRIMARY KEY,
        category_id INTEGER REFERENCES categories(id) ON DELETE CASCADE,
        amount DECIMAL(15, 2) NOT NULL,
        transaction_date DATE NOT NULL,
        description TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Insert default categories
    const defaultCategories = [
      // Income categories
      { name: 'Capital Deposit', type: 'income' },
      { name: 'Crop Sale', type: 'income' },
      { name: 'MISC', type: 'income' },
      { name: 'FD', type: 'income' },
      { name: 'Dividends', type: 'income' },

      // Expense categories
      { name: 'Labour Wage', type: 'expense' },
      { name: 'Land & Crop', type: 'expense' },
      { name: 'Machinery maintenance', type: 'expense' },
      { name: 'Utilities', type: 'expense' },
      { name: 'Misc', type: 'expense' },

      // Account categories
      { name: 'Cash', type: 'account' },
      { name: 'UPI', type: 'account' },
    ];

    for (const category of defaultCategories) {
      await client.query(
        `INSERT INTO categories (name, type)
         VALUES ($1, $2)
         ON CONFLICT DO NOTHING`,
        [category.name, category.type]
      );
    }

    await client.query('COMMIT');
    console.log('Database tables created successfully!');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Error creating tables:', error);
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
};

createTables().catch(console.error);
