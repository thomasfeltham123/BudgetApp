export interface Expense {
  id: number;
  amount: number;
  category: string;
  date: string; // ISO format date string
  description?: string; // optional field for additional details
}