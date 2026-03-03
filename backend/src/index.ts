import express from 'express';
import { corsMiddleware } from './middleware/cors';
import dashboardRoutes from './routes/dashboard';

const app = express();

// Middleware
app.use(express.json());
app.use(corsMiddleware);

// Routes
app.use('/api/dashboard', dashboardRoutes);

const port = process.env.PORT || 4000;
app.listen(port, () => {
  console.log(`Backend listening on http://localhost:${port}`);
});
