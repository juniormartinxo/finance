import "./App.css";
import { FinanceTable, type FinanceEntry } from "./components/FinanceTable";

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

function App() {
  return <FinanceTable data={sampleData} />;
}

export default App;
