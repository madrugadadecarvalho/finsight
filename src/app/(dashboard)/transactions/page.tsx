// src/app/(dashboard)/transactions/page.tsx
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { connectDB } from '@/lib/db'
import { Transaction } from '@/models/Transaction'
import TransactionForm from '@/components/shared/TransactionForm'

async function getTransactions(userId: string) {
  await connectDB()
  const transactions = await Transaction.find({ userId })
    .sort({ date: -1 })
    .lean()

  return transactions.map(t => ({
    ...t,
    _id: t._id.toString(),
    date: (t.date as Date).toISOString(),
  }))
}

export default async function TransactionsPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  })

  if (!session) redirect('/sign-in')

  const transactions = await getTransactions(session.user.id)

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-2xl font-bold">Transações</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Gerencie suas receitas e despesas
        </p>
      </div>

      <div className="rounded-lg border bg-card p-6">
        <h2 className="font-medium mb-4">Nova transação</h2>
        <TransactionForm />
      </div>

      <div className="rounded-lg border bg-card">
        <div className="px-6 py-4 border-b">
          <h2 className="font-medium">Histórico</h2>
        </div>
        {transactions.length === 0 ? (
          <p className="px-6 py-8 text-sm text-muted-foreground text-center">
            Nenhuma transação ainda.
          </p>
        ) : (
          transactions.map(t => (
            <div
              key={t._id}
              className="flex items-center justify-between px-6 py-3 border-b last:border-0"
            >
              <div>
                <p className="text-sm font-medium">{t.description}</p>
                <p className="text-xs text-muted-foreground">
                  {t.category} · {new Date(t.date).toLocaleDateString('pt-BR')}
                </p>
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