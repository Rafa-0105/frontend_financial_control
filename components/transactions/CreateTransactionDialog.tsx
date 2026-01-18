"use client";

import { useState } from "react";
import TransactionForm from "./TransactionForm";
import { PlusIcon, XIcon } from "lucide-react";

export default function CreateTransactionDialog() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-slate-900 text-white hover:bg-slate-900/90 h-10 px-4 py-2 dark:bg-emerald-600 dark:hover:bg-emerald-700"
      >
        <PlusIcon className="mr-2 h-4 w-4" />
        Adicionar Transação
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-200">
            <div className="relative w-full max-w-lg rounded-xl bg-white p-6 shadow-lg animate-in zoom-in-95 duration-200 dark:bg-slate-900 dark:border dark:border-slate-800">
               <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold dark:text-white">Nova Transação</h2>
                  <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                     <XIcon className="h-5 w-5" />
                  </button>
               </div>
              
              <TransactionForm onSuccess={() => setIsOpen(false)} />
           </div>
        </div>
      )}
    </>
  );
}
