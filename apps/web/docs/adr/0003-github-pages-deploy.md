# ADR-0003: GitHub Pages para deploy do site estático

## Status
Aceito

## Contexto
A loja online precisa de hospedagem simples, barata e com HTTPS automático.

## Decisão
Usar GitHub Pages servindo a branch main do repositório encontralar.github.io com build estático do Next.js.

## Consequências
- Hospedagem gratuita
- HTTPS automático
- Deploy via push na branch main
- Limitação: apenas sites estáticos, sem backend server-side
