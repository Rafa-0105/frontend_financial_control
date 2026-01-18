import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { expenseService } from "@/services/expenseService";
import {
    Transaction,
    BatchUpdatePayload,
    BatchCreatePayload,
    BatchDeletePayload,
    FormulaPayload,
    FilterCriteria,
    SortCriteria,
} from "@/types";

// Query Keys
export const expenseKeys = {
    all: ["expenses"] as const,
    lists: () => [...expenseKeys.all, "list"] as const,
    list: (filters?: FilterCriteria) => [...expenseKeys.lists(), filters] as const,
    details: () => [...expenseKeys.all, "detail"] as const,
    detail: (id: number) => [...expenseKeys.details(), id] as const,
    history: (id: number) => [...expenseKeys.all, "history", id] as const,
    analytics: () => [...expenseKeys.all, "analytics"] as const,
};

// ==================== Queries ====================

export function useExpenses(filters?: FilterCriteria) {
    return useQuery({
        queryKey: expenseKeys.list(filters),
        queryFn: () =>
            filters ? expenseService.filterExpenses(filters) : expenseService.getExpenses(),
        staleTime: 30000, // 30 seconds
    });
}

export function useExpense(id: number) {
    return useQuery({
        queryKey: expenseKeys.detail(id),
        queryFn: () => expenseService.getExpense(id),
        enabled: !!id,
    });
}

export function useExpenseHistory(id: number) {
    return useQuery({
        queryKey: expenseKeys.history(id),
        queryFn: () => expenseService.getExpenseHistory(id),
        enabled: !!id,
    });
}

export function useAnalytics() {
    return useQuery({
        queryKey: expenseKeys.analytics(),
        queryFn: () => expenseService.getAnalyticsDashboard(),
        staleTime: 60000, // 1 minute
    });
}

// ==================== Mutations ====================

export function useCreateExpense() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (expense: Omit<Transaction, "id" | "annual_total">) =>
            expenseService.createExpense(expense),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: expenseKeys.lists() });
            queryClient.invalidateQueries({ queryKey: expenseKeys.analytics() });
        },
    });
}

export function useUpdateExpense() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: number; data: Partial<Transaction> }) =>
            expenseService.updateExpense(id, data),
        onMutate: async ({ id, data }) => {
            // Cancel outgoing refetches
            await queryClient.cancelQueries({ queryKey: expenseKeys.detail(id) });

            // Snapshot previous value
            const previousExpense = queryClient.getQueryData(expenseKeys.detail(id));

            // Optimistically update
            queryClient.setQueryData(expenseKeys.detail(id), (old: Transaction | undefined) => {
                if (!old) return old;
                return { ...old, ...data };
            });

            return { previousExpense };
        },
        onError: (err, { id }, context) => {
            // Rollback on error
            if (context?.previousExpense) {
                queryClient.setQueryData(expenseKeys.detail(id), context.previousExpense);
            }
        },
        onSettled: () => {
            queryClient.invalidateQueries({ queryKey: expenseKeys.lists() });
            queryClient.invalidateQueries({ queryKey: expenseKeys.analytics() });
        },
    });
}

export function useDeleteExpense() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) => expenseService.deleteExpense(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: expenseKeys.lists() });
            queryClient.invalidateQueries({ queryKey: expenseKeys.analytics() });
        },
    });
}

// ==================== Batch Mutations ====================

export function useBatchUpdate() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: BatchUpdatePayload) => expenseService.batchUpdate(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: expenseKeys.lists() });
            queryClient.invalidateQueries({ queryKey: expenseKeys.analytics() });
        },
    });
}

export function useBatchCreate() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: BatchCreatePayload) => expenseService.batchCreate(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: expenseKeys.lists() });
            queryClient.invalidateQueries({ queryKey: expenseKeys.analytics() });
        },
    });
}

export function useBatchDelete() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: BatchDeletePayload) => expenseService.batchDelete(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: expenseKeys.lists() });
            queryClient.invalidateQueries({ queryKey: expenseKeys.analytics() });
        },
    });
}

// ==================== Formula Mutations ====================

export function useApplyFormula() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: FormulaPayload) => expenseService.applyFormula(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: expenseKeys.lists() });
            queryClient.invalidateQueries({ queryKey: expenseKeys.analytics() });
        },
    });
}

// ==================== History Mutations ====================

export function useRevertChange() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ expenseId, historyId }: { expenseId: number; historyId: number }) =>
            expenseService.revertChange(expenseId, historyId),
        onSuccess: (_, { expenseId }) => {
            queryClient.invalidateQueries({ queryKey: expenseKeys.detail(expenseId) });
            queryClient.invalidateQueries({ queryKey: expenseKeys.history(expenseId) });
            queryClient.invalidateQueries({ queryKey: expenseKeys.lists() });
            queryClient.invalidateQueries({ queryKey: expenseKeys.analytics() });
        },
    });
}

// ==================== Import/Export ====================

export function useImportCSV() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (file: File) => expenseService.importCSV(file),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: expenseKeys.lists() });
            queryClient.invalidateQueries({ queryKey: expenseKeys.analytics() });
        },
    });
}

export function useExportCSV() {
    return useMutation({
        mutationFn: () => expenseService.exportCSV(),
        onSuccess: (blob) => {
            // Trigger download
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `despesas_${new Date().toISOString().split("T")[0]}.csv`;
            document.body.appendChild(a);
            a.click();
            window.URL.revokeObjectURL(url);
            document.body.removeChild(a);
        },
    });
}
