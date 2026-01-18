"use client";

import { Transaction } from "@/types";
import { useMemo, useState, useEffect } from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useTheme } from "next-themes";

interface ChartsClientProps {
  transactions: Transaction[];
}

export default function ChartsClient({ transactions }: ChartsClientProps) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const data = useMemo(() => {
    return transactions
      .filter(t => t.despesa.toUpperCase() !== "TOTAL")
      .map(t => ({
        name: t.despesa,
        value: t.annual_total
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 10); // Show top 10 despesas (excluding total)
  }, [transactions]);

  const axisColor = mounted && (theme === "dark" || document.documentElement.classList.contains("dark")) ? "#cbd5e1" : "#0f172a";
  const gridColor = mounted && (theme === "dark" || document.documentElement.classList.contains("dark")) ? "#334155" : "#cbd5e1";

  return (
    <div className="w-full h-[400px] min-h-[400px]">
      <h3 className="text-lg font-bold mb-4 text-slate-900 text-left dark:text-white">Maiores Despesas (Anual)</h3>
      {data.length === 0 ? (
          <div className="flex h-full items-center justify-center text-slate-500 border-2 border-dashed rounded-lg dark:border-slate-800 dark:text-slate-400">
              Sem dados para exibir
          </div>
      ) : (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 20, right: 30, left: 40, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis 
            dataKey="name" 
            angle={-45} 
            textAnchor="end" 
            interval={0} 
            height={80} 
            tick={{ fill: axisColor, fontWeight: 600, fontSize: 12 }}
          />
          <YAxis tick={{ fill: axisColor, fontWeight: 600, fontSize: 12 }} />
          <Tooltip 
            contentStyle={{ 
                borderRadius: '8px', 
                border: '1px solid #cbd5e1', 
                fontWeight: 600,
                backgroundColor: mounted && theme === 'dark' ? '#0f172a' : '#ffffff',
                color: mounted && theme === 'dark' ? '#ffffff' : '#000000'
            }}
            formatter={(value) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value))}
          />
          <Legend wrapperStyle={{ paddingTop: '20px', fontWeight: 700 }} />
          <Bar dataKey="value" name="Valor Anual (R$)" fill="#ef4444" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
      )}
    </div>
  );
}
