import { render, screen, fireEvent } from "@testing-library/react";
import { ExpenseTable } from "@/components/spreadsheet/ExpenseTable";
import { Transaction } from "@/types";

// Mock hooks
jest.mock("@/hooks/useExpenses", () => ({
    useExpenses: jest.fn(),
    useUpdateExpense: jest.fn(() => ({
        mutate: jest.fn(),
    })),
}));

jest.mock("@/stores/useExpenseStore", () => ({
    useExpenseStore: jest.fn(),
}));

// Mock Lucide icons to avoid render issues (optional but safe)
jest.mock("lucide-react", () => ({
    Loader2: () => <div data-testid="loader" />,
}));

// Mock formatCurrency to avoid locale issues in test env
jest.mock("@/lib/utils", () => ({
    formatCurrency: (val: number) => `R$ ${val}`,
}));

import { useExpenses } from "@/hooks/useExpenses";
import { useExpenseStore } from "@/stores/useExpenseStore";

describe("ExpenseTable", () => {
    const mockExpenses: Transaction[] = [
        {
            id: 1,
            despesa: "Aluguel",
            monthly_data: {
                janeiro: 1000,
                fevereiro: 1000,
                marco: 1000,
                abril: 1000,
                maio: 1000,
                junho: 1000,
                julho: 1000,
                agosto: 1000,
                setembro: 1000,
                outubro: 1000,
                novembro: 1000,
                dezembro: 1000,
            },

            annual_total: 12000,
        },
    ];

    beforeEach(() => {
        // Reset mocks
        (useExpenses as jest.Mock).mockReturnValue({
            data: mockExpenses,
            isLoading: false,
            error: null,
        });

        // Mock store implementation
        (useExpenseStore as unknown as jest.Mock).mockImplementation((selector) => {
            const state = {
                filters: {},
                selectedCells: [],
                addToast: jest.fn(),
                markCellAsModified: jest.fn(),
                setSelectedCells: jest.fn(),
                addSelectedCell: jest.fn(),
                clearSelection: jest.fn(),
                isCellSelected: jest.fn(() => false),
                modifiedCells: new Set(),
            };
            return selector(state);
        });
    });

    it("renders expense table with data", () => {
        render(<ExpenseTable />);
        
        expect(screen.getByText("Aluguel")).toBeInTheDocument();
        expect(screen.getByText("Jan")).toBeInTheDocument(); // Header
        const prices = screen.getAllByText("R$ 1000");
        expect(prices.length).toBe(12); // Should be present for all 12 months
    });

    it("shows loading state", () => {
        (useExpenses as jest.Mock).mockReturnValue({
            data: null,
            isLoading: true,
            error: null,
        });

        render(<ExpenseTable />);
        expect(screen.getByTestId("loader")).toBeInTheDocument();
    });

    it("shows empty state", () => {
        (useExpenses as jest.Mock).mockReturnValue({
            data: [],
            isLoading: false,
            error: null,
        });

        render(<ExpenseTable />);
        expect(screen.getByText("Nenhuma despesa encontrada")).toBeInTheDocument();
    });
});
