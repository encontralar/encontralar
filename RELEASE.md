# Versionamento — EncontraLar

Este repositório segue [Semantic Versioning 2.0.0](https://semver.org/).

## Formato
`MAJOR.MINOR.PATCH`

- **MAJOR**: Mudanças incompatíveis com versões anteriores (breaking changes)
- **MINOR**: Funcionalidade nova, retrocompatível
- **PATCH**: Correções de bugs, retrocompatíveis

## Regras
1. Versões iniciam em `0.1.0` durante desenvolvimento inicial (pré-1.0.0)
2. Mudanças na API pública (endpoints, componentes públicos) incrementam MAJOR
3. Novas funcionalidades incrementam MINOR
4. Correções de bugs incrementam PATCH
5. Tags Git são criadas em cada release: `vMAJOR.MINOR.PATCH`

## Release atual
**v0.1.0** — Primeira versão estável do EncontraLar web (loja online com carrinho, checkout, catálogo de produtos).

## Como criar uma nova release
1. Abra uma PR para `main` com as mudanças
2. Após o merge, crie uma tag: `git tag -a vX.Y.Z -m "Descrição da release"`
3. Faça push: `git push origin vX.Y.Z`
4. O GitHub Actions pode gerar automaticamente o release notes

## Versionamento por repositório
Cada repositório da org `encontralar` tem versionamento independente:
- `encontralar/encontralar` — Web (loja)
- `encontralar/encontralar-api` — Backend
- `encontralar/encontralar-mobile` — App móvel
- `encontralar/encontralar-admin` — Painel do lojista
- `encontralar/encontralar-infra` — Infraestrutura
- `encontralar/encontralar-design` — Design system

Cada repo segue sua própria sequência de tags `vX.Y.Z`.
