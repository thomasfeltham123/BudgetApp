import express from 'express';
import db from './db';

const app = express();
app.use(express.json());
// app.use((req, res, next) => {
//   res.header('Access-Control-Allow-Origin', '*');
//   res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept');
//   res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
//   if (req.method === 'OPTIONS') {
//     res.sendStatus(200);
//   } else {
//     next();
//   }
// });

// return all expenses for the current month (ISO date strings stored in DB)
app.get('/api/dashboard/current', (req, res) => {
  try {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const yearMonth = `${year}-${month}`; // e.g. "2026-03"

    const stmt = db.prepare(
      `SELECT * FROM expenses WHERE strftime('%Y-%m', date) = ?`
    );
    const expenses = stmt.all(yearMonth);
    const totalExpenses = expenses.reduce((sum: number, e: any) => sum + e.amount, 0);

    // For simplicity, we return just total income and expenses count here
    // You can expand this to include more detailed data as needed
    //const income = db.prepare(`SELECT SUM(amount) FROM income WHERE strftime('%Y-%m', date) = ?`).get(yearMonth)['SUM(amount)'] || 0;
    const income = 5000; // replace with actual income fetching logic if you have an income table
    const savings = income - totalExpenses;

    res.json({
      income,
      totalExpenses,
      savings,
      expenseCount: expenses.length,
      expenses
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to load expenses' });
  }
});


const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
