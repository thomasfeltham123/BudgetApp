import db from '../db';

export const getDashboardData = (yearMonth: string) => {
  const stmt = db.prepare(
    `SELECT * FROM expenses WHERE strftime('%Y-%m', date) = ?`
  );
  const expenses = stmt.all(yearMonth);
  const totalExpenses = expenses.reduce((sum: number, e: any) => sum + e.amount, 0);

  // TODO: Fetch actual income from income table when available
  const income = 5000;
  const savings = income - totalExpenses;

  return {
    income,
    totalExpenses,
    savings,
    expenseCount: expenses.length,
    expenses
  };
};
