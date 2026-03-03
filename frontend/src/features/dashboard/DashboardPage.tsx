import React, { useEffect, useState } from 'react';
import { Expense } from '../../types/Expense';
import { getDashboardCurrent } from './DashboardService';

interface MonthData {
  income: number;
  totalExpenses: number;
  savings: number;
  expenseCount: number;
  expenses: Expense[];
}

const Dashboard: React.FC = () => {
  const [data, setData] = useState<MonthData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDashboardCurrent()
      .then((d: MonthData) => {
        console.log('Dashboard data loaded:', d);
        setData(d);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load dashboard data:', err);
        setLoading(false);
      });
  }, []);

  const monthName = new Date().toLocaleString('default', { month: 'long' });

  if (loading) {
    return <div>Loading {monthName} data…</div>;
  }

  return (
    <div style={{ padding: 24 }}>
      <h2>{monthName} Dashboard</h2>

      {data ? (
        <div>
          <p>Income: ${data.income.toFixed(2)}</p>
          <p>Total Expenses: ${data.totalExpenses.toFixed(2)}</p>
          <p>Savings: ${data.savings.toFixed(2)}</p>
          <p>Expense Count: {data.expenseCount}</p>
          {/* render expense details here */}
        </div>
      ) : (
        <p>No data available for {monthName}.</p>
      )}
    </div>
  );
};

export default Dashboard;
