# SECURITY_REVIEW.md — Histórico de auditorias de segurança

## Auditoria 2026-12-16 — Varredura completa dos repositórios

- **Repositório:** encontralar/encontralar (público, organização encontralar)
- **Branch analisada:** `main`
- **Escopo e ferramentas:** Code Scanning (GitHub Advanced Security), análise
  estática manual, Dependabot, OSV, revisão de workflows e permissões.

### Vulnerabilidades identificadas

| # | Severidade | Arquivo | Linhas | Vulnerabilidade | Confiança |
| --- | --- | --- | --- | --- | --- |
| 1 | 🟠 ALTO | packages/api/server/routes/webhook.js | 30 | XSS refletido: hub.challenge ecoado com Content-Type text/html (CWE-79; Code Scanning #10) | Alta |
| 2 | 🟠 ALTO | packages/api/src/index.ts | 18 | CORS permissivo por padrão (`origin: '*'` quando CORS_ORIGIN ausente) (CWE-942; Code Scanning #6) | Alta |
| 3 | 🟡 MÉDIO | apps/web/prototipo/index.html | 554 | XSS via DOM: texto de mensagem injetado em innerHTML no protótipo WhatsApp (CWE-79; Code Scanning #8) | Alta |
| 4 | 🟡 MÉDIO | packages/api/src/routes/orders.ts | 6 | Ausência de rate limiting em POST /orders (CWE-770; Code Scanning #7) | Alta |
| 5 | ⚪ BAIXO | packages/api/server/services/bot.js | 16 | ReDoS polinomial teórico (regexes lineares ancoradas sobre entrada curta; Code Scanning #5) — triado, sem alteração | Média |

Dependências: rastreadas na issue #20 (Dependabot: 84 alertas abertos; OSV
confirma sobreposição parcial). Fora do escopo desta correção.

### Correções executadas (branch `security/harden-api-webhook-cors`)

- `webhook.js`: challenge ecoado como `text/plain`, validado (string, 1–512
  caracteres); caso inválido, 403.
- `index.ts`: CORS fail-closed — middleware só é montado com `CORS_ORIGIN`
  (lista separada por vírgulas); default `'*'` removido.
- `rateLimit.ts` (novo): rate limiter em memória por IP aplicado a
  `POST /orders`.
- `prototipo/index.html`: `waMsg()` usa `textContent` + elemento `time`.
- ADR-0001 registrado em `docs/adr/`.

### Testes realizados e resultados

- `node --test` (packages/api/server): 3 testes novos cobrindo o challenge
  (eco text/plain, rejeição de challenge vazio/longo, token inválido 403) —
  **3/3 passando**.
- `node --check` em `webhook.js`: sintaxe OK.
- Limitação: `tsc`/vitest não disponíveis neste ambiente para `src/index.ts`
  e `rateLimit.ts` (alterações em TypeScript padrão, revisadas manualmente).

### Issues e pull requests

- Issue nova: XSS refletido no webhook (sanitizada, sem payload explorável).
- Issue nova: CORS permissivo por padrão (sanitizada).
- Issue existente #20: dependências vulneráveis (referenciada, não duplicada).
- PR: `security/harden-api-webhook-cors` → `main`.
