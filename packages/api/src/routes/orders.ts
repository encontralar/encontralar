import { Router } from 'express';
import { authenticateToken } from '../middleware/auth';

export const ordersRouter = Router();

ordersRouter.use(authenticateToken);

ordersRouter.get('/', (req, res) => {
  res.json([]);
});

ordersRouter.post('/', (req, res) => {
  res.status(201).json({ id: 'ord_123', status: 'criado' });
});
