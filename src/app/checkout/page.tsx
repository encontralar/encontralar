"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import {
  ChevronLeft,
  QrCode,
  FileText,
  Banknote,
  CheckCircle2,
  Copy,
  MapPin,
  User,
  CalendarDays,
  ShieldCheck,
  AlertCircle,
  Truck,
  RefreshCw,
  ArrowRight,
} from "lucide-react";
import { carrinhoStore, resumo, limpar } from "@/lib/carrinho";
import { criarPedido, type Pagamento, type Pedido } from "@/lib/pedidos";
import { brl } from "@/lib/format";
import { TENANT } from "@/lib/tenant";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { QrIlustrativo } from "@/components/ui/qr-ilustrativo";

const PAGAMENTOS: { id: Pagamento; icon: typeof QrCode; detalhe: string }[] = [
  { id: "Pix", icon: QrCode, detalhe: "Aprovação na hora" },
  { id: "Boleto", icon: FileText, detalhe: "Para empresas, 7 dias" },
  { id: "Na entrega", icon: Banknote, detalhe: "Dinheiro ou cartão" },
];

function proximosDias() {
  const nomes = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  return Array.from({ length: 5 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return {
      chave: d.toISOString().slice(0, 10),
      dia: nomes[d.getDay()],
      num: d.getDate(),
      domingo: d.getDay() === 0,
    };
  }).filter((d) => !d.domingo);
}

const campo =
  "w-full bg-creme border border-linha rounded-xl px-3.5 py-3 text-sm focus:outline-none focus:border-coral-600 focus:ring-2 focus:ring-coral-100";

const STEPS = [
  { id: "dados", label: "Seus dados", icon: User },
  { id: "entrega", label: "Entrega", icon: Truck },
  { id: "pagamento", label: "Pagamento", icon: ShieldCheck },
];

export default function Checkout() {
  const carrinho = carrinhoStore.use();
  const [cupom, setCupom] = useState("");
  const r = resumo(carrinho, cupom);
  const dias = proximosDias();
  const [dia, setDia] = useState(dias[0]?.chave);
  const [turno, setTurno] = useState<"Manhã" | "Tarde">("Manhã");
  const [pagamento, setPagamento] = useState<Pagamento>("Pix");
  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [endereco, setEndereco] = useState("");
  const [bairro, setBairro] = useState("");
  const [step, setStep] = useState<"dados" | "entrega" | "pagamento" | "sucesso">("dados");
  const [erros, setErros] = useState<Record<string, string>>({});
  const [feito, setFeito] = useState<Pedido | null>(null);

  if (feito) {
    return (
      <main className="px-4 py-10 max-w-lg mx-auto w-full">
        <div className="bg-white rounded-3xl border border-linha p-6 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-coral-100 text-coral-700 flex items-center justify-center">
            <CheckCircle2 size={36} />
          </div>
          <h1 className="text-2xl font-black mt-4">Pedido #{feito.numero} recebido!</h1>
          <p className="text-sm text-cinza mt-1">
            Obrigado! O EncontraLar já está separando sua compra.
          </p>
          {feito.pagamento === "Pix" && (
            <div className="mt-6 bg-creme rounded-2xl p-5">
              <p className="text-sm font-bold">Pague {brl(feito.total)} com Pix</p>
              <QrIlustrativo semente={feito.numero} className="w-40 h-40 mx-auto mt-3 rounded-xl shadow-sm" />
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(TENANT.pix);
                  toast("Chave Pix copiada");
                }}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-coral-700"
              >
                <Copy size={15} /> Copiar código Pix
              </button>
            </div>
          )}
          <div className="mt-6 grid gap-2">
            <Link href="/pedidos/" className="bg-confianca-900 text-coral-400 font-bold text-sm px-5 py-3 rounded-xl">
              Acompanhar pedido
            </Link>
            <Link href="/" className="text-sm font-semibold text-coral-700 py-2">
              Voltar ao início
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (r.itens.length === 0) {
    return (
      <main className="px-4 py-20 text-center">
        <p className="text-sm text-cinza">Sua sacola está vazia.</p>
        <Link href="/produtos/" className="inline-flex mt-4 bg-confianca-900 text-coral-400 font-bold text-sm px-5 py-3 rounded-xl">
          Ver produtos
        </Link>
      </main>
    );
  }

  const stepIndex = STEPS.findIndex((s) => s.id === step);
  const stepAtual = STEPS[stepIndex];

  const validarDados = () => {
    const e: Record<string, string> = {};
    if (!nome.trim()) e.nome = "Informe seu nome";
    if (!telefone.trim()) e.telefone = "Informe seu WhatsApp";
    setErros(e);
    return Object.keys(e).length === 0;
  };

  const validarEntrega = () => {
    const e: Record<string, string> = {};
    if (!endereco.trim()) e.endereco = "Informe seu endereço";
    if (!bairro.trim()) e.bairro = "Informe seu bairro";
    if (!dia) e.dia = "Escolha a data";
    if (!turno) e.turno = "Escolha o turno";
    setErros(e);
    return Object.keys(e).length === 0;
  };

  return (
    <main className="px-4 sm:px-6 lg:px-12 py-6 pb-10">
      {/* Progress indicator */}
      <div className="mb-6">
        <div className="flex items-center justify-between">
          {STEPS.map((s, i) => {
            const concluido = i < stepIndex;
            const ativo = i === stepIndex;
            return (
              <div key={s.id} className="flex flex-col items-center gap-2">
                <div
                  className={clsx(
                    "w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all",
                    concluido
                      ? "bg-mata text-coral-700 border border-vermelho-700/50"
                      : ativo
                      ? "bg-coral-700 text-white shadow-lg shadow-coral-700/30"
                      : "bg-creme text-cinza border border-linha"
                  )}
                >
                  <s.icon size={18} strokeWidth={2} />
                </div>
                <span
                  className={clsx(
                    "text-xs font-semibold leading-tight",
                    concluido ? "text-coral-700" : ativo ? "text-coral-700" : "text-cinza"
                  )}
                >
                  {s.label}
                </span>
                {i < STEPS.length - 1 && (
                  <div
                    className={clsx(
                      "h-1 w-8 flex items-center",
                      concluido ? "bg-coral-700" : "bg-linha"
                    )}
                  />
                )}
              </div>
            );
          })}
        </div>
        <p className="text-xs text-cinza mt-2 text-center">
          {stepAtual.label} • {stepIndex + 1} de {STEPS.length}
        </p>
      </div>

      <Link href="/carrinho/" className="flex items-center gap-1 text-sm font-semibold text-cinza hover:text-coral-700 mb-4">
        <ChevronLeft size={18} /> Sacola
      </Link>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {step === "dados" ? (
          <>
            <div className="lg:col-span-8 space-y-4">
              <section className="bg-white rounded-2xl border border-linha p-5">
                <h2 className="text-sm font-bold flex items-center gap-2 mb-4">
                  <User size={17} className="text-coral-600" /> Seus dados
                </h2>
                <p className="text-xs text-cinza mb-4">
                  Sem cadastro obrigatório. Compra como visitante e acompanhe pelo WhatsApp.
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  <label className="block text-xs font-semibold text-cinza space-y-1.5">
                    Nome ou empresa <span className="text-alerta">*</span>
                    <input
                      className={clsx(campo, erros.nome && "border-alerta focus:border-alerta focus:ring-alerta/20")}
                      value={nome}
                      onChange={(e) => {
                        setNome(e.target.value);
                        if (erros.nome) setErros({ ...erros, nome: "" });
                      }}
                    />
                    {erros.nome && <span className="text-xs text-alerta mt-1">{erros.nome}</span>}
                  </label>
                  <label className="block text-xs font-semibold text-cinza space-y-1.5">
                    WhatsApp <span className="text-alerta">*</span>
                    <input
                      className={clsx(campo, erros.telefone && "border-alerta focus:border-alerta focus:ring-alerta/20")}
                      value={telefone}
                      onChange={(e) => {
                        setTelefone(e.target.value);
                        if (erros.telefone) setErros({ ...erros, telefone: "" });
                      }}
                    />
                    {erros.telefone && <span className="text-xs text-alerta mt-1">{erros.telefone}</span>}
                  </label>
                </div>
              </section>

              <div className="mt-6">
                <Button
                  variant="gold"
                  size="lg"
                  fullWidth
                  onClick={() => {
                    if (validarDados()) setStep("entrega");
                  }}
                >
                  Continuar para entrega <ArrowRight size={18} />
                </Button>
              </div>
            </div>

            <aside className="lg:col-span-4 bg-white rounded-2xl border border-linha p-5 lg:sticky lg:top-20">
              <ResumoPedido r={r} cupom={cupom} setCupom={setCupom} />
            </aside>
          </>
        ) : step === "entrega" ? (
          <>
            <div className="lg:col-span-8 space-y-4">
              <section className="bg-white rounded-2xl border border-linha p-5">
                <h2 className="text-sm font-bold flex items-center gap-2 mb-4">
                  <MapPin size={17} className="text-coral-600" /> Entrega
                </h2>
                <div className="grid sm:grid-cols-3 gap-3">
                  <label className="block sm:col-span-2 text-xs font-semibold text-cinza space-y-1.5">
                    Endereço <span className="text-alerta">*</span>
                    <input
                      className={clsx(campo, erros.endereco && "border-alerta focus:border-alerta focus:ring-alerta/20")}
                      value={endereco}
                      onChange={(e) => {
                        setEndereco(e.target.value);
                        if (erros.endereco) setErros({ ...erros, endereco: "" });
                      }}
                    />
                    {erros.endereco && <span className="text-xs text-alerta mt-1">{erros.endereco}</span>}
                  </label>
                  <label className="block text-xs font-semibold text-cinza space-y-1.5">
                    Bairro <span className="text-alerta">*</span>
                    <input
                      className={clsx(campo, erros.bairro && "border-alerta focus:border-alerta focus:ring-alerta/20")}
                      value={bairro}
                      onChange={(e) => {
                        setBairro(e.target.value);
                        if (erros.bairro) setErros({ ...erros, bairro: "" });
                      }}
                    />
                    {erros.bairro && <span className="text-xs text-alerta mt-1">{erros.bairro}</span>}
                  </label>
                </div>
                <h3 className="text-xs font-semibold text-cinza mt-5 mb-2 flex items-center gap-1.5">
                  <CalendarDays size={15} /> Dia e turno
                </h3>
                <div className="flex gap-2 overflow-x-auto no-scrollbar">
                  {dias.map((d) => (
                    <button
                      key={d.chave}
                      onClick={() => setDia(d.chave)}
                      className={clsx(
                        "w-16 shrink-0 rounded-xl border py-2 text-center transition-all",
                        dia === d.chave
                          ? "bg-coral-700 border-coral-700 text-white"
                          : "bg-white border-linha text-tinta hover:border-coral-200"
                      )}
                    >
                      <span
                        className={clsx(
                          "block text-[11px] uppercase font-semibold",
                          dia === d.chave ? "text-coral-400" : "text-cinza"
                        )}
                      >
                        {d.dia}
                      </span>
                      <span className="block text-lg font-black">{d.num}</span>
                    </button>
                  ))}
                  <div className="flex gap-2 ml-2">
                    {["Manhã", "Tarde"].map((t) => (
                      <button
                        key={t}
                        onClick={() => setTurno(t)}
                        className={clsx(
                          "px-4 rounded-xl border text-sm font-semibold",
                          turno === t
                            ? "bg-coral-700 border-coral-700 text-white"
                            : "bg-white border-linha text-cinza"
                        )}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                {erros.dia && <span className="text-xs text-alerta mt-2">{erros.dia}</span>}
                {erros.turno && <span className="text-xs text-alerta mt-2">{erros.turno}</span>}
              </section>

              <div className="mt-6 flex gap-2">
                <Button variant="ghost" size="lg" fullWidth onClick={() => setStep("dados")}>
                  <ArrowRight size={16} className="-ml-1 rotate-180" /> Voltar
                </Button>
                <Button
                  variant="gold"
                  size="lg"
                  fullWidth
                  onClick={() => {
                    if (validarEntrega()) setStep("pagamento");
                  }}
                >
                  Continuar para pagamento <ArrowRight size={18} />
                </Button>
              </div>
            </div>

            <aside className="lg:col-span-4 bg-white rounded-2xl border border-linha p-5 lg:sticky lg:top-20">
              <ResumoPedido r={r} cupom={cupom} setCupom={setCupom} />
            </aside>
          </>
        ) : (
          <>
            <div className="lg:col-span-8 space-y-4">
              <section className="bg-white rounded-2xl border border-linha p-5">
                <h2 className="text-sm font-bold flex items-center gap-2 mb-4">
                  <ShieldCheck size={17} className="text-coral-600" /> Pagamento
                </h2>
                <p className="text-xs text-cinza mb-4">
                  Conexão segura e criptografada. Seus dados estão protegidos.
                </p>
                <div className="grid sm:grid-cols-3 gap-2.5">
                  {PAGAMENTOS.map(({ id, icon: Icon, detalhe }) => (
                    <button
                      key={id}
                      onClick={() => setPagamento(id)}
                      className={clsx(
                        "text-left rounded-xl border p-3.5 transition-all",
                        pagamento === id
                          ? "border-coral-600 bg-coral-50 ring-2 ring-acai-100"
                          : "border-linha hover:border-coral-200"
                      )}
                    >
                      <Icon size={20} className={pagamento === id ? "text-coral-700" : "text-cinza"} />
                      <p className="text-sm font-bold mt-2">{id}</p>
                      <p className="text-xs text-cinza">{detalhe}</p>
                    </button>
                  ))}
                </div>
                {pagamento === "Pix" && (
                  <div className="mt-4 bg-creme rounded-xl p-4 border border-linha">
                    <div className="flex items-center gap-2 text-xs text-coral-700">
                      <QrCode size={14} className="text-coral-700" />
                      <span>Pagamento via Pix – aprovação na hora</span>
                    </div>
                  </div>
                )}
                {pagamento === "Na entrega" && (
                  <div className="mt-4 bg-creme rounded-xl p-4 border border-linha">
                    <div className="flex items-center gap-2 text-xs text-coral-700">
                      <Truck size={14} className="text-coral-700" />
                      <span>Pague ao receber – dinheiro ou cartão</span>
                    </div>
                  </div>
                )}
              </section>

              <div className="mt-6 flex gap-2">
                <Button variant="ghost" size="lg" fullWidth onClick={() => setStep("entrega")}>
                  <ArrowRight size={16} className="-ml-1 rotate-180" /> Voltar
                </Button>
                <Button
                  variant="gold"
                  size="lg"
                  fullWidth
                  onClick={() => {
                    const pedido = criarPedido({
                      cliente: nome,
                      bairro,
                      itens: r.itens.map((l) => `${l.produto.nome} × ${l.qtd}`).join(", "),
                      total: r.total,
                      canal: "Loja",
                      pagamento,
                    });
                    limpar();
                    setFeito(pedido);
                    window.scrollTo({ top: 0 });
                  }}
                >
                  Confirmar pedido · {brl(r.total)} <ArrowRight size={18} />
                </Button>
              </div>
              <p className="text-[11px] text-cinza text-center mt-2">
                Pedido mínimo {brl(TENANT.pedidoMinimo)}
              </p>
            </div>

            <aside className="lg:col-span-4 bg-white rounded-2xl border border-linha p-5 lg:sticky lg:top-20">
              <ResumoPedido r={r} cupom={cupom} setCupom={setCupom} />
            </aside>
          </>
        )}
      </div>
    </main>
  );
}

function ResumoPedido({ r, cupom, setCupom }: { r: any; cupom: string; setCupom: (v: string) => void }) {
  return (
    <>
      <h2 className="font-bold mb-3">Resumo da compra</h2>
      <ul className="space-y-2 text-sm">
        {r.itens.map(({ produto, qtd, total }: any) => (
          <li key={produto.id} className="flex justify-between gap-3">
            <span className="text-cinza">{qtd}× {produto.nome}</span>
            <span className="shrink-0">{brl(total)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-2">
        <input
          className="flex-1 bg-white border border-linha rounded-xl px-3.5 py-3 text-sm focus:outline-none focus:border-coral-600 focus:ring-2 focus:ring-coral-100"
          placeholder="Cupom (ex.: LAR10)"
          value={cupom}
          onChange={(e: any) => setCupom(e.target.value)}
        />
        <button
          onClick={() => {
            toast(cupom.toUpperCase() === "LAR10" ? "Cupom LAR10 aplicado!" : "Cupom inválido");
          }}
          className="px-4 py-3 rounded-xl bg-confianca-900 text-coral-400 font-bold shadow-sm hover:bg-coral-700 active:scale-95"
        >
          Aplicar
        </button>
      </div>
      <dl className="space-y-2 text-sm mt-4 pt-4 border-t border-linha">
        <div className="flex justify-between">
          <dt className="text-cinza">Subtotal</dt>
          <dd>{brl(r.subtotal)}</dd>
        </div>
        {r.desconto > 0 && (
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
      <div className="flex justify-between font-black text-lg mt-4 pt-4 border-t border-linha">
        <span>Total</span>
        <span className="text-coral-800">{brl(r.total)}</span>
      </div>
    </>
  );
}
