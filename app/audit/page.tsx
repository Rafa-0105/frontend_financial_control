import { AuditPage as AuditPageComponent } from "@/components/audit/AuditPage";
import { ToastContainer } from "@/components/ui/Toast";
import { History } from "lucide-react";

export default function AuditPage() {
    return (
        <div className="container mx-auto p-4 md:p-6 space-y-6">
            <div className="flex items-center gap-3">
                <History className="h-8 w-8 text-emerald-600" />
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                        Auditoria
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                        Histórico de alterações e reversão de mudanças
                    </p>
                </div>
            </div>

            <AuditPageComponent />
            <ToastContainer />
        </div>
    );
}
