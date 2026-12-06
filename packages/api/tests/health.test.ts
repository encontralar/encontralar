import { describe, it, expect } from 'vitest';
import app from '../src/index';
import { createServer } from 'http';

describe('API Health', () => {
  it('deve retornar status ok', async () => {
    const server = createServer(app);
    await new Promise<void>((resolve) => server.listen(0, resolve));
    const addr = server.address() as { port: number };
    const res = await fetch(`http://localhost:${addr.port}/health`);
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.status).toBe('ok');
    server.close();
  });
});
