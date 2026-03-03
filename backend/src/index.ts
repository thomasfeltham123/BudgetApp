import express from 'express';
import { corsMiddleware } from './middleware/cors';
import dashboardRoutes from './routes/dashboard';
import expensesRoutes from './routes/expenses';
import incomeRoutes from './routes/income';

const app = express();

// Middleware
app.use(express.json());
app.use(corsMiddleware);

// Routes
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/expenses', expensesRoutes);
app.use('/api/income', incomeRoutes);

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
