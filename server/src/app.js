
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';
import donationRoutes from './routes/donationRoutes.js';

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());

// Authentication routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/donations', donationRoutes);
// Health check API
app.get('/api/v1/health', (req, res) => {
  const isDatabaseConnected = mongoose.connection.readyState === 1;

  res.status(isDatabaseConnected ? 200 : 503).json({
    success: isDatabaseConnected,
    message: isDatabaseConnected
      ? 'FoodLoop API and database are healthy'
      : 'API is running, but database is disconnected',
    database: isDatabaseConnected ? 'connected' : 'disconnected'
  });
});

export default app;
