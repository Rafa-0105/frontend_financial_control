import { transactionService } from "@/services/transactionService";
import ChartsClient from "./ChartsClient";

export default async function FinancialCharts() {
  const transactions = await transactionService.getTransactions();
  
  // Data processing for charts (grouping by date or category)
  // For this example, let's pass raw transactions and let client chart handle simple aggregation or do it here.
  
  return <ChartsClient transactions={transactions} />;
}
