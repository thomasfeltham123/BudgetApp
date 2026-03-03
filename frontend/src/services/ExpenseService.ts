import { Expense } from '../types/Expense';
import { Income } from '../types/Income';

export const getExpensesForMonth = async (month: number, year: number) => {
  try {
    const response = await fetch(`/api/expenses?month=${month}&year=${year}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch expenses for month ${month}, year ${year}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching expenses:", error);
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