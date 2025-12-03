// backend/app.js
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import hpp from 'hpp';
import morgan from 'morgan';
import { rateLimiter } from './middleware/rateLimiter.js';
import { errorHandler, notFound } from './middleware/errorHandlers.js';
import { loadEnv } from './config/env.js';
import { logger } from './config/logger.js';

loadEnv();

const app = express();

// Core security & parsers
app.use(helmet());
app.use(hpp());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// CORS
const allowOrigin = process.env.CORS_ORIGIN || '*';
app.use(cors({
  origin: (origin, cb) => cb(null, allowOrigin === '*' ? true : allowOrigin.split(',').includes(origin)),
  credentials: true
}));

// Logging
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan('dev'));
}

// Rate limit basic
app.use(rateLimiter);

// Health
app.get('/api/health', (_req, res) => res.json({ ok: true, ts: Date.now() }));

// Example route wire (replace with your routes)
import exampleRouter from './routes/example.js';
app.use('/api/example', exampleRouter);

// 404 + error
app.use(notFound);
app.use(errorHandler);

// Export for tests
export default app;
