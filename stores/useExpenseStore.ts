import { create } from "zustand";
import { CellSelection, FilterCriteria, ToastMessage } from "@/types";

interface ExpenseStore {
    // Cell Selection
    selectedCells: CellSelection[];
    setSelectedCells: (cells: CellSelection[]) => void;
    addSelectedCell: (cell: CellSelection) => void;
    removeSelectedCell: (cell: CellSelection) => void;
    clearSelection: () => void;
    isCellSelected: (expenseId: number, month: string) => boolean;

    // Filters
    filters: FilterCriteria;
    setFilters: (filters: FilterCriteria) => void;
    clearFilters: () => void;

    // UI State
    isFormulaPanelOpen: boolean;
    setFormulaPanelOpen: (open: boolean) => void;
    toggleFormulaPanel: () => void;

    isFilterPanelOpen: boolean;
    setFilterPanelOpen: (open: boolean) => void;
    toggleFilterPanel: () => void;

    // Toasts
    toasts: ToastMessage[];
    addToast: (toast: Omit<ToastMessage, "id">) => void;
    removeToast: (id: string) => void;

    // Modified Cells (for visual indicators)
    modifiedCells: Set<string>;
    markCellAsModified: (expenseId: number, month: string) => void;
    clearModifiedCells: () => void;
}

export const useExpenseStore = create<ExpenseStore>((set, get) => ({
    // Cell Selection
    selectedCells: [],
    setSelectedCells: (cells) => set({ selectedCells: cells }),
    addSelectedCell: (cell) =>
        set((state) => ({
            selectedCells: [...state.selectedCells, cell],
        })),
    removeSelectedCell: (cell) =>
        set((state) => ({
            selectedCells: state.selectedCells.filter(
                (c) => c.expenseId !== cell.expenseId || c.month !== cell.month
            ),
        })),
    clearSelection: () => set({ selectedCells: [] }),
    isCellSelected: (expenseId, month) => {
        const { selectedCells } = get();
        return selectedCells.some(
            (cell) => cell.expenseId === expenseId && cell.month === month
        );
    },

    // Filters
    filters: {},
    setFilters: (filters) => set({ filters }),
    clearFilters: () => set({ filters: {} }),

    // UI State
    isFormulaPanelOpen: false,
    setFormulaPanelOpen: (open) => set({ isFormulaPanelOpen: open }),
    toggleFormulaPanel: () =>
        set((state) => ({ isFormulaPanelOpen: !state.isFormulaPanelOpen })),

    isFilterPanelOpen: false,
    setFilterPanelOpen: (open) => set({ isFilterPanelOpen: open }),
    toggleFilterPanel: () =>
        set((state) => ({ isFilterPanelOpen: !state.isFilterPanelOpen })),

    // Toasts
    toasts: [],
    addToast: (toast) => {
        const id = Math.random().toString(36).substring(7);
        const newToast: ToastMessage = { ...toast, id };
        set((state) => ({ toasts: [...state.toasts, newToast] }));

        // Auto-remove after duration
        const duration = toast.duration || 3000;
        setTimeout(() => {
            get().removeToast(id);
        }, duration);
    },
    removeToast: (id) =>
        set((state) => ({
            toasts: state.toasts.filter((t) => t.id !== id),
        })),

    // Modified Cells
    modifiedCells: new Set(),
    markCellAsModified: (expenseId, month) =>
        set((state) => {
            const key = `${expenseId}-${month}`;
            const newSet = new Set(state.modifiedCells);
            newSet.add(key);
            return { modifiedCells: newSet };
        }),
    clearModifiedCells: () => set({ modifiedCells: new Set() }),
}));
