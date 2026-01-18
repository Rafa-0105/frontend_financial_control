"use client";

import { useAnalytics } from "@/hooks/useExpenses";
import { formatCurrency } from "@/lib/utils";
import { Loader2, TrendingUp, TrendingDown, DollarSign, Calendar } from "lucide-react";
import {
    LineChart,
    Line,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Legend,
} from "recharts";

export function AnalyticsDashboard() {
    const { data: analytics, isLoading, error } = useAnalytics();

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-96">
                <Loader2 className="h-8 w-8 animate-spin text-emerald-600" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="text-center">
                    <p className="text-red-600 font-semibold mb-2">Erro ao carregar analytics</p>
                    <p className="text-sm text-slate-600">{error.message}</p>
                </div>
            </div>
        );
    }

    if (!analytics) return null;

    return (
        <div className="space-y-6">
            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white rounded-lg border shadow-sm p-6 dark:bg-slate-950 dark:border-slate-800">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Total Anual</p>
                            <p className="text-2xl font-bold text-slate-900 mt-1 dark:text-white">
                                {formatCurrency(analytics.total_annual)}
                            </p>
                        </div>
                        <div className="bg-emerald-100 p-3 rounded-full dark:bg-emerald-900/30">
                            <DollarSign className="h-6 w-6 text-emerald-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg border shadow-sm p-6 dark:bg-slate-950 dark:border-slate-800">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Média Mensal</p>
                            <p className="text-2xl font-bold text-slate-900 mt-1 dark:text-white">
                                {formatCurrency(analytics.average_monthly)}
                            </p>
                        </div>
                        <div className="bg-blue-100 p-3 rounded-full dark:bg-blue-900/30">
                            <Calendar className="h-6 w-6 text-blue-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg border shadow-sm p-6 dark:bg-slate-950 dark:border-slate-800">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Mês Mais Caro</p>
                            <p className="text-lg font-bold text-red-600 mt-1 dark:text-red-400">
                                {analytics.trends.most_expensive_month}
                            </p>
                            <p className="text-sm text-slate-600 dark:text-slate-500">
                                {formatCurrency(analytics.trends.most_expensive_amount)}
                            </p>
                        </div>
                        <div className="bg-red-100 p-3 rounded-full dark:bg-red-900/30">
                            <TrendingUp className="h-6 w-6 text-red-600" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg border shadow-sm p-6 dark:bg-slate-950 dark:border-slate-800">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-slate-600 dark:text-slate-400">Mês Mais Barato</p>
                            <p className="text-lg font-bold text-green-600 mt-1 dark:text-green-400">
                                {analytics.trends.cheapest_month}
                            </p>
                            <p className="text-sm text-slate-600 dark:text-slate-500">
                                {formatCurrency(analytics.trends.cheapest_amount)}
                            </p>
                        </div>
                        <div className="bg-green-100 p-3 rounded-full dark:bg-green-900/30">
                            <TrendingDown className="h-6 w-6 text-green-600" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Monthly Evolution Chart */}
                <div className="bg-white rounded-lg border shadow-sm p-6 dark:bg-slate-950 dark:border-slate-800">
                    <h3 className="font-bold text-slate-900 mb-4 dark:text-white">Evolução Mensal</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={analytics.monthly_totals}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="month" />
                            <YAxis />
                            <Tooltip
                                formatter={(value: any) => formatCurrency(Number(value) || 0)}
                            />
                            <Legend />
                            <Line
                                type="monotone"
                                dataKey="total"
                                stroke="#10b981"
                                strokeWidth={2}
                                name="Total"
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                {/* Top Expenses Chart */}
                <div className="bg-white rounded-lg border shadow-sm p-6 dark:bg-slate-950 dark:border-slate-800">
                    <h3 className="font-bold text-slate-900 mb-4 dark:text-white">Top 10 Despesas</h3>
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={analytics.top_expenses} layout="vertical">
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis type="number" />
                            <YAxis dataKey="despesa" type="category" width={100} />
                            <Tooltip
                                formatter={(value: any) => formatCurrency(Number(value) || 0)}
                            />
                            <Legend />
                            <Bar
                                dataKey="annual_total"
                                fill="#3b82f6"
                                name="Total Anual"
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
