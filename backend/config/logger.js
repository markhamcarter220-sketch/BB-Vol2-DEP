// backend/config/logger.js
import pino from 'pino';

export const logger = pino({
  transport: process.env.NODE_ENV !== 'production' ? {
    target: 'pino-pretty',
    options: { translateTime: 'SYS:standard' }
  } : undefined
});
