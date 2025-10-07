import { createFileRoute } from "@tanstack/react-router";
import { FinanceTable, type FinanceEntry } from "../components/FinanceTable";

const sampleData: FinanceEntry[] = [
  {
    id: 1,
    descricao: "Água",
    empresa: "SAE",
    tipo: "recorrente",
    vencimento: "10/10/2025",
    valor: "R$ 140,00",
  },
];

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-2 text-sm text-gray-600">
          Visão geral das suas transações financeiras
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Receitas
              </p>
              <p className="mt-2 text-2xl font-bold text-green-600">
                R$ 5.240,00
              </p>
            </div>
            <div className="rounded-full bg-green-100 p-3 text-2xl">💰</div>
          </div>
        </div>

        <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Despesas
              </p>
              <p className="mt-2 text-2xl font-bold text-red-600">
                R$ 3.180,00
              </p>
            </div>
            <div className="rounded-full bg-red-100 p-3 text-2xl">📉</div>
          </div>
        </div>

        <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Saldo
              </p>
              <p className="mt-2 text-2xl font-bold text-blue-600">
                R$ 2.060,00
              </p>
            </div>
            <div className="rounded-full bg-blue-100 p-3 text-2xl">💵</div>
          </div>
        </div>

        <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Transações
              </p>
              <p className="mt-2 text-2xl font-bold text-gray-900">
                127
              </p>
            </div>
            <div className="rounded-full bg-purple-100 p-3 text-2xl">📊</div>
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <h2 className="mb-4 text-xl font-semibold text-gray-900">
          Transações Recentes
        </h2>
        <FinanceTable data={sampleData} />
      </div>
    </div>
  );
}
