# EncontraLar

Loja online de eletrônicos, games e informática — plataforma de e-commerce com Next.js, Next.js App Router (App Router para painel admin), React Native/Expo (app móvel), Node.js + Express (API) e design system próprio.

## Organização do Monorepo

```
encontralar/
├── apps/
│   ├── web/              # Loja online pública (Next.js + Tailwind)
│   ├── admin/            # Painel do lojista (Next.js + Tailwind)
│   └── mobile/           # App móvel (React Native + Expo)
├── packages/
│   ├── api/              # Backend (Node.js + Express + TypeScript)
│   └── design/           # Design system (tokens, componentes React)
├── infra/                # Docker, docker-compose, Terraform, CI/CD
├── docs/                 # ADRs, documentação
├── .github/workflows/    # GitHub Actions CI/CD
├── package.json          # Workspace raiz
└── README.md
```

## Telas e Funcionalidades

| Página | Descrição |
|--------|-----------|
| `/` | Home com busca, categorias, vitrine de produtos e destaques |
| `/produtos/` | Catálogo com busca, filtro por categoria e vitrine |
| `/produto/[id]` | Detalhe do produto com imagem, preço e adicionar ao carrinho |
| `/carrinho/` | Sacola com resumo, frete grátis progress bar e cupom |
| `/checkout/` | Finalização com dados, entrega, pagamento e cupom LAR10 |
| `/pedidos/` | Acompanhamento de pedidos |
| `/painel/` | Painel do lojista com KPIs, pedidos e estoque |

## Tecnologias

| Camada | Tecnologia |
|--------|------------|
| Frontend Web | Next.js 16 + Tailwind CSS + TypeScript |
| App Móvel | React Native + Expo |
| Backend | Node.js + Express + TypeScript |
| Design System | Tokens de cor, Tailwind, componentes React |
| Infraestrutura | Docker, Docker Compose, Terraform |
| CI/CD | GitHub Actions |
| Hospedagem | GitHub Pages (build estático) |

## Design System

Paleta de cores do EncontraLar:

| Cor | Código | Uso |
|-----|--------|-----|
| **Azul Confiança** | `#0F294A` | Cabeçalhos, botões principais, confiança |
| **Coral Energia** | `#E63946` | Botões de ação, CTAs, destaques |
| **Azul Elétrico** | `#2563EB` | Links, filtros, interatividade |
| **Neutros** | `#FBF8F2`, `#F1F5F9`, `#E2E8F0`, `#0F172A`, `#64748B` | Fundo, textos, bordas |

## Como Rodar

### Requisitos
- Node.js 20+
- npm ou yarn

### Instalação

```bash
# Instalar dependências de todos os workspaces
npm install

# Rodar o web em desenvolvimento
npm run dev --workspace=apps/web

# Build do site estático
npm run build --workspace=apps/web
```

### Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Roda web e admin em modo desenvolvimento |
| `npm run build` | Build estático do Next.js (apps/web) |
| `npm test` | Roda testes do carrinho e produtos |
| `npm run lint` | Roda ESLint em todos os workspaces |

## Repositórios da Org

| Repo | Propósito |
|------|-----------|
| `encontralar/encontralar` | Monorepo com todo o código |
| `encontralar/encontralar.github.io` | Site estático (GitHub Pages) |

O site está publicado em: **https://encontralar.github.io/**

## Contribuindo

1. Faça um fork do repositório
2. Crie uma branch para sua feature (`git checkout -b feature/minha-feature`)
3. Commit suas mudanças (`git commit -m 'feat: descrição'`)
4. Push para a branch (`git push origin sua-branch`)
5. Abra um Pull Request

## Licença

Projeto privado da organização EncontraLar.