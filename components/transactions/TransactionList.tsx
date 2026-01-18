import { formatCurrency } from "@/lib/utils";
import { transactionService } from "@/services/transactionService";
import EditTransactionDialog from "./EditTransactionDialog";

export default async function TransactionList() {
  const transactions = await transactionService.getTransactions();

  return (
    <div className="rounded-md border bg-white shadow-sm dark:bg-slate-950 dark:border-slate-800">
      <div className="p-4 border-b dark:border-slate-800">
        <h3 className="font-bold text-slate-900 dark:text-white">Lista de Despesas</h3>
      </div>
      <div className="relative w-full overflow-auto">
        <table className="w-full caption-bottom text-sm border-collapse">
          <thead className="bg-slate-50 border-b dark:bg-slate-900 dark:border-slate-800">
            <tr className="transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
              <th className="h-12 px-4 text-left align-middle font-bold text-slate-900 dark:text-white">Descrição</th>
              <th className="h-12 px-4 text-right align-middle font-bold text-slate-900 dark:text-white">Total Anual</th>
              <th className="h-12 px-4 text-center align-middle font-bold text-slate-900 w-20 dark:text-white">Ações</th>
            </tr>
          </thead>
          <tbody className="[&_tr:last-child]:border-0">
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="border-b transition-colors hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900/50">
                <td className="p-4 align-middle font-semibold text-slate-900 dark:text-slate-200">
                    <div className="flex items-center gap-2">
                        {transaction.despesa}
                    </div>
                </td>
                <td className="p-4 align-middle text-right font-bold text-red-600 dark:text-red-400">
                  {formatCurrency(transaction.annual_total)}
                </td>
                <td className="p-4 align-middle text-center">
                    <EditTransactionDialog transaction={transaction} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
