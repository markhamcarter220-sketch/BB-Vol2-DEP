// backend/middleware/rateLimiter.js
import { RateLimiterMemory } from 'rate-limiter-flexible';

const limiter = new RateLimiterMemory({
  points: 100,     // 100 requests
  duration: 60     // per 60 seconds
});

export function rateLimiter(req, res, next) {
  limiter.consume(req.ip).then(() => {
    next();
  }).catch(() => {
    res.status(429).json({ error: 'Too many requests' });
  });
}
