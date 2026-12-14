import { test } from 'node:test';
import assert from 'node:assert/strict';
import express from 'express';
import { webhookRouter } from '../routes/webhook.js';

function startApp() {
  const app = express();
  app.use('/webhook', webhookRouter);
  return new Promise((resolve) => {
    const server = app.listen(0, () => resolve({ server, port: server.address().port }));
  });
}

test('GET /webhook ecua challenge alfanumerico como text/plain', async () => {
  process.env.WA_VERIFY_TOKEN = 'test-token';
  try {
    const { server, port } = await startApp();
    const challenge = 'meta-challenge_123';
    const res = await fetch(
      `http://localhost:${port}/webhook?hub.mode=subscribe&hub.verify_token=test-token&hub.challenge=${encodeURIComponent(challenge)}`,
    );
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type') || '', /text\/plain/);
    assert.equal(await res.text(), challenge);
    server.close();
  } finally {
    delete process.env.WA_VERIFY_TOKEN;
  }
});

test('GET /webhook rejeita challenge vazio ou maior que 512', async () => {
  process.env.WA_VERIFY_TOKEN = 'test-token';
  try {
    const { server, port } = await startApp();
    for (const challenge of ['', 'x'.repeat(600), '<script>alert(1)</script>']) {
      const res = await fetch(
        `http://localhost:${port}/webhook?hub.mode=subscribe&hub.verify_token=test-token&hub.challenge=${encodeURIComponent(challenge)}`,
      );
      assert.equal(res.status, 403);
      await res.text();
    }
    server.close();
  } finally {
    delete process.env.WA_VERIFY_TOKEN;
  }
});

test('GET /webhook com token invalido retorna 403', async () => {
  const { server, port } = await startApp();
  const res = await fetch(
    `http://localhost:${port}/webhook?hub.mode=subscribe&hub.verify_token=wrong&hub.challenge=abc`,
  );
  assert.equal(res.status, 403);
  await res.text();
  server.close();
});
