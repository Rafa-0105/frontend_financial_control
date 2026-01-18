import { ExpenseTable } from "@/components/spreadsheet/ExpenseTable";
import { FormulaPanel } from "@/components/formulas/FormulaPanel";
import { FilterPanel } from "@/components/filters/FilterPanel";
import { ImportExportButtons } from "@/components/import-export/ImportExportButtons";
import { ToastContainer } from "@/components/ui/Toast";
import { Calculator, Filter, Download, Upload } from "lucide-react";

export default function SpreadsheetPage() {
    return (
        <div className="container mx-auto p-4 md:p-6 space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                        Planilha de Despesas
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                        Edite células com duplo clique • Selecione múltiplas células para aplicar fórmulas
                    </p>
                </div>
                <ImportExportButtons />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Main spreadsheet area */}
                <div className="lg:col-span-3 space-y-4">
                    <FilterPanel />
                    <ExpenseTable />
                </div>

                {/* Sidebar with formula panel */}
                <div className="lg:col-span-1">
                    <FormulaPanel />
                </div>
            </div>

            <ToastContainer />
        </div>
    );
}
