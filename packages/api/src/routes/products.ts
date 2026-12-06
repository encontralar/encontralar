import { Router } from 'express';

export const productsRouter = Router();

productsRouter.get('/', (_req, res) => {
  res.json([
    { id: 'ps5-slim', nome: 'PlayStation 5 Slim', preco: 3899, estoque: 12 },
    { id: 'iphone-15', nome: 'iPhone 15 128 GB', preco: 5499, estoque: 8 },
  ]);
});

productsRouter.get('/:id', (req, res) => {
  res.json({ id: req.params.id, nome: 'Produto', preco: 0, estoque: 0 });
});
