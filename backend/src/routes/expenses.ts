import express, { Request, Response } from 'express';
import db from '../db';

const router = express.Router();

router.post('/', (req: Request, res: Response) => {
  try {
    const { amount, category, date, description } = req.body;

    if (!amount || !category || !date) {
      res.status(400).json({ error: 'Missing required fields: amount, category, date' });
      return;
    }

    const stmt = db.prepare(
      'INSERT INTO expenses (amount, category, date, description) VALUES (?, ?, ?, ?)'
    );
    const result = stmt.run(amount, category, date, description || null);

    res.status(201).json({
      id: result.lastInsertRowid,
      amount,
      category,
      date,
      description
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to add expense' });
  }
});

export default router;
