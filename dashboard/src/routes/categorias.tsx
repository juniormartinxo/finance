import { createFileRoute } from "@tanstack/react-router";

interface Category {
  id: number;
  nome: string;
  tipo: "receita" | "despesa";
  icone: string;
  cor: string;
  total: string;
  transacoes: number;
}

const categoriesData: Category[] = [
  {
    id: 1,
    nome: "Alimentação",
    tipo: "despesa",
    icone: "🍔",
    cor: "bg-red-100 text-red-700",
    total: "R$ 850,00",
    transacoes: 23,
  },
  {
    id: 2,
    nome: "Transporte",
    tipo: "despesa",
    icone: "🚗",
    cor: "bg-orange-100 text-orange-700",
    total: "R$ 420,00",
    transacoes: 15,
  },
  {
    id: 3,
    nome: "Salário",
    tipo: "receita",
    icone: "💼",
    cor: "bg-green-100 text-green-700",
    total: "R$ 5.000,00",
    transacoes: 1,
  },
  {
    id: 4,
    nome: "Moradia",
    tipo: "despesa",
    icone: "🏠",
    cor: "bg-blue-100 text-blue-700",
    total: "R$ 1.200,00",
    transacoes: 3,
  },
  {
    id: 5,
    nome: "Entretenimento",
    tipo: "despesa",
    icone: "🎮",
    cor: "bg-purple-100 text-purple-700",
    total: "R$ 340,00",
    transacoes: 8,
  },
  {
    id: 6,
    nome: "Freelance",
    tipo: "receita",
    icone: "💻",
    cor: "bg-teal-100 text-teal-700",
    total: "R$ 1.200,00",
    transacoes: 4,
  },
];

export const Route = createFileRoute("/categorias")({
  component: Categorias,
});

function Categorias() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Categorias</h1>
          <p className="mt-2 text-sm text-gray-600">
            Organize suas transações por categorias
          </p>
        </div>
        <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-blue-700">
          + Nova Categoria
        </button>
      </div>

      {/* Stats */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Categorias de Receita
              </p>
              <p className="mt-2 text-3xl font-bold text-green-600">2</p>
            </div>
            <div className="text-4xl">📈</div>
          </div>
        </div>
        <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">
                Categorias de Despesa
              </p>
              <p className="mt-2 text-3xl font-bold text-red-600">4</p>
            </div>
            <div className="text-4xl">📉</div>
          </div>
        </div>
      </div>

      {/* Categories Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categoriesData.map((category) => (
          <div
            key={category.id}
            className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-gray-200 transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-lg ${category.cor} text-2xl`}
                >
                  {category.icone}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {category.nome}
                  </h3>
                  <p className="text-sm text-gray-500">
                    {category.tipo === "receita" ? "Receita" : "Despesa"}
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-4 border-t border-gray-100 pt-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-gray-500">Total</p>
                  <p className="text-lg font-bold text-gray-900">
                    {category.total}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-500">Transações</p>
                  <p className="text-lg font-semibold text-gray-700">
                    {category.transacoes}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
