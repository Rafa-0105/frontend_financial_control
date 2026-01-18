"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import { useExpenseStore } from "@/stores/useExpenseStore";
import { formatCurrency } from "@/lib/utils";
import { Loader2 } from "lucide-react";

interface EditableCellProps {
    value: string | number;
    expenseId: number;
    field: string;
    onUpdate: (expenseId: number, field: string, value: string | number) => void;
    onSelect?: (expenseId: number, field: string, isMulti: boolean, isRange: boolean) => void;
    type: "text" | "number";
}

export function EditableCell({
    value,
    expenseId,
    field,
    onUpdate,
    onSelect,
    type,
}: EditableCellProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(value.toString());
    const [isSaving, setIsSaving] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    
    const isCellSelected = useExpenseStore((state) => 
        state.isCellSelected(expenseId, field)
    );
    const modifiedCells = useExpenseStore((state) => state.modifiedCells);
    const isModified = modifiedCells.has(`${expenseId}-${field}`);

    useEffect(() => {
        if (isEditing && inputRef.current) {
            inputRef.current.focus();
            inputRef.current.select();
        }
    }, [isEditing]);

    const handleDoubleClick = () => {
        setIsEditing(true);
        setEditValue(value.toString());
    };

    const handleClick = (e: React.MouseEvent) => {
        if (onSelect && !isEditing) {
            onSelect(expenseId, field, e.ctrlKey || e.metaKey, e.shiftKey);
        }
    };

    const handleSave = async () => {
        if (editValue === value.toString()) {
            setIsEditing(false);
            return;
        }

        setIsSaving(true);
        
        // Debounce simulation - in real app, use a debounce hook
        await new Promise(resolve => setTimeout(resolve, 300));
        
        onUpdate(expenseId, field, type === "number" ? parseFloat(editValue) || 0 : editValue);
        setIsSaving(false);
        setIsEditing(false);
    };

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            handleSave();
        } else if (e.key === "Escape") {
            setEditValue(value.toString());
            setIsEditing(false);
        }
    };

    const handleBlur = () => {
        handleSave();
    };

    if (isEditing) {
        return (
            <div className="relative">
                <input
                    ref={inputRef}
                    type={type}
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    onBlur={handleBlur}
                    className={`
                        w-full px-3 py-2 border-2 border-emerald-500 outline-none dark:bg-slate-950 dark:border-emerald-400 dark:text-white
                        ${type === "number" ? "text-right" : "text-left"}
                    `}
                    step={type === "number" ? "0.01" : undefined}
                />
                {isSaving && (
                    <div className="absolute right-2 top-1/2 -translate-y-1/2">
                        <Loader2 className="h-4 w-4 animate-spin text-emerald-600" />
                    </div>
                )}
            </div>
        );
    }

    return (
        <div
            onDoubleClick={handleDoubleClick}
            onClick={handleClick}
            className={`
                px-3 py-2 cursor-pointer transition-colors dark:text-slate-300
                ${type === "number" ? "text-right" : "text-left"}
                ${isCellSelected ? "bg-blue-100 border-2 border-blue-500 dark:bg-blue-900/30 dark:border-blue-400" : ""}
                ${isModified ? "bg-yellow-50 dark:bg-yellow-900/20" : ""}
                hover:bg-slate-100 dark:hover:bg-slate-800/50
            `}
            title="Duplo clique para editar"
        >
            {type === "number" ? formatCurrency(Number(value)) : value}
        </div>
    );
}
