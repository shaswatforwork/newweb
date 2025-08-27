import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import { config } from './config.js';

import authRoutes from './routes/auth.js';
import productRoutes from './routes/products.js';
import orderRoutes from './routes/orders.js';
import uploadRoutes from './routes/uploads.js';

export function buildServer() {
  const app = express();

  app.use(morgan('dev'));
  app.use(express.json({ limit: '2mb' }));

  app.use(cors({
    origin: (origin, cb) => {
      if (!origin) return cb(null, true);
      if (config.frontendOrigins.includes(origin)) return cb(null, true);
      return cb(null, false);
    }
  }));

  app.get('/api/health', (_, res) => res.json({ ok: true }));

  app.use('/api/auth', authRoutes);
  app.use('/api/products', productRoutes);
  app.use('/api/orders', orderRoutes);
  app.use('/api/uploads', uploadRoutes);

  app.use((req, res) => res.status(404).json({ error: 'Not found' }));

  app.use((err, req, res, _next) => {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  });

  return app;
}
