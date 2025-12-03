// backend/config/env.js
import dotenv from 'dotenv';

export function loadEnv() {
  const loaded = dotenv.config();
  if (loaded.error && process.env.NODE_ENV !== 'production') {
    console.warn('No .env file found; relying on environment variables.');
  }
}
