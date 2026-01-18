"use client";

import { AlertTriangle, X } from "lucide-react";
import { ReactNode } from "react";

interface ConfirmDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string | ReactNode;
    confirmText?: string;
    cancelText?: string;
    variant?: "danger" | "warning" | "info";
    isLoading?: boolean;
}

export function ConfirmDialog({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    confirmText = "Confirmar",
    cancelText = "Cancelar",
    variant = "warning",
    isLoading = false,
}: ConfirmDialogProps) {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-200">
            <div className="relative w-full max-w-md rounded-xl bg-white p-6 shadow-lg animate-in zoom-in-95 duration-200">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
                    disabled={isLoading}
                >
                    <X className="h-5 w-5" />
                </button>

                <div className="flex items-start gap-4">
                    <div
                        className={`
                            flex-shrink-0 rounded-full p-2
                            ${variant === "danger" ? "bg-red-100" : ""}
                            ${variant === "warning" ? "bg-yellow-100" : ""}
                            ${variant === "info" ? "bg-blue-100" : ""}
                        `}
                    >
                        <AlertTriangle
                            className={`
                                h-6 w-6
                                ${variant === "danger" ? "text-red-600" : ""}
                                ${variant === "warning" ? "text-yellow-600" : ""}
                                ${variant === "info" ? "text-blue-600" : ""}
                            `}
                        />
                    </div>

                    <div className="flex-1">
                        <h3 className="text-lg font-bold text-slate-900 mb-2">{title}</h3>
                        <div className="text-sm text-slate-600">{message}</div>
                    </div>
                </div>

                <div className="flex gap-3 mt-6">
                    <button
                        onClick={onClose}
                        disabled={isLoading}
                        className="flex-1 px-4 py-2 rounded-md border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 disabled:opacity-50"
                    >
                        {cancelText}
                    </button>
                    <button
                        onClick={onConfirm}
                        disabled={isLoading}
                        className={`
                            flex-1 px-4 py-2 rounded-md font-medium text-white disabled:opacity-50
                            ${variant === "danger" ? "bg-red-600 hover:bg-red-700" : ""}
                            ${variant === "warning" ? "bg-yellow-600 hover:bg-yellow-700" : ""}
                            ${variant === "info" ? "bg-blue-600 hover:bg-blue-700" : ""}
                        `}
                    >
                        {isLoading ? "Processando..." : confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}
