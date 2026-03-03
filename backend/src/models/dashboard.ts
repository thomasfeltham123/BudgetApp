import db from '../db';

export const getDashboardData = (yearMonth: string) => {
  const expensesStmt = db.prepare(
    `SELECT * FROM expenses WHERE strftime('%Y-%m', date) = ?`
  );
  const incomeStmt = db.prepare(
    `SELECT * FROM income WHERE strftime('%Y-%m', date) = ?`
  );
  const expenses = expensesStmt.all(yearMonth);
  const incomeData = incomeStmt.all(yearMonth);
  const totalExpenses = expenses.reduce((sum: number, e: any) => sum + e.amount, 0);
  const totalIncome = incomeData.reduce((sum: number, i: any) => sum + i.amount, 0) || 5000;
  const savings = totalIncome - totalExpenses;

  return {
    income: totalIncome,
    totalExpenses,
    savings,
    expenseCount: expenses.length,
    expenses
  };
};
