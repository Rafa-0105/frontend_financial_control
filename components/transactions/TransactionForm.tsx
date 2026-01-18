import { useTransition, useState } from "react";
import { createTransactionAction, updateTransactionAction } from "@/app/actions";
import { Transaction } from "@/types";

interface TransactionFormProps {
  initialData?: Transaction;
  onSuccess?: () => void;
}

export default function TransactionForm({ initialData, onSuccess }: TransactionFormProps) {
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    startTransition(async () => {
        try {
            if (initialData?.id) {
                await updateTransactionAction(initialData.id, formData);
            } else {
                await createTransactionAction(formData);
            }
            if (onSuccess) onSuccess();
        } catch (error) {
            console.error(error);
            alert("Erro ao salvar despesa");
        }
    });
  }

  const months = [
    "janeiro", "fevereiro", "marco", "abril", "maio", "junho",
    "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"
  ];

  return (
    <form action={handleSubmit} className="space-y-4 max-h-[70vh] overflow-y-auto pr-2 text-slate-900 font-medium dark:text-slate-100">
      <div className="space-y-2">
        <label htmlFor="despesa" className="text-sm font-bold text-slate-900 dark:text-white">Descrição da Despesa</label>
        <input
          id="despesa"
          name="despesa"
          placeholder="Ex: Aluguel, Internet..."
          required
          defaultValue={initialData?.despesa}
          className="flex h-10 w-full rounded-md border border-slate-400 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-400 dark:focus:ring-emerald-500"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        {months.map((month) => (
          <div key={month} className="space-y-1">
            <label htmlFor={month} className="text-xs font-bold capitalize text-slate-800 dark:text-slate-300">{month}</label>
            <input
              id={month}
              name={month}
              type="number"
              step="0.01"
              defaultValue={initialData?.monthly_data[month as keyof typeof initialData.monthly_data] ?? 0}
              className="flex h-10 w-full rounded-md border border-slate-400 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-600 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-400 dark:focus:ring-emerald-500"
            />
          </div>
        ))}
      </div>

      <div className="pt-4 sticky bottom-0 bg-white border-t mt-4 dark:bg-slate-950 dark:border-slate-800">
        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center justify-center rounded-md text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background bg-slate-900 text-white hover:bg-slate-900/90 h-10 py-2 px-4 w-full dark:bg-emerald-600 dark:hover:bg-emerald-700"
        >
          {isPending ? "Salvando..." : initialData ? "Atualizar Despesa" : "Salvar Despesa"}
        </button>
      </div>
    </form>
  );
}
