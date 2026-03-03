import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(__dirname, '../expenses.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Initialize schema
db.exec(`
  CREATE TABLE IF NOT EXISTS expenses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    amount REAL NOT NULL,
    category TEXT NOT NULL,
    date TEXT NOT NULL,
    description TEXT
  );

  CREATE TABLE IF NOT EXISTS income (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    amount REAL NOT NULL,
    category TEXT NOT NULL,
    date TEXT NOT NULL,
    description TEXT
  );
`);

const countResult = db.prepare('SELECT COUNT(*) AS c FROM expenses').get() as { c: number };
if (countResult.c === 0) {
  const stmt = db.prepare(
    'INSERT INTO expenses (amount, category, date, description) VALUES (?, ?, ?, ?)'
  );
  stmt.run(12.50, 'food', '2026-03-01', 'lunch');
  stmt.run(45.00, 'transport', '2026-03-02', 'gas');
  stmt.run(99.99, 'shopping', '2026-03-03', 'new shoes');
  // …more rows…
}

const incomeCountResult = db.prepare('SELECT COUNT(*) AS c FROM income').get() as { c: number };
if (incomeCountResult.c === 0) {
  const stmt = db.prepare(
    'INSERT INTO income (amount, category, date, description) VALUES (?, ?, ?, ?)'
  );
  stmt.run(1250.00, 'salary', '2026-03-01', 'monthly salary');
  stmt.run(45.00, 'freelance', '2026-03-02', 'project payment');
  stmt.run(99.99, 'investment', '2026-03-03', 'stock dividends');
  // …more rows…
}

export default db;