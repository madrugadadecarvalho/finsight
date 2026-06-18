// src/app/(dashboard)/dashboard/page.tsx
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getDashboardData } from '@/lib/dashboard'
import SummaryCard from '@/components/shared/SummaryCard'
import MonthlyChart from '@/components/charts/MonthlyChart'
import CategoryChart from '@/components/charts/CategoryChart'

export default async function DashboardPage() {
    const session = await auth.api.getSession({
        headers: await headers(),
    })

    if (!session) redirect('/sign-in')

    const data = await getDashboardData(session.user.id)

    return (
        <div className="flex flex-col gap-6">
            <div>
                <h1 className="text-2xl font-bold">Dashboard</h1>
                <p className="text-sm text-muted-foreground mt-1">
                    Olá, {session.user.name}
                </p>
            </div>

            {/* Cards de resumo */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <SummaryCard title="Saldo" value={data.balance} type="balance" />
                <SummaryCard title="Receitas" value={data.totalIncome} type="income" />
                <SummaryCard title="Despesas" value={data.totalExpenses} type="expense" />
            </div>

            {/* Gráficos */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <MonthlyChart data={data.monthlyData} />
                <CategoryChart data={data.categoryData} />
            </div>

            {/* Transações recentes */}
            <div className="rounded-lg border bg-card">
                <div className="px-6 py-4 border-b">
                    <h2 className="font-medium">Transações Recentes</h2>
                </div>
                {data.recentTransactions.length === 0 ? (
                    <p className="px-6 py-8 text-sm text-muted-foreground text-center">
                        Nenhuma transação ainda.
                    </p>
                ) : (
                    data.recentTransactions.map(t => (
                        <div
                            key={t._id}
                            className="flex items-center justify-between px-6 py-3 border-b last:border-0"
                        >
                            <div>
                                <p className="text-sm font-medium">{t.description}</p>
                                <p className="text-xs text-muted-foreground">{t.category}</p>
                            </div>
                            <span className={t.type === 'income' ? 'text-green-600' : 'text-red-500'}>
                                {t.type === 'income' ? '+' : '-'}
                                {Math.abs(t.amount).toLocaleString('pt-BR', {
                                    style: 'currency',
                                    currency: 'BRL',
                                })}
                            </span>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}