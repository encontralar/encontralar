# ADR-0002: Uso de Next.js para a aplicação web

## Status
Aceito

## Contexto
A loja online EncontraLar precisa de SSR, rotas dinâmicas e bom desempenho em mobile.

## Decisão
Usar Next.js 16 com App Router e export estático (output: "export") para hospedagem no GitHub Pages.

## Consequências
- Build estático simples de hospedar
- Boa performance inicial (SSG)
- Limitação: funcionalidades dinâmicas precisam de API separada ou client-side rendering
