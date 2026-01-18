"use client";

import { useExpenseStore } from "@/stores/useExpenseStore";
import { CheckCircle2, XCircle, Info, AlertTriangle, X } from "lucide-react";

export function ToastContainer() {
    const toasts = useExpenseStore((state) => state.toasts);
    const removeToast = useExpenseStore((state) => state.removeToast);

    if (toasts.length === 0) return null;

    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 max-w-md">
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    className={`
                        flex items-center gap-3 p-4 rounded-lg shadow-lg border
                        animate-in slide-in-from-bottom-5 duration-300
                        ${toast.type === "success" ? "bg-green-50 border-green-200 text-green-900" : ""}
                        ${toast.type === "error" ? "bg-red-50 border-red-200 text-red-900" : ""}
                        ${toast.type === "info" ? "bg-blue-50 border-blue-200 text-blue-900" : ""}
                        ${toast.type === "warning" ? "bg-yellow-50 border-yellow-200 text-yellow-900" : ""}
                    `}
                >
                    {toast.type === "success" && <CheckCircle2 className="h-5 w-5 text-green-600" />}
                    {toast.type === "error" && <XCircle className="h-5 w-5 text-red-600" />}
                    {toast.type === "info" && <Info className="h-5 w-5 text-blue-600" />}
                    {toast.type === "warning" && <AlertTriangle className="h-5 w-5 text-yellow-600" />}
                    
                    <p className="flex-1 text-sm font-medium">{toast.message}</p>
                    
                    <button
                        onClick={() => removeToast(toast.id)}
                        className="text-slate-400 hover:text-slate-600"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
            ))}
        </div>
    );
}
