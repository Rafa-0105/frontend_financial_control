import {
    Transaction,
    ExpenseHistoryEntry,
    AnalyticsData,
    MonthlyAnalytics,
    TopExpense,
    TrendAnalysis,
    FormulaPayload,
    FormulaResult,
    BatchUpdatePayload,
    BatchCreatePayload,
    BatchDeletePayload,
    CSVImportResult,
    FilterCriteria,
    SortCriteria,
} from "@/types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

// Helper function for API calls
async function apiCall<T>(
    endpoint: string,
    options?: RequestInit
): Promise<T> {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options?.headers,
        },
    });

    if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: "Unknown error" }));
        throw new Error(error.detail || `API Error: ${response.status}`);
    }

    return response.json();
}

export const expenseService = {
    // ==================== Basic CRUD ====================

    async getExpenses(): Promise<Transaction[]> {
        const result = await apiCall<{ data: Transaction[] }>("/despesas", {
            cache: "no-store",
        });
        return result.data;
    },

    async getExpense(id: number): Promise<Transaction> {
        return apiCall<Transaction>(`/despesas/${id}`);
    },

    async createExpense(expense: Omit<Transaction, "id" | "annual_total">): Promise<Transaction> {
        return apiCall<Transaction>("/despesas", {
            method: "POST",
            body: JSON.stringify(expense),
        });
    },

    async updateExpense(id: number, expense: Partial<Transaction>): Promise<Transaction> {
        return apiCall<Transaction>(`/despesas/${id}`, {
            method: "PUT",
            body: JSON.stringify(expense),
        });
    },

    async deleteExpense(id: number): Promise<void> {
        await apiCall<void>(`/despesas/${id}`, {
            method: "DELETE",
        });
    },

    // ==================== Batch Operations ====================

    async batchUpdate(payload: BatchUpdatePayload): Promise<{ message: string; updated_count: number }> {
        return apiCall("/despesas/batch/update", {
            method: "POST",
            body: JSON.stringify(payload),
        });
    },

    async batchCreate(payload: BatchCreatePayload): Promise<{ message: string; created_count: number }> {
        return apiCall("/despesas/batch/create", {
            method: "POST",
            body: JSON.stringify(payload),
        });
    },

    async batchDelete(payload: BatchDeletePayload): Promise<{ message: string; deleted_count: number }> {
        return apiCall("/despesas/batch/delete", {
            method: "POST",
            body: JSON.stringify(payload),
        });
    },

    // ==================== Analytics ====================

    async getMonthlyAnalytics(): Promise<MonthlyAnalytics[]> {
        const result = await apiCall<{ data: MonthlyAnalytics[] }>("/despesas/analytics/monthly");
        return result.data || [];
    },

    async getTopExpenses(limit: number = 10): Promise<TopExpense[]> {
        const result = await apiCall<{ data: TopExpense[] }>(`/despesas/analytics/top?limit=${limit}`);
        return result.data || [];
    },

    async getTrends(): Promise<TrendAnalysis> {
        const result = await apiCall<{ data: TrendAnalysis }>("/despesas/analytics/trends");
        return result.data || { current_month_total: 0, last_month_total: 0, percentage_change: 0, trend: "stable" };
    },

    async getAnalyticsDashboard(): Promise<AnalyticsData> {
        // Fetch all analytics data in parallel
        const [monthly, top, trends] = await Promise.all([
            this.getMonthlyAnalytics(),
            this.getTopExpenses(10),
            this.getTrends(),
        ]);

        // Calculate totals
        const total_annual = monthly.reduce((sum, m) => sum + m.total, 0);
        const average_monthly = total_annual / 12;

        return {
            monthly_totals: monthly,
            top_expenses: top,
            trends,
            total_annual,
            average_monthly,
        };
    },

    async calculateColumnSum(month: string): Promise<number> {
        const result = await apiCall<{ total: number }>(`/despesas/calculate/sum?month=${month}`);
        return result.total;
    },

    // ==================== Formulas ====================

    async applyFormula(payload: FormulaPayload): Promise<FormulaResult> {
        return apiCall("/despesas/formulas/apply", {
            method: "POST",
            body: JSON.stringify(payload),
        });
    },

    // ==================== History & Audit ====================

    async getExpenseHistory(id: number): Promise<ExpenseHistoryEntry[]> {
        const result = await apiCall<{ data: ExpenseHistoryEntry[] }>(`/despesas/${id}/history`);
        return result.data;
    },

    async revertChange(id: number, historyId: number): Promise<{ message: string }> {
        return apiCall(`/despesas/${id}/revert`, {
            method: "POST",
            body: JSON.stringify({ history_id: historyId }),
        });
    },

    // ==================== Import/Export ====================

    async importCSV(file: File): Promise<CSVImportResult> {
        const formData = new FormData();
        formData.append("file", file);

        const response = await fetch(`${API_BASE_URL}/despesas/import/csv`, {
            method: "POST",
            body: formData,
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ detail: "Import failed" }));
            throw new Error(error.detail || "Import failed");
        }

        return response.json();
    },

    async exportCSV(): Promise<Blob> {
        const response = await fetch(`${API_BASE_URL}/despesas/export/csv`);

        if (!response.ok) {
            throw new Error("Export failed");
        }

        return response.blob();
    },

    // ==================== Filters & Search ====================

    async filterExpenses(criteria: FilterCriteria): Promise<Transaction[]> {
        const params = new URLSearchParams();

        if (criteria.search) params.append("search", criteria.search);
        if (criteria.month) params.append("month", criteria.month);
        if (criteria.min_value !== undefined) params.append("min_value", criteria.min_value.toString());
        if (criteria.max_value !== undefined) params.append("max_value", criteria.max_value.toString());

        const result = await apiCall<{ data: Transaction[] }>(`/despesas?${params.toString()}`);
        return result.data;
    },

    async sortExpenses(criteria: SortCriteria): Promise<Transaction[]> {
        const params = new URLSearchParams({
            field: criteria.field,
            order: criteria.order,
        });

        const result = await apiCall<{ data: Transaction[] }>(`/despesas/sort?${params.toString()}`);
        return result.data;
    },
};
