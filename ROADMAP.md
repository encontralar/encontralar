# Roadmap — EncontraLar (Escalonamento Profissional da Org)

Este documento reúne o plano de ação para escalar a organização `encontralar` no GitHub, após a conclusão das 12 tarefas iniciais de estruturação.

---

## Status das 12 Tarefas Iniciais

| # | Tarefa | Status | Detalhes |
|---|--------|--------|----------|
| 1 | Separar por domínio | ✅ | 7 repos criados (web, api, mobile, admin, infra, design, github.io) |
| 2 | CODEOWNERS | ✅ | Criado em todos os 7 repos |
| 3 | Branch protection | ✅ | 2 repos públicos protegidos. Repos privados precisam de GitHub Pro/Team |
| 4 | Times da org | ✅ | 7 times criados |
| 5 | Acesso dos times | ✅ | 22 mapeamentos time → repos |
| 6 | GitHub Actions CI/CD | ✅ | Workflow CI em 6 repos |
| 7 | Issues iniciais | ✅ | 6 issues criadas (uma por repo), label primeira-versao |
| 8 | PROJETO Kanban | ⚠️ | **Pendente** — criar manualmente no GitHub |
| 9 | Versionamento semântico | ✅ | Tags v0.1.0 criadas + RELEASE.md |
| 10 | ADRs | ✅ | 4 ADRs criados |
| 11 | Segurança automatizada | ✅ | CodeQL em 6 repos, Dependabot.yml em 5 repos |
| 12 | RELEASE.md | ✅ | Política de versionamento criada |

---

## Tarefa 8 Pendente — Criar o Projeto Kanban

### Por que não foi criado automaticamente
O token de autenticação não tem o escopo `project` necessário para criar Projects via API do GitHub.

### Como criar manualmente

1. Acesse: https://github.com/orgs/encontralar/projects
2. Clique em **"New project"**
3. Selecione o template **"Board"** (Kanban)
4. Nome: **MVP EncontraLar - Primeira Versão**
5. Descrição: *Projeto para acompanhar o desenvolvimento da primeira versão da plataforma EncontraLar em todos os repositórios da organização.*
6. Colunas sugeridas:
   - Backlog
   - To Do
   - In Progress
   - Review
   - Done
7. Adicione as 6 Issues já criadas (uma em cada repo) ao board:
   - encontralar/encontralar#1 — Configurar página inicial com catálogo de produtos
   - encontralar/encontralar-api#1 — Implementar autenticação JWT
   - encontralar/encontralar-mobile#1 — Configurar projeto React Native
   - encontralar/encontralar-admin#1 — Criar tela de dashboard do lojista
   - encontralar/encontralar-infra#1 — Configurar Terraform e Docker
   - encontralar/encontralar-design#1 — Definir tokens de design

---

## Próximos Passos para Escalar a Org

### Curto Prazo (Semana 1-2)

#### 9. Criar o Projeto Kanban (Tarefa 8 pendente)
- [ ] Criar projeto no GitHub Projects
- [ ] Adicionar colunas: Backlog, To Do, In Progress, Review, Done
- [ ] Mover as 6 issues existentes para o board
- [ ] Criar issues adicionais conforme necessário

#### 10. Habilitar GitHub Pages no encontralar.github.io
- [ ] Verificar se o site está servindo corretamente em https://encontralar.github.io/
- [ ] Configurar domínio customizado (opcional)
- [ ] Configurar analytics (opcional)

#### 11. Configurar Dependabot Security Updates
- [ ] Ativar vulnerability alerts nos repos com dependências
- [ ] Revisar PRs automáticos do Dependabot semanalmente

#### 12. Criar templates de Issues e Pull Requests
- [ ] Adicionar `.github/ISSUE_TEMPLATE/` em cada repo
- [ ] Adicionar `.github/pull_request_template.md` em cada repo
- [ ] Padronizar convenções de commits (Conventional Commits)

---

### Médio Prazo (Mês 1-2)

#### 13. CI/CD Completo (Deploy Automático)
- [ ] Criar workflow de deploy para encontralar-api (Render/Railway/AWS)
- [ ] Criar workflow de deploy para encontralar-mobile (Expo/App Store)
- [ ] Criar workflow de deploy para encontralar-admin (Vercel/Netlify)
- [ ] Configurar ambientes de staging e produção

#### 14. Monitoreamento e Logs
- [ ] Configurar logs centralizados (ELK ou similar)
- [ ] Configurar alertas de erro (Sentry ou similar)
- [ ] Configurar métricas de desempenho

#### 15. Testes Automatizados
- [ ] Aumentar cobertura de testes para >80%
- [ ] Adicionar testes E2E críticos (checkout, pagamento, cadastro)
- [ ] Configurar testes de performance

---

### Longo Prazo (Mês 3-6)

#### 16. Considerar Monorepo (Turborepo/Nx)
- [ ] Avaliar se repos separados ainda fazem sentido
- [ ] Se sim, migrar para monorepo com compartilhamento de código
- [ ] Se não, manter repos separados com documentação clara

#### 17. Autenticação e Autorização Avançada
- [ ] Implementar OAuth2/OIDC (Google, Apple, etc.)
- [ ] Implementar RBAC (Role-Based Access Control) granular
- [ ] Auditoria de ações dos usuários

#### 18. Internacionalização (i18n)
- [ ] Suporte a múltiplos idiomas
- [ ] Formatação de moeda e data por região
- [ ] Tradução de conteúdo estático

---

## Repositórios da Org EncontraLar

| Repo | Propósito | Stack | Status |
|------|-----------|-------|--------|
| `encontralar/encontralar` | Web (loja pública) | Next.js + Tailwind | ✅ Ativo |
| `encontralar/encontralar-api` | Backend APIs | Node.js/Python + DB | 📋 Estrutura inicial |
| `encontralar/encontralar-mobile` | App móvel | React Native/Flutter | 📋 Estrutura inicial |
| `encontralar/encontralar-admin` | Painel do lojista | Next.js/React | 📋 Estrutura inicial |
| `encontralar/encontralar-infra` | Infraestrutura | Terraform/Docker | 📋 Estrutura inicial |
| `encontralar/encontralar-design` | Design system | Tokens/Componentes | 📋 Estrutura inicial |
| `encontralar/encontralar.github.io` | Site estático | Build Next.js | ✅ Ativo (Pages) |

---

## Comandos Úteis

```bash
# Clonar repo da web
git clone https://github.com/encontralar/encontralar.git

# Criar uma nova release
git tag -a v0.1.1 -m "Descrição da release"
git push origin v0.1.1

# Ver issues abertas
gh issue list --repo encontralar/encontralar --state open

# Ver PRs abertos
gh pr list --repo encontralar/encontralar --state open

# Ver status do Pages
gh api repos/encontralar/encontralar.github.io/pages
```

---

## Contato

Para dúvidas sobre a arquitetura ou escalonamento da org EncontraLar, abra uma Issue no repositório `encontralar/encontralar` com a label adequada.

---

*Última atualização: $(date)*
