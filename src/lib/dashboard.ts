// src/lib/dashboard.ts
import { connectDB } from '@/lib/db'
import { Transaction } from '@/models/Transaction'

export async function getDashboardData(userId: string) {
    await connectDB()

    const transactions = await Transaction.find({ userId }).sort({ date: -1 }).lean()

    const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0)

    const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0)

    const balance = totalIncome - totalExpenses

    // Gastos por categoria
    const byCategory = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => {
            acc[t.category] = (acc[t.category] ?? 0) + t.amount
            return acc
        }, {} as Record<string, number>)

    const categoryData = Object.entries(byCategory).map(([name, value]) => ({
        name,
        value,
    }))

    // Evolução mensal (últimos 6 meses)
    const monthlyMap = new Map<string, { income: number; expense: number }>()

    transactions.forEach(t => {
        const key = new Date(t.date).toLocaleDateString('pt-AO', {
            month: 'short',
            year: '2-digit',
        })
        if (!monthlyMap.has(key)) {
            monthlyMap.set(key, { income: 0, expense: 0 })
        }
        const entry = monthlyMap.get(key)!
        if (t.type === 'income') entry.income += t.amount
        else entry.expense += t.amount
    })

    const monthlyData = Array.from(monthlyMap.entries()).slice(-6).map(([month, values]) => ({ month, ...values }))

    return {
        totalIncome,
        totalExpenses,
        balance,
        categoryData,
        monthlyData,
        recentTransactions: transactions.slice(0, 5).map(t => ({
            ...t,
            _id: t._id.toString(),
            date: (t.date as Date).toISOString(),
        })),
    }
}