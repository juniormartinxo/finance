import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/relatorios")({
  component: Relatorios,
});

function Relatorios() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Relatórios</h1>
        <p className="mt-2 text-sm text-gray-600">
          Análises e insights sobre suas finanças
        </p>
      </div>

      {/* Period Selector */}
      <div className="flex items-center space-x-3">
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm">
          Este mês
        </button>
        <button className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm ring-1 ring-gray-300 hover:bg-gray-50">
          Últimos 3 meses
        </button>
        <button className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm ring-1 ring-gray-300 hover:bg-gray-50">
          Este ano
        </button>
        <button className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm ring-1 ring-gray-300 hover:bg-gray-50">
          Personalizado
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-6 sm:grid-cols-3">
        <div className="rounded-lg bg-gradient-to-br from-green-500 to-green-600 p-6 text-white shadow-lg">
          <p className="text-sm font-medium opacity-90">Total de Receitas</p>
          <p className="mt-2 text-3xl font-bold">R$ 15.720,00</p>
          <p className="mt-2 text-sm opacity-75">↑ 12% vs mês anterior</p>
        </div>
        <div className="rounded-lg bg-gradient-to-br from-red-500 to-red-600 p-6 text-white shadow-lg">
          <p className="text-sm font-medium opacity-90">Total de Despesas</p>
          <p className="mt-2 text-3xl font-bold">R$ 9.540,00</p>
          <p className="mt-2 text-sm opacity-75">↓ 5% vs mês anterior</p>
        </div>
        <div className="rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 p-6 text-white shadow-lg">
          <p className="text-sm font-medium opacity-90">Saldo Final</p>
          <p className="mt-2 text-3xl font-bold">R$ 6.180,00</p>
          <p className="mt-2 text-sm opacity-75">↑ 23% vs mês anterior</p>
        </div>
      </div>

      {/* Charts Placeholder */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Receitas vs Despesas
          </h3>
          <div className="mt-4 flex h-64 items-center justify-center rounded-lg bg-gray-50">
            <p className="text-gray-500">Gráfico de barras (em breve)</p>
          </div>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Despesas por Categoria
          </h3>
          <div className="mt-4 flex h-64 items-center justify-center rounded-lg bg-gray-50">
            <p className="text-gray-500">Gráfico de pizza (em breve)</p>
          </div>
        </div>
      </div>

      {/* Top Categories */}
      <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-200">
        <h3 className="text-lg font-semibold text-gray-900">
          Maiores Gastos por Categoria
        </h3>
        <div className="mt-4 space-y-4">
          {[
            { name: "Moradia", value: 1200, percent: 38, color: "bg-blue-500" },
            { name: "Alimentação", value: 850, percent: 27, color: "bg-red-500" },
            { name: "Transporte", value: 420, percent: 13, color: "bg-orange-500" },
            { name: "Entretenimento", value: 340, percent: 11, color: "bg-purple-500" },
            { name: "Outros", value: 350, percent: 11, color: "bg-gray-500" },
          ].map((category) => (
            <div key={category.name}>
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-gray-700">
                  {category.name}
                </span>
                <span className="text-gray-900">
                  R$ {category.value.toFixed(2)} ({category.percent}%)
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                <div
                  className={`h-full ${category.color}`}
                  style={{ width: `${category.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
