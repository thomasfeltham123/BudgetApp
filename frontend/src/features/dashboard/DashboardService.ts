import { Expense } from '../../types/Expense';
import { Income } from '../../types/Income';

export const getDashboardCurrent = async () => {
  try {
    const response = await fetch('http://localhost:4000/api/dashboard/current');
    if (!response.ok) {
      throw new Error('Failed to fetch current month dashboard data');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    throw error;
  }
};

export const addExpense = async (expense: Omit<Expense, 'id'>) => {
  try {
    const response = await fetch('http://localhost:4000/api/expenses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(expense)
    });
    if (!response.ok) {
      throw new Error('Failed to add expense');
    }
    return await response.json();
  } catch (error) {
    console.error("Error adding expense:", error);
    throw error;
  }
};

export const addIncome = async (income: Omit<Income, 'id'>) => {
  try {
    const response = await fetch('http://localhost:4000/api/income', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(income)
    });
    if (!response.ok) {
      throw new Error('Failed to add income');
    }
    return await response.json();
  } catch (error) {
    console.error("Error adding income:", error);
    throw error;
  }
};
