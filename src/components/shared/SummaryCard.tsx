// src/components/shared/SummaryCard.tsx
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react'

interface Props {
    title: string
    value: number
    type: 'balance' | 'income' | 'expense'
}

const config = {
    balance: { icon: Wallet, color: 'text-blue-600' },
    income: { icon: TrendingUp, color: 'text-green-600' },
    expense: { icon: TrendingDown, color: 'text-red-500' },
}

export default function SummaryCard({ title, value, type }: Props) {
    const { icon: Icon, color } = config[type]

    return (
        <div className="rounded-lg border bg-card p-6">
            <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">{title}</p>
                <Icon className={`h-5 w-5 ${color}`} />
            </div>
            <p className={`mt-2 text-2xl font-bold ${color}`}>
                {value.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
            </p>
        </div>
    )
}