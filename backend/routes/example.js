// backend/routes/example.js
import { Router } from 'express';
const router = Router();

router.get('/', (_req, res) => {
  res.json({ message: 'Example route ok' });
});

export default router;
