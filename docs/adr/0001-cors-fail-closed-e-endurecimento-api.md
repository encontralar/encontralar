# ADR-0001: CORS fail-closed e endurecimento da API (webhook WhatsApp)

- **Status:** Aceito
- **Data:** 2026-12-16
- **Contexto de auditoria:** Varredura de segurança dos repositórios (relatório em SECURITY_REVIEW.md)

## Contexto e problema

A auditoria de segurança (code scanning + análise manual) identificou na
`packages/api`:

1. **XSS refletido no webhook Meta/WhatsApp** (`server/routes/webhook.js:30`):
   o `hub.challenge` do query era ecoado com `res.send()`, que define
   `Content-Type: text/html` (CWE-79).
2. **CORS permissivo por padrão** (`src/index.ts:18`): `CORS_ORIGIN || '*'`
   permitia qualquer origem quando a variável não estava configurada (CWE-942).
3. **Ausência de rate limiting** em `POST /api/orders` (CWE-770).
4. **XSS via DOM no protótipo WhatsApp** (`apps/web/prototipo/index.html:554`):
   texto da mensagem injetado em `innerHTML` (CWE-79).

## Decisão

- O challenge é ecoado como `text/plain`, somente se for string não vazia
  com até 512 caracteres; caso contrário a verificação falha (403).
- CORS passa a ser **fail-closed**: sem `CORS_ORIGIN` o middleware não é
  montado (apenas same-origin); com `CORS_ORIGIN`, aceita lista separada por
  vírgulas. O default `'*'` do pacote `cors` não é mais utilizado.
- `POST /orders` recebe rate limiter em memória por IP
  (`src/middleware/rateLimit.ts`, sem dependências externas).
- O protótipo usa `textContent` + elemento `time` em vez de `innerHTML`.

## Alternativas consideradas

1. **Validar `CORS_ORIGIN` obrigatório no boot** — rejeitada: quebraria o
   start local e o health check em ambientes sem configuração.
2. **express-rate-limit** — rejeitada por agora: nova dependência para uma
   API cujas rotas ainda são stubs; middleware próprio de ~30 linhas cobre o
   caso e pode ser trocado depois sem impacto externo.
3. **Manter o eco como text/html com sanitização** — rejeitada: mudar o
   Content-Type é mais simples e é o formato esperado pelo Meta.

## Justificativa técnica

`text/plain` impede interpretação de HTML pelo navegador (com `nosniff` do
helmet como segunda camada). CORS desabilitado por padrão segue o princípio
do menor privilégio: origens externas são opt-in explícito. O rate limiter
em memória é aceitável para o estágio atual (instância única) e já
documenta o ponto de troca para backend distribuído.

## Consequências e riscos

- **Positivos:** alertas `js/reflected-xss`, `js/cors-permissive-configuration`,
  `js/missing-rate-limiting` e `js/xss-through-dom` (linha 554) deixam de ser
  exploráveis; configuração de CORS explícita via ambiente.
- **Riscos / ações necessárias:**
  - Ambientes de produção **precisam** definir `CORS_ORIGIN` com as origens
    reais do front (web/admin), senão as chamadas cross-origin falharão no
    navegador (falha visível e imediata, não silenciosa).
  - Frontends que dependiam do CORS aberto em dev devem definir
    `CORS_ORIGIN=http://localhost:5173,http://localhost:5174` (ou similar).
  - O alerta `js/polynomial-redos` em `server/services/bot.js:16` foi triado
    como risco baixo (regexes ancoradas e lineares sobre mensagens curtas de
    WhatsApp) e permanece sem alteração.

## Referências

- Achados: SECURITY_REVIEW.md (seção encontralar) — CWE-79, CWE-942, CWE-770.
- Code Scanning: alertas #6, #7, #8, #10 do repositório.
- Correção: branch `security/harden-api-webhook-cors`.
