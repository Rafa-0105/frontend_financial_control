export type TransactionType = "income" | "expense";

export interface MonthlyData {
    janeiro: number;
    fevereiro: number;
    marco: number;
    abril: number;
    maio: number;
    junho: number;
    julho: number;
    agosto: number;
    setembro: number;
    outubro: number;
    novembro: number;
    dezembro: number;
}

export interface Transaction {
    id: number;
    despesa: string;
    monthly_data: MonthlyData;
    annual_total: number;
}

export interface DashboardSummary {
    totalBalance: number;
    totalIncome: number;
    totalExpense: number;
}

// Expense History & Audit
export interface ExpenseHistoryEntry {
    id: number;
    expense_id: number;
    field_name: string;
    old_value: string | number;
    new_value: string | number;
    changed_at: string;
    changed_by?: string;
}

// Analytics Types
export interface MonthlyAnalytics {
    month: string;
    total: number;
}

export interface TopExpense {
    id: number;
    despesa: string;
    annual_total: number;
}

export interface TrendAnalysis {
    most_expensive_month: string;
    most_expensive_amount: number;
    cheapest_month: string;
    cheapest_amount: number;
}

export interface AnalyticsData {
    monthly_totals: MonthlyAnalytics[];
    top_expenses: TopExpense[];
    trends: TrendAnalysis;
    total_annual: number;
    average_monthly: number;
}

// Formula Types
export type FormulaOperation = "multiply" | "divide" | "add" | "subtract" | "percentage";

export interface FormulaPayload {
    operation: FormulaOperation;
    value: number;
    expense_ids?: number[];
    months?: string[];
}

export interface FormulaResult {
    affected_cells: number;
    message: string;
}

// Batch Operations
export interface BatchUpdateCell {
    expense_id: number;
    month: string;
    value: number;
}

export interface BatchUpdatePayload {
    updates: BatchUpdateCell[];
}

export interface BatchCreatePayload {
    expenses: Omit<Transaction, 'id' | 'annual_total'>[];
}

export interface BatchDeletePayload {
    expense_ids: number[];
}

// CSV Import/Export
export interface CSVImportData {
    despesa: string;
    [key: string]: string | number;
}

export interface CSVColumnMapping {
    csvColumn: string;
    targetField: string;
}

export interface CSVImportResult {
    success: boolean;
    imported_count: number;
    errors?: string[];
}

// Filters & Search
export interface FilterCriteria {
    search?: string;
    month?: string;
    min_value?: number;
    max_value?: number;
}

export interface SortCriteria {
    field: string;
    order: "asc" | "desc";
}

// Cell Selection
export interface CellSelection {
    expenseId: number;
    month: string;
}

// UI State
export interface ToastMessage {
    id: string;
    type: "success" | "error" | "info" | "warning";
    message: string;
    duration?: number;
}
