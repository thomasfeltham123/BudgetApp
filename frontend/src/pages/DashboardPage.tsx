import React, { useEffect, useState } from 'react';
import { Expense } from '../types/Expense';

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

  // fetch current‑month data when the component mounts
  useEffect(() => {
    fetch('http://localhost:4000/api/dashboard/current')
      .then(res => res.json())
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
          <p>Income: {data.income}</p>
          <p>Expenses: {data.expenses.length}</p>
          {/* render other pieces of the month’s data here */}
        </div>
      ) : (
        <p>No data available for {monthName}.</p>
      )}
    </div>
  );
};

export default Dashboard;