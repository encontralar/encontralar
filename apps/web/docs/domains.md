# Arquitetura de Domínios — EncontraLar

Este documento mapeia cada repositório da organização `encontralar` ao seu domínio de responsabilidade.

## Repositórios

| Repo | Domínio | Stack sugerida | Responsabilidade |
|------|---------|----------------|------------------|
| `encontralar/encontralar` | **Web (loja)** | Next.js + Tailwind | Loja online pública, catálogo, carrinho, checkout, páginas de produto |
| `encontralar/encontralar-api` | **Backend** | Node.js/Python + Banco de dados | APIs REST/GraphQL, autenticação, pedidos, pagamentos, webhooks |
| `encontralar/encontralar-mobile` | **App móvel** | React Native / Flutter | App para clientes e lojistas (iOS/Android) |
| `encontralar/encontralar-admin` | **Painel do lojista** | Next.js / React | Gestão de produtos, pedidos, estoque, relatórios, configurações da loja |
| `encontralar/encontralar-infra` | **Infraestrutura** | Terraform / Docker / CI/CD | Provisionamento de cloud, containers, monitoramento, pipelines de deploy |
| `encontralar/encontralar-design` | **Design system** | Tokens / Componentes compartilhados | Cores, tipografia, componentes UI reutilizáveis, diretrizes de UX/UI |
| `encontralar/encontralar.github.io` | **Site estático** | Build Next.js (`out/`) | Apenas o build estático servido pelo GitHub Pages |

## Regras de separação

- **Não misture domínios no mesmo repo.** Código do backend não entra em `encontralar` (web). Código do app móvel não entra em `encontralar-admin`.
- **Compartilhamento:** Se dois repos precisarem do mesmo código (ex: tipos de carrinho, validações), esse código deve viver em `encontralar-design` ou ser publicado como pacote privado npm e consumido pelos outros repos.
- **Deploy:** Cada repo faz seu próprio deploy independente. O `encontralar.github.io` só recebe o build estático da web.

## Como começar em cada repo

- `encontralar-api`: crie a estrutura da API (rotas, modelos, autenticação) e defina os contratos que o web e o mobile vão consumir.
- `encontralar-mobile`: configure React Native ou Flutter e conecte à API.
- `encontralar-admin`: crie o painel exclusivo do lojista, separado da loja pública.
- `encontralar-infra`: defina Dockerfiles, docker-compose, Terraform e variáveis de ambiente para cada ambiente (dev, staging, prod).
- `encontralar-design`: extraia da web os tokens de cor (`#0B0710`, `#3B0142`, `#FBCF48`), tipografia e componentes reutilizáveis (Botão, Card, Input, Badge).
