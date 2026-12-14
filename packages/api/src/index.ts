import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import dotenv from 'dotenv';

import { productsRouter } from './routes/products';
import { ordersRouter } from './routes/orders';
import { authRouter } from './routes/auth';
import { errorHandler } from './middleware/errorHandler';
import { notFound } from './middleware/notFound';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

app.use(helmet());

// CORS fail-closed: sem CORS_ORIGIN configurado o middleware nao e montado
// (apenas same-origin). Com CORS_ORIGIN, aceita lista separada por virgulas.
const corsOrigin = process.env.CORS_ORIGIN?.split(',').map((o) => o.trim()).filter(Boolean);
// Nao usar cors() sem origin: o default do pacote e '*' (CWE-942).
if (corsOrigin?.length) {
  app.use(cors({ origin: corsOrigin }));
}

app.use(express.json());

// Health check
app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Rotas
app.use('/api/products', productsRouter);
app.use('/api/orders', ordersRouter);
app.use('/api/auth', authRouter);

// Middlewares
app.use(notFound);
app.use(errorHandler);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`ðŸš€ EncontraLar API rodando na porta ${PORT}`);
  });
}

export default app;
