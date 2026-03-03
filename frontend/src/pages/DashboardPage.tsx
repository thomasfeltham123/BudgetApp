import React, { useEffect, useState } from 'react';
import { Expense } from '../types/Expense';
import { Income } from '../types/Income';
import { addExpense, addIncome } from '../services/ExpenseService';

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
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [showIncomeForm, setShowIncomeForm] = useState(false);

  // Expense form state
  const [expenseForm, setExpenseForm] = useState({
    amount: '',
    category: 'food',
    date: new Date().toISOString().split('T')[0],
    description: ''
  });

  // Income form state
  const [incomeForm, setIncomeForm] = useState({
    amount: '',
    category: 'salary',
    date: new Date().toISOString().split('T')[0],
    description: ''
  });

  // fetch current month data when the component mounts
  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = () => {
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
  };

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const expense = {
        amount: parseFloat(expenseForm.amount),
        category: expenseForm.category,
        date: expenseForm.date,
        description: expenseForm.description || undefined
      };
      await addExpense(expense);
      setExpenseForm({
        amount: '',
        category: 'food',
        date: new Date().toISOString().split('T')[0],
        description: ''
      });
      setShowExpenseForm(false);
      fetchDashboardData();
    } catch (error) {
      console.error('Failed to add expense:', error);
    }
  };

  const handleAddIncome = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const income = {
        amount: parseFloat(incomeForm.amount),
        category: incomeForm.category,
        date: incomeForm.date,
        description: incomeForm.description || undefined
      };
      await addIncome(income);
      setIncomeForm({
        amount: '',
        category: 'salary',
        date: new Date().toISOString().split('T')[0],
        description: ''
      });
      setShowIncomeForm(false);
      fetchDashboardData();
    } catch (error) {
      console.error('Failed to add income:', error);
    }
  };

  const monthName = new Date().toLocaleString('default', { month: 'long' });

  if (loading) {
    return <div>Loading {monthName} data...</div>;
  }

  return (
    <div style={{ padding: 24 }}>
      <h2>{monthName} Dashboard</h2>

      {data ? (
        <div>
          <div style={{ marginBottom: 24 }}>
            <h3>Summary</h3>
            <p><strong>Income:</strong> ${data.income.toFixed(2)}</p>
            <p><strong>Total Expenses:</strong> ${data.totalExpenses.toFixed(2)}</p>
            <p><strong>Savings:</strong> ${data.savings.toFixed(2)}</p>
            <p><strong>Expense Count:</strong> {data.expenseCount}</p>
          </div>

          {/* Add Expense Button */}
          <div style={{ marginBottom: 20 }}>
            <button 
              onClick={() => setShowExpenseForm(!showExpenseForm)}
              style={{
                padding: '10px 16px',
                marginRight: 10,
                backgroundColor: '#dc3545',
                color: 'white',
                border: 'none',
                borderRadius: 4,
                cursor: 'pointer'
              }}
            >
              {showExpenseForm ? 'Cancel' : '+ Add Expense'}
            </button>
            <button 
              onClick={() => setShowIncomeForm(!showIncomeForm)}
              style={{
                padding: '10px 16px',
                backgroundColor: '#28a745',
                color: 'white',
                border: 'none',
                borderRadius: 4,
                cursor: 'pointer'
              }}
            >
              {showIncomeForm ? 'Cancel' : '+ Add Income'}
            </button>
          </div>

          {/* Expense Form */}
          {showExpenseForm && (
            <form onSubmit={handleAddExpense} style={{ 
              marginBottom: 20, 
              padding: 16, 
              border: '1px solid #ddd', 
              borderRadius: 4,
              backgroundColor: '#f9f9f9'
            }}>
              <h4>Add New Expense</h4>
              <div style={{ marginBottom: 12 }}>
                <label>
                  Amount: 
                  <input 
                    type="number" 
                    step="0.01"
                    required
                    value={expenseForm.amount}
                    onChange={e => setExpenseForm({...expenseForm, amount: e.target.value})}
                    style={{ marginLeft: 8, width: 120 }}
                  />
                </label>
              </div>
              <div style={{ marginBottom: 12 }}>
                <label>
                  Category: 
                  <select 
                    value={expenseForm.category}
                    onChange={e => setExpenseForm({...expenseForm, category: e.target.value})}
                    style={{ marginLeft: 8 }}
                  >
                    <option value="food">Food</option>
                    <option value="transport">Transport</option>
                    <option value="shopping">Shopping</option>
                    <option value="utilities">Utilities</option>
                    <option value="entertainment">Entertainment</option>
                    <option value="other">Other</option>
                  </select>
                </label>
              </div>
              <div style={{ marginBottom: 12 }}>
                <label>
                  Date: 
                  <input 
                    type="date"
                    required
                    value={expenseForm.date}
                    onChange={e => setExpenseForm({...expenseForm, date: e.target.value})}
                    style={{ marginLeft: 8 }}
                  />
                </label>
              </div>
              <div style={{ marginBottom: 12 }}>
                <label>
                  Description: 
                  <input 
                    type="text"
                    value={expenseForm.description}
                    onChange={e => setExpenseForm({...expenseForm, description: e.target.value})}
                    style={{ marginLeft: 8, width: 200 }}
                  />
                </label>
              </div>
              <button 
                type="submit"
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: 4,
                  cursor: 'pointer'
                }}
              >
                Save Expense
              </button>
            </form>
          )}

          {/* Income Form */}
          {showIncomeForm && (
            <form onSubmit={handleAddIncome} style={{ 
              marginBottom: 20, 
              padding: 16, 
              border: '1px solid #ddd', 
              borderRadius: 4,
              backgroundColor: '#f9f9f9'
            }}>
              <h4>Add New Income</h4>
              <div style={{ marginBottom: 12 }}>
                <label>
                  Amount: 
                  <input 
                    type="number" 
                    step="0.01"
                    required
                    value={incomeForm.amount}
                    onChange={e => setIncomeForm({...incomeForm, amount: e.target.value})}
                    style={{ marginLeft: 8, width: 120 }}
                  />
                </label>
              </div>
              <div style={{ marginBottom: 12 }}>
                <label>
                  Category: 
                  <select 
                    value={incomeForm.category}
                    onChange={e => setIncomeForm({...incomeForm, category: e.target.value})}
                    style={{ marginLeft: 8 }}
                  >
                    <option value="salary">Salary</option>
                    <option value="freelance">Freelance</option>
                    <option value="investment">Investment</option>
                    <option value="bonus">Bonus</option>
                    <option value="other">Other</option>
                  </select>
                </label>
              </div>
              <div style={{ marginBottom: 12 }}>
                <label>
                  Date: 
                  <input 
                    type="date"
                    required
                    value={incomeForm.date}
                    onChange={e => setIncomeForm({...incomeForm, date: e.target.value})}
                    style={{ marginLeft: 8 }}
                  />
                </label>
              </div>
              <div style={{ marginBottom: 12 }}>
                <label>
                  Description: 
                  <input 
                    type="text"
                    value={incomeForm.description}
                    onChange={e => setIncomeForm({...incomeForm, description: e.target.value})}
                    style={{ marginLeft: 8, width: 200 }}
                  />
                </label>
              </div>
              <button 
                type="submit"
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  border: 'none',
                  borderRadius: 4,
                  cursor: 'pointer'
                }}
              >
                Save Income
              </button>
            </form>
          )}

          {/* Expenses List */}
          {data.expenses.length > 0 && (
            <div>
              <h3>Expenses</h3>
              <ul>
                {data.expenses.map(expense => (
                  <li key={expense.id}>
                    {expense.category}: ${expense.amount.toFixed(2)} on {expense.date}
                    {expense.description && ` - ${expense.description}`}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <p>No data available for {monthName}.</p>
      )}
    </div>
  );
};

export default Dashboard;
