import { describe, it, expect, beforeEach, vi } from "vitest";
import { carrinhoStore, adicionar, alterar, limpar, linhas, resumo } from "../carrinho";
import { PRODUTOS, getProduto } from "../produtos";
import { TENANT } from "../tenant";

describe("carrinhoStore", () => {
  beforeEach(() => {
    limpar();
    vi.stubGlobal("window", { localStorage: { getItem: vi.fn(() => null), setItem: vi.fn() } as any });
  });

  it("inicia vazio", () => {
    const c = carrinhoStore.get();
    expect(c).toEqual({});
  });

  it("adiciona item", () => {
    adicionar("ps5-slim", 1);
    const c = carrinhoStore.get();
    expect(c["ps5-slim"]).toBe(1);
  });

  it("incrementa quantidade ao adicionar mesmo item", () => {
    adicionar("ps5-slim", 1);
    adicionar("ps5-slim", 2);
    expect(carrinhoStore.get()["ps5-slim"]).toBe(3);
  });

  it("altera quantidade", () => {
    adicionar("iphone-15", 2);
    alterar("iphone-15", 5);
    expect(carrinhoStore.get()["iphone-15"]).toBe(5);
  });

  it("remove item ao definir quantidade zero", () => {
    adicionar("iphone-15", 2);
    alterar("iphone-15", 0);
    expect(carrinhoStore.get()["iphone-15"]).toBeUndefined();
  });

  it("limpa carrinho", () => {
    adicionar("ps5-slim", 1);
    limpar();
    expect(carrinhoStore.get()).toEqual({});
  });
});

describe("linhas", () => {
  beforeEach(() => {
    limpar();
  });

  it("retorna lista de itens com produto e total", () => {
    adicionar("ps5-slim", 2);
    adicionar("fone-sony", 1);
    const ls = linhas(carrinhoStore.get());
    expect(ls).toHaveLength(2);
    const ps5 = ls.find((l) => l.produto.id === "ps5-slim");
    expect(ps5?.qtd).toBe(2);
    expect(ps5?.total).toBe(3899 * 2);
    expect(ps5?.produto.nome).toBe("PlayStation 5 Slim");
  });
});

describe("resumo", () => {
  beforeEach(() => {
    limpar();
  });

  it("calcula subtotal e total sem cupom", () => {
    adicionar("mouse-gamer", 1); // R$ 149, abaixo do threshold de frete grátis
    const r = resumo(carrinhoStore.get());
    expect(r.subtotal).toBe(149);
    expect(r.desconto).toBe(0);
    expect(r.frete).toBe(19);
    expect(r.total).toBe(168);
  });

  it("aplica cupom LAR10 com 10% de desconto", () => {
    adicionar("mouse-gamer", 1);
    const r = resumo(carrinhoStore.get(), "LAR10");
    expect(r.desconto).toBeCloseTo(14.9);
    expect(r.total).toBeCloseTo(149 - 14.9 + 19);
  });

  it("frete grátis acima do threshold", () => {
    adicionar("iphone-15", 1);
    const r = resumo(carrinhoStore.get());
    expect(r.subtotal).toBe(5499);
    expect(r.frete).toBe(0);
    expect(r.total).toBe(5499);
  });

  it("carrinho vazio tem total zero", () => {
    const r = resumo(carrinhoStore.get());
    expect(r.subtotal).toBe(0);
    expect(r.total).toBe(0);
    expect(r.quantidade).toBe(0);
  });
});
