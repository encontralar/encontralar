import { NextFunction, Request, Response, Router } from 'express';
import { authenticateToken } from '../middleware/auth';

export const ordersRouter = Router();

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 30;
const requestLog = new Map<string, number[]>();

function rateLimit(req: Request, res: Response, next: NextFunction) {
  const key = req.ip ?? req.socket.remoteAddress ?? 'unknown';
  const now = Date.now();
  const hits = (requestLog.get(key) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (hits.length >= RATE_LIMIT_MAX_REQUESTS) {
    return res.status(429).json({ error: 'Muitas requisições' });
  }
  hits.push(now);
  requestLog.set(key, hits);
  next();
}

ordersRouter.use(rateLimit);
ordersRouter.use(authenticateToken);

ordersRouter.get('/', (req, res) => {
  res.json([]);
});

ordersRouter.post('/', (req, res) => {
  res.status(201).json({ id: 'ord_123', status: 'criado' });
});
