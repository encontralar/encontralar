export default function AdminPage() {
  return (
    <div className="min-h-screen bg-creme">
      <nav className="bg-noite text-white p-6">
        <h1 className="text-2xl font-bold">EncontraLar Admin</h1>
      </nav>
      <main className="p-6">
        <h2 className="text-xl font-bold mb-4">Painel do Lojista</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white p-6 rounded-xl border border-linha">
            <h3 className="text-sm font-bold text-cinza">Total de Pedidos</h3>
            <p className="text-2xl font-bold text-noite">0</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-linha">
            <h3 className="text-sm font-bold text-cinza">Faturamento</h3>
            <p className="text-2xl font-bold text-noite">R$ 0,00</p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-linha">
            <h3 className="text-sm font-bold text-cinza">Produtos Ativos</h3>
            <p className="text-2xl font-bold text-noite">0</p>
          </div>
        </div>
      </main>
    </div>
  );
}
