import { formatCurrency, formatDate } from "@/lib/utils";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

describe("Utils", () => {
    it("formats currency correctly", () => {
        const result = formatCurrency(1000);
        // Replace non-breaking space (160) with normal space (32) for comparison
        expect(result.replace(/\u00A0/g, " ")).toBe("R$ 1.000,00");
    });

    it("formats NaN as zero", () => {
        const result = formatCurrency(NaN);
        expect(result.replace(/\u00A0/g, " ")).toBe("R$ 0,00");
    });

    it("formats date correctly", () => {
        // "2023-01-01" -> "01/01/2023" in pt-BR timezone generally
        // But toLocaleDateString depends on system timezone sometimes if time is involved.
        // formatDate uses new Date(dateStr) which is UTC if ISO.
        // Let's test basic string
        expect(formatDate("2023-01-01T12:00:00")).toBe("01/01/2023");
    });
});

describe("date-fns integration", () => {
    it("imports and formats date correctly", () => {
        const date = new Date(2023, 0, 1); // Jan 1 2023
        const formatted = format(date, "dd 'de' MMMM 'de' yyyy", { locale: ptBR });
        expect(formatted).toBe("01 de janeiro de 2023");
    });
});
