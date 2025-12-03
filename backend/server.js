// backend/server.js
import http from 'http';
import app from './app.js';
import { loadEnv } from './config/env.js';
import { logger } from './config/logger.js';

loadEnv();

const PORT = process.env.PORT || 8080;
const server = http.createServer(app);

server.listen(PORT, () => {
  logger.info({ port: PORT, env: process.env.NODE_ENV }, 'Backend listening');
});

process.on('unhandledRejection', (err) => {
  logger.error({ err }, 'UnhandledRejection');
  process.exit(1);
});

process.on('uncaughtException', (err) => {
  logger.error({ err }, 'UncaughtException');
  process.exit(1);
});
