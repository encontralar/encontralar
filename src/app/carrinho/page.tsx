"use client";

import Link from "next/link";
import { useState } from "react";
import { Trash2, Truck, ShoppingBag, ArrowRight, ShieldCheck, RefreshCw, Tag } from "lucide-react";
import { carrinhoStore, resumo, alterar, limpar } from "@/lib/carrinho";
import { brl } from "@/lib/format";
import { TENANT } from "@/lib/tenant";
import { ProdutoArte } from "@/components/ui/produto-arte";
import { Quantidade } from "@/components/ui/quantidade";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/toast";

export default function Carrinho() {
  const r = resumo(carrinhoStore.use());
  const falta = TENANT.freteGratisAcima - r.subtotal;
  const [aplicandoCupom, setAplicandoCupom] = useState(false);
  const [cupom, setCupom] = useState("");

  if (r.itens.length === 0) {
    return (
      <main className="px-4 py-20 text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-coral-50 text-coral-600 flex items-center justify-center">
          <ShoppingBag size={36} />
        </div>
        <h1 className="text-xl font-black mt-4">Sua sacola está vazia</h1>
        <p className="text-sm text-cinza mt-1">Que tal começar pelo açaí batido hoje?</p>
        <Link href="/produtos/" className="inline-flex mt-6 bg-confianca-900 text-coral-400 font-bold text-sm px-5 py-3 rounded-xl">
          Ver produtos
        </Link>
      </main>
    );
  }

  const progresso = Math.min(100, (r.subtotal / TENANT.freteGratisAcima) * 100);
  const jaTemFreteGratis = falta <= 0;

  return (
    <main className="px-4 sm:px-6 lg:px-12 py-6">
      <h1 className="text-2xl font-black mb-5">Sacola</h1>
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-3">
          {/* Frete grátis progress */}
          <div className="bg-white rounded-2xl border border-linha p-5">
            <div className="flex items-center gap-2 text-sm mb-3">
              <Truck size={18} className="text-coral-600" />
              {jaTemFreteGratis ? (
                <span className="font-bold text-coral-700 flex items-center gap-1">
                  <ShieldCheck size={14} className="text-coral-700" /> Você ganhou frete grátis!
                </span>
              ) : (
                <>
                  <span>Faltam <b className="text-coral-700">{brl(falta)}</b> para o frete grátis</span>
                </>
              )}
            </div>
            <div className="h-2.5 bg-coral-50 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-coral-600 to-coral-400 rounded-full transition-all duration-500"
                style={{ width: `${progresso}%` }}
              />
            </div>
            {jaTemFreteGratis && (
              <p className="text-xs text-coral-700 font-semibold mt-2 text-center">
                Frete grátis ativado! 🎉
              </p>
            )}
          </div>

          {/* Cupom no carrinho */}
          <div className="bg-creme rounded-2xl border border-linha p-4">
            <div className="flex gap-2">
              <input
                className="flex-1 bg-white border border-linha rounded-xl px-3.5 py-3 text-sm focus:outline-none focus:border-coral-600 focus:ring-2 focus:ring-coral-100"
                placeholder="Cupom (ex.: LAR10)"
                value={cupom}
                onChange={(e) => setCupom(e.target.value)}
              />
              <button
                onClick={() => {
                  setAplicandoCupom(true);
                  toast(cupom.toUpperCase() === "LAR10" ? "Cupom LAR10 aplicado!" : "Cupom inválido");
                  setAplicandoCupom(false);
                }}
                disabled={aplicandoCupom}
                className="bg-confianca-900 text-coral-400 font-bold rounded-xl shadow-sm hover:bg-coral-700 active:scale-95 disabled:opacity-50 px-4 py-3 text-sm font-semibold transition-all"
              >
                {aplicandoCupom ? <RefreshCw size={16} className="mr-1" /> : "Aplicar"}
              </button>
            </div>
            {cupom && cupom.toUpperCase() !== "LAR10" && (
              <p className="text-xs text-alerta mt-2 flex items-center gap-1">
                <RefreshCw size={12} className="text-alerta" /> Cupom não reconhecido.
              </p>
            )}
          </div>

          {r.itens.map(({ produto, qtd, total }) => (
            <div key={produto.id} className="bg-white rounded-2xl border border-linha p-3 flex items-center gap-3.5">
              <ProdutoArte produto={produto} mini className="w-20 h-20 rounded-xl shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm leading-snug">{produto.nome}</p>
                <p className="text-xs text-cinza">{brl(produto.preco)} / {produto.unidade}</p>
                {produto.estoque < 5 && (
                  <span className="text-xs text-alerta font-bold mt-1">
                    Últimas {produto.estoque} unidades
                  </span>
                )}
                <div className="mt-2 sm:hidden"><Quantidade valor={qtd} onChange={(v) => alterar(produto.id, v)} /></div>
              </div>
              <div className="hidden sm:block"><Quantidade valor={qtd} onChange={(v) => alterar(produto.id, v)} /></div>
              <div className="text-right w-24 shrink-0">
                <p className="font-black">{brl(total)}</p>
                <button onClick={() => alterar(produto.id, 0)} className="text-xs text-cinza hover:text-alerta inline-flex items-center gap-1 mt-1">
                  <Trash2 size={13} /> Remover
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="lg:col-span-4 bg-white rounded-2xl border border-linha p-5 lg:sticky lg:top-20">
          <h2 className="font-bold mb-3">Resumo da compra</h2>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-cinza">Subtotal ({r.quantidade} itens)</dt>
              <dd>{brl(r.subtotal)}</dd>
            </div>
            {cupom && cupom.toUpperCase() === "LAR10" && (
              <div className="flex justify-between text-coral-700 font-semibold">
                <dt>Cupom LAR10 (−10%)</dt>
                <dd>− {brl(r.desconto)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-cinza">Entrega</dt>
              <dd>{r.frete ? brl(r.frete) : <span className="text-coral-700 font-bold">Grátis</span>}</dd>
            </div>
          </dl>
          <div className="bg-white rounded-xl border border-linha p-3 mb-4">
            <div className="flex items-center gap-2 text-xs text-cinza">
              <ShieldCheck size={14} className="text-coral-600" />
              <span>Pagamento seguro e criptografado</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-cinza mt-1">
              <Tag size={14} className="text-coral-600" />
              <span>Devolução facilitada em até 30 dias</span>
            </div>
          </div>
          <div className="flex justify-between font-black text-lg mt-4 pt-4 border-t border-linha">
            <span>Total</span>
            <span className="text-coral-800">{brl(r.total)}</span>
          </div>
          <Link
            href="/checkout/"
            className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-coral-400 hover:bg-coral-500 text-coral-600 font-bold px-5 py-3.5 rounded-xl shadow-lg shadow-coral-400/25 transition-all active:scale-95"
          >
            Finalizar pedido <ArrowRight size={18} />
          </Link>
          <Link href="/produtos/" className="mt-2 w-full inline-flex justify-center text-sm font-semibold text-coral-700 py-2">
            Continuar comprando
          </Link>
          <button
            onClick={() => {
              limpar();
              toast("Carrinho esvaziado");
            }}
            className="mt-3 w-full inline-flex justify-center text-sm text-cinza hover:text-alerta py-2"
          >
            Esvaziar sacola
          </button>
        </aside>
      </div>
    </main>
  );
}
