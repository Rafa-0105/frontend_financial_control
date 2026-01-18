"use client";

import { useState, useCallback, useMemo } from "react";
import {
    useReactTable,
    getCoreRowModel,
    ColumnDef,
    flexRender,
} from "@tanstack/react-table";
import { Transaction, MonthlyData } from "@/types";
import { useExpenses, useUpdateExpense } from "@/hooks/useExpenses";
import { useExpenseStore } from "@/stores/useExpenseStore";
import { formatCurrency } from "@/lib/utils";
import { EditableCell } from "./EditableCell";
import { Loader2 } from "lucide-react";

const MONTHS = [
    "janeiro",
    "fevereiro",
    "marco",
    "abril",
    "maio",
    "junho",
    "julho",
    "agosto",
    "setembro",
    "outubro",
    "novembro",
    "dezembro",
] as const;

const MONTH_LABELS: Record<string, string> = {
    janeiro: "Jan",
    fevereiro: "Fev",
    marco: "Mar",
    abril: "Abr",
    maio: "Mai",
    junho: "Jun",
    julho: "Jul",
    agosto: "Ago",
    setembro: "Set",
    outubro: "Out",
    novembro: "Nov",
    dezembro: "Dez",
};

export function ExpenseTable() {
    const filters = useExpenseStore((state) => state.filters);
    const { data: expenses, isLoading, error } = useExpenses(filters);
    const { mutate: updateExpense } = useUpdateExpense();
    const addToast = useExpenseStore((state) => state.addToast);
    const markCellAsModified = useExpenseStore((state) => state.markCellAsModified);

    const handleCellUpdate = useCallback(
        (expenseId: number, field: string, value: string | number) => {
            const expense = expenses?.find((e) => e.id === expenseId);
            if (!expense) return;

            let updateData: Partial<Transaction>;

            if (field === "despesa") {
                updateData = { despesa: value as string };
            } else {
                // Update monthly data
                updateData = {
                    monthly_data: {
                        ...expense.monthly_data,
                        [field]: parseFloat(value as string) || 0,
                    },
                };
            }

            updateExpense(
                { id: expenseId, data: updateData },
                {
                    onSuccess: () => {
                        markCellAsModified(expenseId, field);
                        addToast({
                            type: "success",
                            message: "Célula atualizada com sucesso",
                            duration: 2000,
                        });
                    },
                    onError: (error) => {
                        addToast({
                            type: "error",
                            message: `Erro ao atualizar: ${error.message}`,
                        });
                    },
                }
            );
        },
        [expenses, updateExpense, addToast, markCellAsModified]
    );

    const setSelectedCells = useExpenseStore((state) => state.setSelectedCells);
    const addSelectedCell = useExpenseStore((state) => state.addSelectedCell);
    const clearSelection = useExpenseStore((state) => state.clearSelection);
    const selectedCells = useExpenseStore((state) => state.selectedCells);

    // Columns for navigation order
    const NAV_COLUMNS = ["despesa", ...MONTHS];

    const handleCellSelect = useCallback(
        (expenseId: number, field: string, isMulti: boolean, isRange: boolean) => {
            if (isMulti) {
                // Toggle selection logic could be added here, currently just adding
                addSelectedCell({ expenseId, month: field });
            } else if (isRange && selectedCells.length > 0) {
                // Range selection logic
                const lastCell = selectedCells[selectedCells.length - 1];
                const startExpIndex = expenses?.findIndex(e => e.id === lastCell.expenseId) ?? -1;
                const endExpIndex = expenses?.findIndex(e => e.id === expenseId) ?? -1;
                
                const startColIndex = NAV_COLUMNS.indexOf(lastCell.month);
                const endColIndex = NAV_COLUMNS.indexOf(field);

                if (startExpIndex === -1 || endExpIndex === -1 || startColIndex === -1 || endColIndex === -1) return;

                const minExp = Math.min(startExpIndex, endExpIndex);
                const maxExp = Math.max(startExpIndex, endExpIndex);
                const minCol = Math.min(startColIndex, endColIndex);
                const maxCol = Math.max(startColIndex, endColIndex);

                const newSelection = [];
                for (let i = minExp; i <= maxExp; i++) {
                    const exp = expenses![i];
                    for (let j = minCol; j <= maxCol; j++) {
                        newSelection.push({ expenseId: exp.id, month: NAV_COLUMNS[j] });
                    }
                }
                setSelectedCells(newSelection);
            } else {
                // Single selection
                setSelectedCells([{ expenseId, month: field }]);
            }
        },
        [expenses, selectedCells, addSelectedCell, setSelectedCells]
    );

    const handleKeyDown = useCallback(
        (e: React.KeyboardEvent) => {
            if (selectedCells.length === 0) return;
            
            // Handle only arrow keys
            if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
            
            e.preventDefault();
            
            const lastCell = selectedCells[selectedCells.length - 1];
            const currentExpIndex = expenses?.findIndex(e => e.id === lastCell.expenseId) ?? -1;
            const currentColIndex = NAV_COLUMNS.indexOf(lastCell.month);

            if (currentExpIndex === -1 || currentColIndex === -1) return;

            let nextExpIndex = currentExpIndex;
            let nextColIndex = currentColIndex;

            switch (e.key) {
                case "ArrowUp":
                    nextExpIndex = Math.max(0, currentExpIndex - 1);
                    break;
                case "ArrowDown":
                    nextExpIndex = Math.min((expenses?.length ?? 0) - 1, currentExpIndex + 1);
                    break;
                case "ArrowLeft":
                    nextColIndex = Math.max(0, currentColIndex - 1);
                    break;
                case "ArrowRight":
                    nextColIndex = Math.min(NAV_COLUMNS.length - 1, currentColIndex + 1);
                    break;
            }

            if (nextExpIndex !== currentExpIndex || nextColIndex !== currentColIndex) {
                 const nextExpense = expenses![nextExpIndex];
                 const nextField = NAV_COLUMNS[nextColIndex];
                 
                 if (e.shiftKey) {
                     // Expand selection (simplified range logic reusing handleCellSelect could work too but specific expand is better)
                     // Reusing handleCellSelect with isRange=true
                     handleCellSelect(nextExpense.id, nextField, false, true);
                 } else {
                     handleCellSelect(nextExpense.id, nextField, false, false);
                 }
            }
        },
        [expenses, selectedCells, handleCellSelect]
    );

    const columns = useMemo<ColumnDef<Transaction>[]>(() => {
        const cols: ColumnDef<Transaction>[] = [
            {
                accessorKey: "despesa",
                header: "Despesa",
                cell: ({ row }) => (
                    <EditableCell
                        value={row.original.despesa}
                        expenseId={row.original.id}
                        field="despesa"
                        onUpdate={handleCellUpdate}
                        onSelect={handleCellSelect}
                        type="text"
                    />
                ),
                size: 200,
            },
        ];

        // Add month columns
        MONTHS.forEach((month) => {
            cols.push({
                accessorKey: `monthly_data.${month}`,
                header: MONTH_LABELS[month],
                cell: ({ row }) => (
                    <EditableCell
                        value={row.original.monthly_data[month]}
                        expenseId={row.original.id}
                        field={month}
                        onUpdate={handleCellUpdate}
                        onSelect={handleCellSelect}
                        type="number"
                    />
                ),
                size: 100,
            });
        });

        // Add total column
        cols.push({
            accessorKey: "annual_total",
            header: "Total",
            cell: ({ row }) => (
                <div className="font-bold text-emerald-700 text-right px-3 py-2 dark:text-emerald-400">
                    {formatCurrency(row.original.annual_total)}
                </div>
            ),
            size: 120,
        });

        return cols;
    }, [handleCellUpdate, handleCellSelect]);

    const table = useReactTable({
        data: expenses || [],
        columns,
        getCoreRowModel: getCoreRowModel(),
    });

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-96">
                <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="text-center">
                    <p className="text-red-600 font-semibold mb-2">Erro ao carregar despesas</p>
                    <p className="text-sm text-slate-600">{error.message}</p>
                </div>
            </div>
        );
    }

    if (!expenses || expenses.length === 0) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="text-center">
                    <p className="text-slate-600 font-semibold mb-2">Nenhuma despesa encontrada</p>
                    <p className="text-sm text-slate-500">Adicione uma nova despesa para começar</p>
                </div>
            </div>
        );
    }

    return (
        <div 
            className="w-full overflow-auto border rounded-lg bg-white shadow-sm outline-none dark:bg-slate-950 dark:border-slate-800"
            tabIndex={0}
            onKeyDown={handleKeyDown}
        >
            <table className="w-full border-collapse">
                <thead className="bg-slate-100 sticky top-0 z-10 dark:bg-slate-900">
                    {table.getHeaderGroups().map((headerGroup) => (
                        <tr key={headerGroup.id}>
                            {headerGroup.headers.map((header) => (
                                <th
                                    key={header.id}
                                    className="border-b border-r border-slate-300 px-3 py-3 text-left text-xs font-bold text-slate-700 uppercase tracking-wider dark:border-slate-800 dark:text-slate-400"
                                    style={{ width: header.column.columnDef.size }}
                                >
                                    {flexRender(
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
                        <tr
                            key={row.id}
                            className="hover:bg-slate-50 transition-colors dark:hover:bg-slate-900/50"
                        >
                            {row.getVisibleCells().map((cell) => (
                                <td
                                    key={cell.id}
                                    className="border-b border-r border-slate-200 dark:border-slate-800"
                                >
                                    {flexRender(
                                        cell.column.columnDef.cell,
                                        cell.getContext()
                                    )}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
