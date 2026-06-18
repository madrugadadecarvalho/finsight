// src/components/charts/MonthlyChart.tsx
'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, } from 'recharts'

interface Props {
    data: { month: string; income: number; expense: number }[]
}

export default function MonthlyChart({ data }: Props) {
    return (
        <div className="rounded-lg border bg-card p-6">
            <h2 className="text-sm font-medium text-muted-foreground mb-4">
                Receitas vs Despesas
            </h2>
            <ResponsiveContainer width="100%" height={280}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                    <YAxis tick={{ fontSize: 12 }} />
                    <Tooltip
                        formatter={(value: number) =>
                            value.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })
                        }
                    />
                    <Legend />
                    <Bar dataKey="income" name="Receita" fill="#16a34a" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="expense" name="Despesa" fill="#dc2626" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}