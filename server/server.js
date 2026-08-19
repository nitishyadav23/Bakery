import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import cakesRouter from './routes/cakes.js';
import ordersRouter from './routes/orders.js';
import quotesRouter from './routes/quotes.js';
import settingsRouter from './routes/settings.js';
import { connectDatabase } from './data/db.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS & JSON Parsing
app.use(cors());
app.use(express.json());

// Request logger middleware
app.use((req, res, next) => {
  console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.url}`);
  next();
});

// Root API Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    service: 'Artisanal Bakery & Cake REST API',
    timestamp: new Date().toISOString()
  });
});

// API Routes
app.use('/api/cakes', cakesRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/quotes', quotesRouter);
app.use('/api/settings', settingsRouter);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal server error occurred in Bakery API',
    error: err.message
  });
});

function startServer(portToTry) {
  const server = app.listen(portToTry)
    .on('listening', () => {
      console.log(`🎂 Bakery Express Server listening on http://localhost:${portToTry}`);
      console.log(`🚀 Health Check: http://localhost:${portToTry}/api/health`);
    })
    .on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.warn(`⚠️ Port ${portToTry} is already in use. Retrying on port ${portToTry + 1}...`);
        startServer(portToTry + 1);
      } else {
        console.error('Server error:', err);
      }
    });
}

connectDatabase()
  .then(() => startServer(PORT))
  .catch((error) => {
    console.error('MongoDB connection failed:', error.message);
    process.exit(1);
  });
