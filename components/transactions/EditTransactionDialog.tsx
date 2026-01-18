"use client";

import { useState } from "react";
import TransactionForm from "./TransactionForm";
import { Edit2Icon, XIcon } from "lucide-react";
import { Transaction } from "@/types";

interface EditTransactionDialogProps {
  transaction: Transaction;
}

export default function EditTransactionDialog({ transaction }: EditTransactionDialogProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 text-slate-400 hover:text-slate-600 transition-colors dark:hover:text-slate-200"
        title="Editar"
      >
        <Edit2Icon className="h-4 w-4" />
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-200">
            <div className="relative w-full max-w-lg rounded-xl bg-white p-6 shadow-lg animate-in zoom-in-95 duration-200 border-2 border-slate-200 dark:bg-slate-900 dark:border-slate-800">
               <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-slate-900 text-left dark:text-white">Editar Despesa</h2>
                  <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600 p-1 dark:hover:text-slate-200">
                     <XIcon className="h-5 w-5" />
                  </button>
               </div>
              
              <TransactionForm initialData={transaction} onSuccess={() => setIsOpen(false)} />
           </div>
        </div>
      )}
    </>
  );
}
