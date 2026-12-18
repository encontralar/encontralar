# Registro de auditoria de segurança

## Auditoria — 2026-12-18

- **Repositório:** encontralar/encontralar (público)
- **Branch analisada:** `main` (`7d3fbebf`)
- **Escopo:** alertas de Code Scanning (CodeQL) abertos, verificação manual do código em `packages/api` e `apps/web/prototipo`, workflows em `.github/workflows/`.
- **Ferramentas:** CodeQL (alertas GitHub), análise manual assistida, testes funcionais locais (Node.js).

### Achados e correções

| # | Severidade | Arquivo | Linhas | Vulnerabilidade | Confiança |
| --- | --- | --- | --- | --- | --- |
| 1 | 🟡 MÉDIO | packages/api/server/routes/webhook.js | 30 | XSS refletido no challenge do webhook (CodeQL `js/reflected-xss`, alerta #10) | Alta |
| 2 | 🟡 MÉDIO | apps/web/prototipo/index.html | 554 | DOM XSS — texto do WhatsApp injetado via `innerHTML` (CodeQL `js/xss-through-dom`, alerta #8) | Alta |
| 3 | 🟡 MÉDIO | apps/web/prototipo/index.html | 641 | DOM XSS — campos de pesagem (brinco/raça/sexo/lote) via `innerHTML` (CodeQL alerta #9) | Alta |
| 4 | 🟡 MÉDIO | packages/api/src/index.ts | 18 | CORS permissivo (`*` por padrão) (CodeQL alerta #6) | Média |
| 5 | 🟡 MÉDIO | packages/api/server/services/bot.js | 16 | ReDoS — regex sobre entrada não controlada (CodeQL `js/polynomial-redos`, alerta #5) | Média |
| 6 | ⚪ BAIXO | packages/api/src/routes/orders.ts | 6 | Ausência de rate limiting (CodeQL alerta #7) — impacto reduzido por rota stub autenticada | Alta |

### Decisões e detalhes

1. **Webhook (#10):** o challenge refletido só é retornado quando o `hub.verify_token` confere com o segredo do ambiente, o que limita a exploração; ainda assim a resposta agora usa `text/plain`, neutralizando qualquer interpretação como HTML sem alterar o handshake da Meta.
2. **Protótipo (#8/#9):** mensagens do WhatsApp passaram a ser inseridas como nós de texto e campos de formulário são escapados com `esc()`. A tabela de pesagens (mesmo fluxo de dados) também foi escapada preventivamente.
3. **CORS (#6):** padrão alterado de `*` para allowlist de origens de desenvolvimento (`http://localhost:5173,http://localhost:3000`); produção deve definir `CORS_ORIGIN`. Mudança de comportamento intencional.
4. **ReDoS (#5):** entrada do bot truncada em 200 caracteres antes das expressões regulares — as regras do bot não se aplicam a textos longos.
5. **Rate limiting (#7):** limitador em memória (30 req/min por IP) aplicado antes da autenticação; sem nova dependência.

### Testes

- Análise sintática: `node --check` (webhook.js, bot.js, script do protótipo) e esbuild/parse TS (orders.ts, index.ts) — todos OK.
- Teste funcional do limitador: 40 requisições simuladas → 30 liberadas, 10 bloqueadas com HTTP 429.
- Teste funcional do helper `esc()` contra vetor `<img onerror>`.

### Situação

- Correções na branch `security/fix-codeql-alerts` (pull request aberto para `main`).
- **Merge pendente de aprovação humana:** `main` exige 1 aprovação com review de CODEOWNER e resolução de conversas; não foi contornado.
- Os alertas de Code Scanning serão fechados automaticamente pela próxima análise do CodeQL em `main` após o merge.

### Limitações

- Sem escopo `security_events` no token: listagem de alertas Dependabot/Secret Scanning indisponível via API.
- Sem verificação de segredos em histórico Git neste repositório.
