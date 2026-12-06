import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { ProdutoCard } from "../produto-card";
import type { Produto } from "@/lib/produtos";

const produto: Produto = {
  id: "ps5-slim",
  nome: "PlayStation 5 Slim",
  categoria: "Games",
  preco: 3899,
  unidade: "unidade",
  passo: 1,
  estoque: 12,
  emoji: "🎮",
  tons: ["#1A1A2E", "#16213E"],
  resumo: "Console Sony com leitor de disco e 1 TB",
  descricao: "Console Sony com leitor de disco Ultra HD Blu-ray, SSD de 1 TB.",
  destaque: true,
};

describe("ProdutoCard", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renderiza nome, preço e categoria", () => {
    render(<ProdutoCard produto={produto} />);
    expect(screen.getByText("PlayStation 5 Slim")).toBeInTheDocument();
    expect(screen.getByText("R$ 3.899,00")).toBeInTheDocument();
    expect(screen.getByText("Games")).toBeInTheDocument();
  });

  it("mostra badge 'Mais vendido' quando destaque", () => {
    render(<ProdutoCard produto={produto} />);
    expect(screen.getByText("★ Mais vendido")).toBeInTheDocument();
  });

  it("chama onAdd ao clicar no botão de adicionar", () => {
    const onAdd = vi.fn();
    render(<ProdutoCard produto={produto} onAdd={onAdd} />);
    const btn = screen.getByLabelText(/adicionar playstation 5 slim/i);
    fireEvent.click(btn);
    expect(onAdd).toHaveBeenCalledWith(produto);
  });

  it("é um link para a página do produto", () => {
    render(<ProdutoCard produto={produto} />);
    const link = screen.getByRole("link", { name: /playstation 5 slim/i });
    expect(link).toHaveAttribute("href", "/produto/?id=ps5-slim");
  });
});
