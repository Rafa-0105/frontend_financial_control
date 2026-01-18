import SummaryCards from "@/components/dashboard/SummaryCards";
import Link from "next/link";
import { PlusIcon } from "lucide-react";
import FinancialCharts from "@/components/reports/FinancialCharts";
import TransactionList from "@/components/transactions/TransactionList";

export default function DashboardPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight dark:text-white">Dashboard</h2>
        <div className="flex items-center space-x-2">
          <Link
             href="/transactions"
             className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-slate-900 text-white hover:bg-slate-900/90 h-10 px-4 py-2 dark:bg-emerald-600 dark:hover:bg-emerald-700"
          >
            <PlusIcon className="mr-2 h-4 w-4" />
            Nova Transação
          </Link>
        </div>
      </div>
      
      <SummaryCards />
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
        <div className="col-span-4 rounded-xl border bg-white text-slate-900 shadow-sm p-6 dark:bg-slate-900 dark:border-slate-800 dark:text-white">
            <h3 className="font-semibold leading-none tracking-tight mb-4">Visão Geral</h3>
            <div className="h-[300px]">
                <FinancialCharts />
            </div>
        </div>
        <div className="col-span-3 rounded-xl border bg-white text-slate-900 shadow-sm p-6 dark:bg-slate-900 dark:border-slate-800 dark:text-white">
            <h3 className="font-semibold leading-none tracking-tight mb-4">Últimas Transações</h3>
             <div className="h-[300px] overflow-auto">
                <TransactionList />
            </div>
        </div>
      </div>
    </div>
  );
}
