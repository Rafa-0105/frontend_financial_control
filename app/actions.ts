"use server";

import { transactionService } from "@/services/transactionService";
import { revalidatePath } from "next/cache";

export async function createTransactionAction(formData: FormData) {
    const despesa = formData.get("despesa") as string;

    if (!despesa) {
        throw new Error("O nome da despesa é obrigatório");
    }

    const months = [
        "janeiro", "fevereiro", "marco", "abril", "maio", "junho",
        "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"
    ];

    const data: any = {
        despesa,
    };

    months.forEach(month => {
        data[month] = parseFloat(formData.get(month) as string) || 0;
    });

    await transactionService.createTransaction(data);

    revalidatePath("/");
    revalidatePath("/transactions");
}

export async function updateTransactionAction(id: number, formData: FormData) {
    const despesa = formData.get("despesa") as string;

    if (!despesa) {
        throw new Error("O nome da despesa é obrigatório");
    }

    const months = [
        "janeiro", "fevereiro", "marco", "abril", "maio", "junho",
        "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"
    ];

    const data: any = {
        despesa,
    };

    months.forEach(month => {
        data[month] = parseFloat(formData.get(month) as string) || 0;
    });

    await transactionService.updateTransaction(id, data);

    revalidatePath("/");
    revalidatePath("/transactions");
}
