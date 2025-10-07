import { createFileRoute } from "@tanstack/react-router";
import { FinanceTable, type FinanceEntry } from "../components/FinanceTable";

const transacoesData: FinanceEntry[] = [
  {
    id: 1,
    descricao: "Água",
    empresa: "SAE",
    tipo: "recorrente",
    vencimento: "10/10/2025",
    valor: "R$ 140,00",
  },
  {
    id: 2,
    descricao: "Internet Fibra",
    empresa: "Telecom",
    tipo: "recorrente",
    vencimento: "15/10/2025",
    valor: "R$ 120,00",
  },
  {
    id: 3,
    descricao: "Notebook",
    empresa: "TechStore",
    tipo: "parcelado",
    parcela: 3,
    totalParcelas: 12,
    vencimento: "20/10/2025",
    valor: "R$ 450,00",
  },
  {
    id: 4,
    descricao: "Supermercado",
    empresa: "Mercado ABC",
    tipo: "avulso",
    vencimento: "05/10/2025",
    valor: "R$ 320,00",
  },
];

export const Route = createFileRoute("/transacoes")({
  component: Transacoes,
});

function Transacoes() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Transações</h1>
          <p className="mt-2 text-sm text-gray-600">
            Gerencie todas as suas transações financeiras
          </p>
        </div>
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700">
          + Nova Transação
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <select className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option>Todos os tipos</option>
          <option>Recorrente</option>
          <option>Parcelado</option>
          <option>Avulso</option>
        </select>
        <input
          type="text"
          placeholder="Buscar transação..."
          className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm text-gray-700 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Transactions Table */}
      <FinanceTable data={transacoesData} />
    </div>
  );
}
