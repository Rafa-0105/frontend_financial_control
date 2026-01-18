"use client";

import { useState } from "react";
import { useExpenses, useExpenseHistory, useRevertChange } from "@/hooks/useExpenses";
import { useExpenseStore } from "@/stores/useExpenseStore";
import { formatCurrency } from "@/lib/utils";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { Loader2, Undo2, ChevronRight } from "lucide-react";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";

export function AuditPage() {
    const [selectedExpenseId, setSelectedExpenseId] = useState<number | null>(null);
    const [revertHistoryId, setRevertHistoryId] = useState<number | null>(null);

    const { data: expenses, isLoading: expensesLoading } = useExpenses();
    const { data: history, isLoading: historyLoading } = useExpenseHistory(selectedExpenseId || 0);
    const { mutate: revertChange, isPending: isReverting } = useRevertChange();
    const addToast = useExpenseStore((state) => state.addToast);

    const handleRevert = () => {
        if (!selectedExpenseId || !revertHistoryId) return;

        revertChange(
            { expenseId: selectedExpenseId, historyId: revertHistoryId },
            {
                onSuccess: () => {
                    addToast({
                        type: "success",
                        message: "Alteração revertida com sucesso",
                    });
                    setRevertHistoryId(null);
                },
                onError: (error) => {
                    addToast({
                        type: "error",
                        message: `Erro ao reverter: ${error.message}`,
                    });
                },
            }
        );
    };

    const formatValue = (value: string | number, fieldName: string) => {
        if (fieldName === "despesa") return value;
        return formatCurrency(Number(value));
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Expense Selector */}
            <div className="lg:col-span-1">
                <div className="bg-white rounded-lg border shadow-sm p-4 dark:bg-slate-950 dark:border-slate-800">
                    <h3 className="font-bold text-slate-900 mb-4 dark:text-white">Selecione uma Despesa</h3>
                    
                    {expensesLoading ? (
                        <div className="flex justify-center py-8">
                            <Loader2 className="h-6 w-6 animate-spin text-emerald-600" />
                        </div>
                    ) : (
                        <div className="space-y-2 max-h-[600px] overflow-y-auto">
                            {expenses?.map((expense) => (
                                <button
                                    key={expense.id}
                                    onClick={() => setSelectedExpenseId(expense.id)}
                                    className={`
                                        w-full text-left px-4 py-3 rounded-md border transition-colors
                                        ${selectedExpenseId === expense.id
                                            ? "bg-emerald-50 border-emerald-500 text-emerald-900 dark:bg-emerald-900/20 dark:text-emerald-400 dark:border-emerald-500"
                                            : "bg-white border-slate-200 hover:bg-slate-50 dark:bg-slate-950 dark:border-slate-800 dark:hover:bg-slate-900"
                                        }
                                    `}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium text-sm">{expense.despesa}</span>
                                        <ChevronRight className="h-4 w-4 text-slate-400" />
                                    </div>
                                    <span className="text-xs text-slate-600 dark:text-slate-400">
                                        {formatCurrency(expense.annual_total)}
                                    </span>
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* History Timeline */}
            <div className="lg:col-span-2">
                <div className="bg-white rounded-lg border shadow-sm p-6 dark:bg-slate-950 dark:border-slate-800">
                    <h3 className="font-bold text-slate-900 mb-4 dark:text-white">Histórico de Alterações</h3>

                    {!selectedExpenseId ? (
                        <div className="text-center py-12">
                            <p className="text-slate-500 dark:text-slate-400">Selecione uma despesa para ver o histórico</p>
                        </div>
                    ) : historyLoading ? (
                        <div className="flex justify-center py-12">
                            <Loader2 className="h-6 w-6 animate-spin text-emerald-600" />
                        </div>
                    ) : !history || history.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-slate-500 dark:text-slate-400">Nenhuma alteração registrada</p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {history.map((entry) => (
                                <div
                                    key={entry.id}
                                    className="border border-slate-200 rounded-lg p-4 hover:shadow-md transition-shadow dark:border-slate-800"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="text-xs font-bold text-slate-500 uppercase dark:text-slate-400">
                                                    {entry.field_name}
                                                </span>
                                                <span className="text-xs text-slate-400 dark:text-slate-500">
                                                    {format(new Date(entry.changed_at), "dd/MM/yyyy 'às' HH:mm", {
                                                        locale: ptBR,
                                                    })}
                                                </span>
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <p className="text-xs font-medium text-slate-600 mb-1 dark:text-slate-400">
                                                        Valor Anterior
                                                    </p>
                                                    <p className="text-sm font-bold text-red-600 dark:text-red-400">
                                                        {formatValue(entry.old_value, entry.field_name)}
                                                    </p>
                                                </div>
                                                <div>
                                                    <p className="text-xs font-medium text-slate-600 mb-1 dark:text-slate-400">
                                                        Novo Valor
                                                    </p>
                                                    <p className="text-sm font-bold text-green-600 dark:text-green-400">
                                                        {formatValue(entry.new_value, entry.field_name)}
                                                    </p>
                                                </div>
                                            </div>

                                            {entry.changed_by && (
                                                <p className="text-xs text-slate-500 mt-2 dark:text-slate-400">
                                                    Por: {entry.changed_by}
                                                </p>
                                            )}
                                        </div>

                                        <button
                                            onClick={() => setRevertHistoryId(entry.id)}
                                            className="ml-4 flex items-center gap-2 px-3 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-md transition-colors dark:text-blue-400 dark:hover:bg-blue-900/30"
                                        >
                                            <Undo2 className="h-4 w-4" />
                                            Reverter
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Revert Confirmation Dialog */}
            <ConfirmDialog
                isOpen={revertHistoryId !== null}
                onClose={() => setRevertHistoryId(null)}
                onConfirm={handleRevert}
                title="Reverter Alteração"
                message="Tem certeza que deseja reverter esta alteração? O valor anterior será restaurado."
                confirmText="Sim, Reverter"
                cancelText="Cancelar"
                variant="warning"
                isLoading={isReverting}
            />
        </div>
    );
}
