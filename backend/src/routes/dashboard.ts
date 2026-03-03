import express, { Request, Response } from 'express';
import { getDashboardData } from '../models/dashboard';
import db from '../db';

const router = express.Router();

router.get('/current', (req: Request, res: Response) => {
  try {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const yearMonth = `${year}-${month}`;

    const data = getDashboardData(yearMonth);
    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to load dashboard data' });
  }
});

export default router;
