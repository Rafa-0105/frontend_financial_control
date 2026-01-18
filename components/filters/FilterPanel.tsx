"use client";

import { useState } from "react";
import { useExpenseStore } from "@/stores/useExpenseStore";
import { Filter, X } from "lucide-react";

const MONTHS = [
    { value: "janeiro", label: "Janeiro" },
    { value: "fevereiro", label: "Fevereiro" },
    { value: "marco", label: "Março" },
    { value: "abril", label: "Abril" },
    { value: "maio", label: "Maio" },
    { value: "junho", label: "Junho" },
    { value: "julho", label: "Julho" },
    { value: "agosto", label: "Agosto" },
    { value: "setembro", label: "Setembro" },
    { value: "outubro", label: "Outubro" },
    { value: "novembro", label: "Novembro" },
    { value: "dezembro", label: "Dezembro" },
];

export function FilterPanel() {
    const filters = useExpenseStore((state) => state.filters);
    const setFilters = useExpenseStore((state) => state.setFilters);
    const clearFilters = useExpenseStore((state) => state.clearFilters);

    const [search, setSearch] = useState(filters.search || "");
    const [month, setMonth] = useState(filters.month || "");
    const [minValue, setMinValue] = useState(filters.min_value?.toString() || "");
    const [maxValue, setMaxValue] = useState(filters.max_value?.toString() || "");

    const handleApplyFilters = () => {
        setFilters({
            search: search || undefined,
            month: month || undefined,
            min_value: minValue ? parseFloat(minValue) : undefined,
            max_value: maxValue ? parseFloat(maxValue) : undefined,
        });
    };

    const handleClearFilters = () => {
        setSearch("");
        setMonth("");
        setMinValue("");
        setMaxValue("");
        clearFilters();
    };

    const hasActiveFilters = search || month || minValue || maxValue;

    return (
        <div className="bg-white rounded-lg border shadow-sm p-4 dark:bg-slate-950 dark:border-slate-800">
            <div className="flex items-center gap-2 mb-4">
                <Filter className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                <h3 className="font-bold text-slate-900 dark:text-white">Filtros</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {/* Search */}
                <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Buscar</label>
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Nome da despesa..."
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-slate-950 dark:border-slate-700 dark:text-white"
                    />
                </div>

                {/* Month */}
                <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Mês</label>
                    <select
                        value={month}
                        onChange={(e) => setMonth(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-slate-950 dark:border-slate-700 dark:text-white"
                    >
                        <option value="">Todos</option>
                        {MONTHS.map((m) => (
                            <option key={m.value} value={m.value}>
                                {m.label}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Min Value */}
                <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Valor Mín.</label>
                    <input
                        type="number"
                        step="0.01"
                        value={minValue}
                        onChange={(e) => setMinValue(e.target.value)}
                        placeholder="R$ 0,00"
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-slate-950 dark:border-slate-700 dark:text-white"
                    />
                </div>

                {/* Max Value */}
                <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300">Valor Máx.</label>
                    <input
                        type="number"
                        step="0.01"
                        value={maxValue}
                        onChange={(e) => setMaxValue(e.target.value)}
                        placeholder="R$ 9999,99"
                        className="w-full px-3 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 dark:bg-slate-950 dark:border-slate-700 dark:text-white"
                    />
                </div>
            </div>

            <div className="flex gap-2 mt-4">
                <button
                    onClick={handleApplyFilters}
                    className="px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-md hover:bg-emerald-700 transition-colors"
                >
                    Aplicar Filtros
                </button>
                {hasActiveFilters && (
                    <button
                        onClick={handleClearFilters}
                        className="px-4 py-2 bg-slate-200 text-slate-700 text-sm font-medium rounded-md hover:bg-slate-300 transition-colors flex items-center gap-2 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                    >
                        <X className="h-4 w-4" />
                        Limpar
                    </button>
                )}
            </div>
        </div>
    );
}
