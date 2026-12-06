# ADR-0001: Separação da plataforma por domínio

## Status
Aceito

## Contexto
A plataforma EncontraLar inicialmente era um único repositório com todo o código. À medida que a equipe cresceu, ficou difícil gerenciar deplops independentes e escopo de responsabilidade.

## Decisão
Separar a plataforma em repositórios por domínio:
- encontralar: Web (loja)
- encontralar-api: Backend
- encontralar-mobile: App móvel
- encontralar-admin: Painel do lojista
- encontralar-infra: Infraestrutura
- encontralar-design: Design system
- encontralar.github.io: Site estático

## Consequências
- Cada repo tem deploy independente
- Código compartilhado deve viver em encontralar-design ou ser pacote npm privado
- Mais repos para gerenciar, mas mais clareza de responsabilidade
