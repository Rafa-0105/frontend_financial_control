import FinancialCharts from "@/components/reports/FinancialCharts";

export default function ReportsPage() {
  return (
    <div className="container mx-auto p-4 md:p-6 space-y-8">
      <div>
         <h2 className="text-3xl font-bold tracking-tight">Relatórios</h2>
         <p className="text-muted-foreground">Visualize seus dados financeiros.</p>
      </div>

      <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6">
        <FinancialCharts />
      </div>
    </div>
  );
}
