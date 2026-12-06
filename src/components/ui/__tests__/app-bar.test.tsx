import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { AppBar } from "../app-bar";
import { TENANT } from "@/lib/tenant";

vi.mock("@/lib/carrinho", () => ({
  carrinhoStore: { use: vi.fn(() => ({ quantidade: 0 })) },
  resumo: vi.fn(() => ({ quantidade: 0 })),
}));

vi.mock("@/lib/tenant", () => ({
  TENANT: { nomeCurto: "EncontraLar", endereco: "Encontralar · Brasil", freteGratisAcima: 299, prazoEntrega: "até 3 dias úteis" },
  linkWhatsApp: vi.fn(() => "https://wa.me/5511999999999?text=teste"),
}));

describe("AppBar", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renderiza marca e nome da loja", () => {
    render(<AppBar />);
    expect(screen.getByText("EncontraLar")).toBeInTheDocument();
  });

  it("renderiza link do carrinho com sacola", () => {
    render(<AppBar />);
    expect(screen.getByText("Sacola")).toBeInTheDocument();
  });

  it("renderiza ícone do WhatsApp", () => {
    render(<AppBar />);
    expect(screen.getByLabelText("WhatsApp")).toBeInTheDocument();
  });

  it("renderiza link do painel do sítio", () => {
    render(<AppBar />);
    expect(screen.getByText("Painel do sítio")).toBeInTheDocument();
  });

  it("tem navegação para Início, Produtos, Games, Pedidos", () => {
    render(<AppBar />);
    expect(screen.getByRole("link", { name: /início/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /produtos/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /games/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /pedidos/i })).toBeInTheDocument();
  });
});
