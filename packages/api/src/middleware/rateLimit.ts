import type { Request, Response, NextFunction } from 'express';

// Rate limiter simples em memória (por IP) para rotas sensíveis, sem
// dependências externas. Suficiente para o escopo atual da API; substituir
// por rate-limit distribuído (ex.: Redis) quando houver múltiplas instâncias.
export function rateLimit({ windowMs = 60_000, max = 30 } = {}) {
  const hits = new Map<string, { count: number; reset: number }>();

  return (req: Request, res: Response, next: NextFunction) => {
    const nowTs = Date.now();

    // Poda entradas expiradas para evitar crescimento descontrolado.
    if (hits.size > 5_000) {
      for (const [k, v] of hits) {
        if (v.reset <= nowTs) hits.delete(k);
      }
    }

    const key = req.ip || 'unknown';
    const entry = hits.get(key);
    if (!entry || entry.reset <= nowTs) {
      hits.set(key, { count: 1, reset: nowTs + windowMs });
      next();
      return;
    }

    entry.count += 1;
    if (entry.count > max) {
      res.status(429).json({ error: 'Muitas requisições. Tente novamente mais tarde.' });
      return;
    }
    next();
  };
}
