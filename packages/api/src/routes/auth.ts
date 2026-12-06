import { Router } from 'express';
import jwt from 'jsonwebtoken';

export const authRouter = Router();

authRouter.post('/login', (req, res) => {
  const { email, password } = req.body as { email: string; password: string };
  if (!email || !password) {
    return res.status(400).json({ error: 'Email e senha são obrigatórios' });
  }
  const token = jwt.sign(
    { userId: 'user_1', email },
    process.env.JWT_SECRET || 'change-me',
    { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
  );
  res.json({ token, user: { id: 'user_1', email } });
});

authRouter.post('/register', (req, res) => {
  res.status(201).json({ message: 'Usuário criado', email: req.body.email });
});
