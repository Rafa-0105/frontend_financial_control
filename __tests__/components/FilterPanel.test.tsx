import { render, screen, fireEvent } from "@testing-library/react";
import { FilterPanel } from "@/components/filters/FilterPanel";
import { useExpenseStore } from "@/stores/useExpenseStore";

// Mock the store
jest.mock("@/stores/useExpenseStore", () => ({
    useExpenseStore: jest.fn(),
}));

// Mock Lucide icons
jest.mock("lucide-react", () => ({
    Filter: () => <div data-testid="icon-filter" />,
    X: () => <div data-testid="icon-x" />,
}));

describe("FilterPanel", () => {
    let setFiltersMock: jest.Mock;
    let clearFiltersMock: jest.Mock;

    beforeEach(() => {
        setFiltersMock = jest.fn();
        clearFiltersMock = jest.fn();

        (useExpenseStore as unknown as jest.Mock).mockImplementation((selector) => {
            const state = {
                filters: {},
                setFilters: setFiltersMock,
                clearFilters: clearFiltersMock,
            };
            return selector(state);
        });
    });

    it("renders filter inputs", () => {
        render(<FilterPanel />);
        expect(screen.getByPlaceholderText("Nome da despesa...")).toBeInTheDocument();
        expect(screen.getByText("Mês")).toBeInTheDocument();
    });

    it("applies filters on button click", () => {
        render(<FilterPanel />);
        
        fireEvent.change(screen.getByPlaceholderText("Nome da despesa..."), {
            target: { value: "Teste" },
        });
        
        fireEvent.click(screen.getByText("Aplicar Filtros"));
        
        expect(setFiltersMock).toHaveBeenCalledWith(expect.objectContaining({
            search: "Teste",
        }));
    });

    it("clears filters on clear button click", () => {
        // Setup initial state with filters
        (useExpenseStore as unknown as jest.Mock).mockImplementation((selector) => {
           const state = {
               filters: { search: "Old" },
               setFilters: setFiltersMock,
               clearFilters: clearFiltersMock,
           };
           return selector(state);
       });

        render(<FilterPanel />);
        
        // Clear button should be visible (logic: hasActiveFilters)
        // Wait, local state is initialized from store.
        // If store has filters, local state has filters.
        
        const clearBtn = screen.getByText("Limpar");
        fireEvent.click(clearBtn);
        
        expect(clearFiltersMock).toHaveBeenCalled();
    });
});
