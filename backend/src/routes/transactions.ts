import { Router, Request, Response } from 'express';
import { pool } from '../database/config';

const router = Router();

// Get all transactions with filters
router.get('/', async (req: Request, res: Response) => {
  try {
    const { month, year, type } = req.query;

    let query = `
      SELECT t.*, c.name as category_name, c.type as category_type
      FROM transactions t
      JOIN categories c ON t.category_id = c.id
      WHERE 1=1
    `;
    const params: any[] = [];
    let paramIndex = 1;

    if (month && year) {
      query += ` AND EXTRACT(MONTH FROM t.transaction_date) = $${paramIndex}`;
      params.push(month);
      paramIndex++;
      query += ` AND EXTRACT(YEAR FROM t.transaction_date) = $${paramIndex}`;
      params.push(year);
      paramIndex++;
    }

    if (type) {
      query += ` AND c.type = $${paramIndex}`;
      params.push(type);
      paramIndex++;
    }

    query += ' ORDER BY t.transaction_date DESC, t.id DESC';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching transactions:', error);
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

// Get summary by month and year
router.get('/summary', async (req: Request, res: Response) => {
  try {
    const { month, year } = req.query;

    if (!month || !year) {
      return res.status(400).json({ error: 'Month and year are required' });
    }

    const query = `
      SELECT
        c.type,
        COALESCE(SUM(t.amount), 0) as total
      FROM categories c
      LEFT JOIN transactions t ON c.id = t.category_id
        AND EXTRACT(MONTH FROM t.transaction_date) = $1
        AND EXTRACT(YEAR FROM t.transaction_date) = $2
      WHERE c.type IN ('income', 'expense')
      GROUP BY c.type
    `;

    const result = await pool.query(query, [month, year]);

    const summary = {
      income: 0,
      expense: 0,
      balance: 0,
    };

    result.rows.forEach((row) => {
      if (row.type === 'income') {
        summary.income = parseFloat(row.total);
      } else if (row.type === 'expense') {
        summary.expense = parseFloat(row.total);
      }
    });

    summary.balance = summary.income - summary.expense;

    res.json(summary);
  } catch (error) {
    console.error('Error fetching summary:', error);
    res.status(500).json({ error: 'Failed to fetch summary' });
  }
});

// Get cashflow data by month and year
router.get('/cashflow', async (req: Request, res: Response) => {
  try {
    const { month, year } = req.query;

    if (!month || !year) {
      return res.status(400).json({ error: 'Month and year are required' });
    }

    const query = `
      SELECT
        EXTRACT(DAY FROM t.transaction_date) as day,
        c.type,
        SUM(t.amount) as total
      FROM transactions t
      JOIN categories c ON t.category_id = c.id
      WHERE EXTRACT(MONTH FROM t.transaction_date) = $1
        AND EXTRACT(YEAR FROM t.transaction_date) = $2
        AND c.type IN ('income', 'expense')
      GROUP BY day, c.type
      ORDER BY day
    `;

    const result = await pool.query(query, [month, year]);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching cashflow:', error);
    res.status(500).json({ error: 'Failed to fetch cashflow' });
  }
});

// Create new transaction
router.post('/', async (req: Request, res: Response) => {
  try {
    const { category_id, amount, transaction_date, description } = req.body;

    if (!category_id || !amount || !transaction_date) {
      return res.status(400).json({ error: 'Category, amount, and date are required' });
    }

    const result = await pool.query(
      `INSERT INTO transactions (category_id, amount, transaction_date, description)
       VALUES ($1, $2, $3, $4) RETURNING *`,
      [category_id, amount, transaction_date, description]
    );

    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating transaction:', error);
    res.status(500).json({ error: 'Failed to create transaction' });
  }
});

// Update transaction
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { category_id, amount, transaction_date, description } = req.body;

    const result = await pool.query(
      `UPDATE transactions
       SET category_id = COALESCE($1, category_id),
           amount = COALESCE($2, amount),
           transaction_date = COALESCE($3, transaction_date),
           description = COALESCE($4, description),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $5 RETURNING *`,
      [category_id, amount, transaction_date, description, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error updating transaction:', error);
    res.status(500).json({ error: 'Failed to update transaction' });
  }
});

// Delete transaction
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      'DELETE FROM transactions WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json({ message: 'Transaction deleted successfully' });
  } catch (error) {
    console.error('Error deleting transaction:', error);
    res.status(500).json({ error: 'Failed to delete transaction' });
  }
});

export default router;
