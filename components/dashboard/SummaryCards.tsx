import { formatCurrency } from "@/lib/utils";
import { transactionService } from "@/services/transactionService";
import { ArrowDownIcon, ArrowUpIcon, DollarSignIcon } from "lucide-react";

export default async function SummaryCards() {
  const summary = await transactionService.getSummary();

  return (
    <div className="grid gap-4 md:grid-cols-3">
      <Card
        title="Saldo Total"
        value={summary.totalBalance}
        icon={DollarSignIcon}
        className="bg-slate-900 text-white dark:bg-slate-800"
        labelClassName="text-slate-300"
      />
      <Card
        title="Entradas"
        value={summary.totalIncome}
        icon={ArrowUpIcon}
        iconClassName="text-emerald-500"
        className="bg-white dark:bg-slate-950"
      />
      <Card
        title="Saídas"
        value={summary.totalExpense}
        icon={ArrowDownIcon}
        iconClassName="text-red-500"
        className="bg-white dark:bg-slate-950"
      />
    </div>
  );
}

interface CardProps {
  title: string;
  value: number;
  icon: React.ElementType;
  className?: string;
  iconClassName?: string;
  labelClassName?: string;
}

function Card({ title, value, icon: Icon, className, iconClassName, labelClassName }: CardProps) {
  const isDark = className?.includes('bg-slate-900');
  
  return (
    <div className={`rounded-xl border p-6 shadow-sm ${className} dark:border-slate-800 dark:bg-slate-900`}>
      <div className="flex items-center justify-between space-y-0 pb-2">
        <span className={`text-sm font-bold ${labelClassName || (isDark ? "text-slate-300" : "text-slate-600 dark:text-slate-400")}`}>{title}</span>
        <Icon className={`h-4 w-4 ${iconClassName}`} />
      </div>
      <div className={`text-2xl font-bold pt-2 ${isDark ? "text-white" : "text-slate-900 dark:text-white"}`}>{formatCurrency(value)}</div>
    </div>
  );
}
