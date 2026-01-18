"use client";

import { useRef } from "react";
import { useImportCSV, useExportCSV } from "@/hooks/useExpenses";
import { useExpenseStore } from "@/stores/useExpenseStore";
import { Download, Upload } from "lucide-react";

export function ImportExportButtons() {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const addToast = useExpenseStore((state) => state.addToast);

    const { mutate: importCSV, isPending: isImporting } = useImportCSV();
    const { mutate: exportCSV, isPending: isExporting } = useExportCSV();

    const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        importCSV(file, {
            onSuccess: (result) => {
                addToast({
                    type: "success",
                    message: `${result.imported_count} despesas importadas com sucesso`,
                });
                if (fileInputRef.current) {
                    fileInputRef.current.value = "";
                }
            },
            onError: (error) => {
                addToast({
                    type: "error",
                    message: `Erro ao importar: ${error.message}`,
                });
            },
        });
    };

    const handleExport = () => {
        exportCSV(undefined, {
            onSuccess: () => {
                addToast({
                    type: "success",
                    message: "Dados exportados com sucesso",
                });
            },
            onError: (error) => {
                addToast({
                    type: "error",
                    message: `Erro ao exportar: ${error.message}`,
                });
            },
        });
    };

    return (
        <div className="flex gap-2">
            <input
                ref={fileInputRef}
                type="file"
                accept=".csv"
                onChange={handleImport}
                className="hidden"
            />
            
            <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isImporting}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
                <Upload className="h-4 w-4" />
                {isImporting ? "Importando..." : "Importar CSV"}
            </button>

            <button
                onClick={handleExport}
                disabled={isExporting}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white text-sm font-medium rounded-md hover:bg-emerald-700 disabled:opacity-50 transition-colors"
            >
                <Download className="h-4 w-4" />
                {isExporting ? "Exportando..." : "Exportar CSV"}
            </button>
        </div>
    );
}
