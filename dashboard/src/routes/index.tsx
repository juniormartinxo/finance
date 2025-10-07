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
  return <FinanceTable data={sampleData} />;
}
