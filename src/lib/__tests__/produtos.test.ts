import { describe, it, expect } from "vitest";
import { PRODUTOS, getProduto, buscarProdutos } from "../produtos";
import { TENANT } from "../tenant";
import { brl, qtdUnidade } from "../format";

describe("PRODUTOS", () => {
  it("tem 12 produtos", () => {
    expect(PRODUTOS).toHaveLength(12);
  });

  it("todos têm id, nome, preço e categoria", () => {
    for (const p of PRODUTOS) {
      expect(p.id).toBeDefined();
      expect(p.nome).toBeDefined();
      expect(typeof p.preco).toBe("number");
      expect(p.preco).toBeGreaterThan(0);
      expect(p.categoria).toBeDefined();
    }
  });

  it("tem destaque em alguns produtos", () => {
    const destaques = PRODUTOS.filter((p) => p.destaque);
    expect(destaques.length).toBeGreaterThan(0);
  });
});

describe("getProduto", () => {
  it("retorna produto existente", () => {
    const p = getProduto("ps5-slim");
    expect(p?.nome).toBe("PlayStation 5 Slim");
    expect(p?.preco).toBe(3899);
  });

  it("retorna undefined para produto inexistente", () => {
    expect(getProduto("inexistente")).toBeUndefined();
  });
});

describe("buscarProdutos", () => {
  it("filtra por categoria", () => {
    const games = buscarProdutos("", "Games");
    expect(games.every((p) => p.categoria === "Games")).toBe(true);
    expect(games.length).toBeGreaterThan(0);
  });

  it("filtra por termo de busca", () => {
    const resultado = buscarProdutos("iphone", "Todos");
    expect(resultado.some((p) => p.nome.includes("iPhone"))).toBe(true);
  });

  it("retorna todos quando termo vazio e categoria Todos", () => {
    const todos = buscarProdutos("", "Todos");
    expect(todos).toHaveLength(PRODUTOS.length);
  });
});

describe("TENANT", () => {
  it("tem configurações da loja", () => {
    expect(TENANT.nome).toBe("EncontraLar");
    expect(TENANT.freteGratisAcima).toBe(299);
    expect(TENANT.prazoEntrega).toBe("até 3 dias úteis");
  });
});

describe("brl", () => {
  it("formata preço em real brasileiro", () => {
    expect(brl(1500)).toMatch(/^R\$\s*1\.500,00$/);
    expect(brl(3899)).toMatch(/^R\$\s*3\.899,00$/);
    expect(brl(0)).toMatch(/^R\$\s*0,00$/);
  });
});

describe("qtdUnidade", () => {
  it("retorna string de quantidade e unidade", () => {
    expect(qtdUnidade(2, "kg")).toBe("2 kg");
    expect(qtdUnidade(1, "unidade")).toBe("1 unidade");
  });
});
