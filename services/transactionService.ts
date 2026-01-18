import { DashboardSummary, Transaction } from "@/types";

const API_BASE_URL = "http://127.0.0.1:8000";

export const transactionService = {
    async getSummary(): Promise<DashboardSummary> {
        const transactions = await this.getTransactions();

        const totalExpense = transactions.reduce((acc, curr) => acc + curr.annual_total, 0);

        // Note: The current backend seems focused on expenses (Despesas).
        // For now, we'll treat annual_total as expenses.
        // We might need a separate endpoint or logic for income if the backend supports it.
        return {
            totalIncome: 0,
            totalExpense,
            totalBalance: -totalExpense,
        };
    },

    async getTransactions(): Promise<Transaction[]> {
        const response = await fetch(`${API_BASE_URL}/despesas`, {
            cache: 'no-store'
        });
        if (!response.ok) {
            throw new Error("Failed to fetch transactions");
        }
        const result = await response.json();
        return result.data;
    },

    async createTransaction(transaction: any): Promise<Transaction> {
        const response = await fetch(`${API_BASE_URL}/despesas`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(transaction),
        });

        if (!response.ok) {
            throw new Error("Failed to create transaction");
        }

        return await response.json();
    },

    async updateTransaction(id: number, transaction: any): Promise<Transaction> {
        const response = await fetch(`${API_BASE_URL}/despesas/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(transaction),
        });

        if (!response.ok) {
            throw new Error("Failed to update transaction");
        }

        return await response.json();
    },

    async deleteTransaction(id: number): Promise<void> {
        const response = await fetch(`${API_BASE_URL}/despesas/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            throw new Error("Failed to delete transaction");
        }
    }
};
