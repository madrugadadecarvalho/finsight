// src/components/charts/CategoryChart.tsx
'use client'

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend, } from 'recharts'

const COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#3b82f6', '#8b5cf6']

interface Props {
    data: { name: string; value: number }[]
}

export default function CategoryChart({ data }: Props) {
    return (
        <div className="rounded-lg border bg-card p-6">
            <h2 className="text-sm font-medium text-muted-foreground mb-4">
                Gastos por Categoria
            </h2>
            <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        dataKey="value"
                    >
                        {data.map((_, index) => (
                            <Cell key={index} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip
                        formatter={(value: number) =>
                            value.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })
                        }
                    />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    )
}