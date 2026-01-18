import { AnalyticsDashboard } from "@/components/analytics/AnalyticsDashboard";
import { ToastContainer } from "@/components/ui/Toast";
import { TrendingUp } from "lucide-react";

export default function AnalyticsPage() {
    return (
        <div className="container mx-auto p-4 md:p-6 space-y-6">
            <div className="flex items-center gap-3">
                <TrendingUp className="h-8 w-8 text-emerald-600" />
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                        Analytics
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                        Análise detalhada dos seus gastos mensais
                    </p>
                </div>
            </div>

            <AnalyticsDashboard />
            <ToastContainer />
        </div>
    );
}
