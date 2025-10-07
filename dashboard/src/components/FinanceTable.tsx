import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
  type ColumnDef,
} from "@tanstack/react-table";

export interface FinanceEntry {
  id: number;
  descricao: string;
  empresa: string;
  tipo: "recorrente" | "parcelado" | "avulso";
  parcela?: number;
  totalParcelas?: number;
  vencimento: string;
  valor: string;
}

const columnHelper = createColumnHelper<FinanceEntry>();

const getTipoBadgeColor = (tipo: FinanceEntry["tipo"]) => {
  const colors = {
    recorrente: "bg-blue-100 text-blue-700 border-blue-200",
    parcelado: "bg-purple-100 text-purple-700 border-purple-200",
    avulso: "bg-green-100 text-green-700 border-green-200",
  };
  return colors[tipo] || "bg-gray-100 text-gray-700 border-gray-200";
};

const columns: ColumnDef<FinanceEntry, any>[] = [
  columnHelper.accessor("id", {
    header: "#",
    cell: (info) => (
      <span className="font-medium text-gray-500">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor("descricao", {
    header: "Descrição",
    cell: (info) => (
      <span className="font-medium text-gray-900">{info.getValue()}</span>
    ),
  }),
  columnHelper.accessor("empresa", {
    header: "Empresa",
    cell: (info) => <span className="text-gray-600">{info.getValue()}</span>,
  }),
  columnHelper.accessor("tipo", {
    header: "Tipo",
    cell: (info) => (
      <span
        className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${getTipoBadgeColor(info.getValue())}`}
      >
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("parcela", {
    header: "Parcela",
    cell: (info) => (
      <span className="text-gray-700">
        {info.getValue() ? `${info.getValue()}x` : "-"}
      </span>
    ),
  }),
  columnHelper.accessor("totalParcelas", {
    header: "Total de parcelas",
    cell: (info) => (
      <span className="text-gray-700">
        {info.getValue() ? `${info.getValue()}x` : "-"}
      </span>
    ),
  }),
  columnHelper.accessor("vencimento", {
    header: "Vencimento",
    cell: (info) => <span className="text-gray-700">{info.getValue()}</span>,
  }),
  columnHelper.accessor("valor", {
    header: "Valor",
    cell: (info) => (
      <span className="font-semibold text-gray-900">{info.getValue()}</span>
    ),
  }),
];

interface FinanceTableProps {
  data: FinanceEntry[];
  className?: string;
}

export function FinanceTable({ data, className = "" }: FinanceTableProps) {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="container border-2 border-dashed border-gray-200 p-4">
      <div>
        <h1>Lista</h1>
      </div>
      <div className={`w-full ${className}`.trim()}>
        <div className="overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <th
                        className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600"
                        key={header.id}
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                      </th>
                    ))}
                  </tr>
                ))}
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {table.getRowModel().rows.map((row) => (
                  <tr
                    key={row.id}
                    className="transition-colors hover:bg-gray-50"
                  >
                    {row.getVisibleCells().map((cell) => (
                      <td className="whitespace-nowrap px-6 py-4" key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {table.getRowModel().rows.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-sm text-gray-500">Nenhum dado disponível</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
