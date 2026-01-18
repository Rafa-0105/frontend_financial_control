import TransactionList from "@/components/transactions/TransactionList";
import CreateTransactionDialog from "@/components/transactions/CreateTransactionDialog";
import { PlusIcon } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

export default function TransactionsPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 space-y-8">
      <div className="flex items-center justify-between">
        <div>
           <h2 className="text-3xl font-bold tracking-tight dark:text-white">Transações</h2>
           <p className="text-muted-foreground dark:text-slate-400">Gerencie suas receitas e despesas.</p>
        </div>
        <div className="flex items-center space-x-2">
           <CreateTransactionDialog />
        </div>
      </div>

      <Suspense fallback={<div className="p-8 text-center text-slate-500">Carregando transações...</div>}>
        <TransactionList />
      </Suspense>
    </div>
  );
}
