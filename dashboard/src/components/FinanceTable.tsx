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

const columns: ColumnDef<FinanceEntry, any>[] = [
  columnHelper.accessor("id", {
    header: "",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("descricao", {
    header: "Descrição",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("empresa", {
    header: "Empresa",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("tipo", {
    header: "Tipo",
    cell: (info) => (
      <span className="badge badge-soft badge-secondary">
        {info.getValue()}
      </span>
    ),
  }),
  columnHelper.accessor("parcela", {
    header: "Parcela",
    cell: (info) => info.getValue() ?? "",
  }),
  columnHelper.accessor("totalParcelas", {
    header: "Total de parcelas",
    cell: (info) => info.getValue() ?? "",
  }),
  columnHelper.accessor("vencimento", {
    header: "Vencimento",
    cell: (info) => info.getValue(),
  }),
  columnHelper.accessor("valor", {
    header: "Valor",
    cell: (info) => info.getValue(),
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
    <div className={`w-full p-4 ${className}`.trim()}>
      <table className="table table-lg table-zebra">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => (
                <td key={cell.id}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
        <tfoot>
          {table.getFooterGroups().map((footerGroup) => (
            <tr key={footerGroup.id}>
              {footerGroup.headers.map((header) => (
                <th key={header.id}>
                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                </th>
              ))}
            </tr>
          ))}
        </tfoot>
      </table>
    </div>
  );
}
