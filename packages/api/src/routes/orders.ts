import { Router } from 'express';
import { authenticateToken } from '../middleware/auth';
import { rateLimit } from '../middleware/rateLimit';

export const ordersRouter = Router();

ordersRouter.use(authenticateToken);

ordersRouter.get('/', (req, res) => {
  res.json([]);
});

ordersRouter.post('/', rateLimit(), (req, res) => {
  res.status(201).json({ id: 'ord_123', status: 'criado' });
});
