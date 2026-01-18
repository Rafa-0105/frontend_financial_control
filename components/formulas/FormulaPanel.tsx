"use client";

import { useState } from "react";
import { useApplyFormula } from "@/hooks/useExpenses";
import { useExpenseStore } from "@/stores/useExpenseStore";
import { FormulaOperation } from "@/types";
import { Calculator, Undo2 } from "lucide-react";

const OPERATIONS: { value: FormulaOperation; label: string; symbol: string }[] = [
    { value: "multiply", label: "Multiplicar", symbol: "×" },
    { value: "divide", label: "Dividir", symbol: "÷" },
    { value: "add", label: "Somar", symbol: "+" },
    { value: "subtract", label: "Subtrair", symbol: "-" },
    { value: "percentage", label: "Percentual", symbol: "%" },
];

export function FormulaPanel() {
    const [operation, setOperation] = useState<FormulaOperation>("multiply");
    const [value, setValue] = useState<string>("");
    const [showPreview, setShowPreview] = useState(false);

    const selectedCells = useExpenseStore((state) => state.selectedCells);
    const clearSelection = useExpenseStore((state) => state.clearSelection);
    const addToast = useExpenseStore((state) => state.addToast);

    const { mutate: applyFormula, isPending } = useApplyFormula();

    const handleApply = () => {
        if (!value || selectedCells.length === 0) {
            addToast({
                type: "warning",
                message: "Selecione células e insira um valor",
            });
            return;
        }

        const numValue = parseFloat(value);
        if (isNaN(numValue)) {
            addToast({
                type: "error",
                message: "Valor inválido",
            });
            return;
        }

        // Extract unique expense IDs and months from selected cells
        const expenseIds = [...new Set(selectedCells.map((c) => c.expenseId))];
        const months = [...new Set(selectedCells.map((c) => c.month))];

        applyFormula(
            {
                operation,
                value: numValue,
                expense_ids: expenseIds,
                months,
            },
            {
                onSuccess: (result) => {
                    addToast({
                        type: "success",
                        message: result.message || "Fórmula aplicada com sucesso",
                    });
                    setValue("");
                    clearSelection();
                },
                onError: (error) => {
                    addToast({
                        type: "error",
                        message: `Erro: ${error.message}`,
                    });
                },
            }
        );
    };

    const getPreviewText = () => {
        if (!value || selectedCells.length === 0) return null;

        const numValue = parseFloat(value);
        if (isNaN(numValue)) return null;

        const cellCount = selectedCells.length;
        const op = OPERATIONS.find((o) => o.value === operation);

        return `${cellCount} célula${cellCount > 1 ? "s" : ""} ${op?.symbol} ${numValue}`;
    };

    return (
        <div className="bg-white rounded-lg border shadow-sm p-6 sticky top-6 dark:bg-slate-950 dark:border-slate-800">
            <div className="flex items-center gap-2 mb-4">
                <Calculator className="h-5 w-5 text-emerald-600" />
                <h3 className="font-bold text-slate-900 dark:text-white">Fórmulas</h3>
            </div>

            <div className="space-y-4">
                {/* Selected cells count */}
                <div className="bg-blue-50 border border-blue-200 rounded-md p-3 dark:bg-blue-900/20 dark:border-blue-800">
                    <p className="text-sm font-medium text-blue-900 dark:text-blue-200">
                        {selectedCells.length} célula{selectedCells.length !== 1 ? "s" : ""} selecionada{selectedCells.length !== 1 ? "s" : ""}
                    </p>
                    {selectedCells.length > 0 && (
                        <button
                            onClick={clearSelection}
                            className="text-xs text-blue-600 hover:underline mt-1 dark:text-blue-400"
                        >
                            Limpar seleção
                        </button>
                    )}
                </div>

                {/* Operation selector */}
                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Operação</label>
                    <select
                        value={operation}
                        onChange={(e) => setOperation(e.target.value as FormulaOperation)}
                        className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-slate-950 dark:border-slate-700 dark:text-white"
                    >
                        {OPERATIONS.map((op) => (
                            <option key={op.value} value={op.value}>
                                {op.symbol} {op.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Value input */}
                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Valor</label>
                    <input
                        type="number"
                        step="0.01"
                        value={value}
                        onChange={(e) => setValue(e.target.value)}
                        placeholder="Ex: 1.5"
                        className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-slate-950 dark:border-slate-700 dark:text-white"
                    />
                </div>

                {/* Preview */}
                {getPreviewText() && (
                    <div className="bg-slate-50 border border-slate-200 rounded-md p-3 dark:bg-slate-900 dark:border-slate-800">
                        <p className="text-xs font-medium text-slate-600 mb-1 dark:text-slate-400">Preview:</p>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{getPreviewText()}</p>
                    </div>
                )}

                {/* Apply button */}
                <button
                    onClick={handleApply}
                    disabled={isPending || selectedCells.length === 0 || !value}
                    className="w-full bg-emerald-600 text-white font-bold py-2 px-4 rounded-md hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    {isPending ? "Aplicando..." : "Aplicar Fórmula"}
                </button>

                {/* Help text */}
                <div className="text-xs text-slate-500 space-y-1 dark:text-slate-400">
                    <p>💡 <strong>Dica:</strong> Clique nas células para selecioná-las</p>
                    <p>⌨️ Use Ctrl+Z para desfazer</p>
                </div>
            </div>
        </div>
    );
}
