// src/components/shared/TransactionForm.tsx
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const categories = [
    'Alimentação', 'Transporte', 'Moradia', 'Saúde',
    'Educação', 'Lazer', 'Trabalho', 'Outros',
]

export default function TransactionForm() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setError('')
        setLoading(true)

        const form = e.currentTarget
        const getValue = (name: string) =>
            (form.elements.namedItem(name) as HTMLInputElement).value

        const payload = {
            description: getValue('description'),
            amount: parseFloat(getValue('amount')),
            type: getValue('type'),
            category: getValue('category'),
            date: new Date(getValue('date')).toISOString(),
        }

        const res = await fetch('/api/transactions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload),
        })

        const data = await res.json();

        if (!res.ok) {
            setError('Erro ao salvar transação. Verifique os campos.')
            setLoading(false)
            return
        }

        form.reset()
        setLoading(false)
        router.refresh() // ← atualiza os Server Components sem recarregar a página
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium">Descrição</label>
                    <input
                        name="description"
                        required
                        className="rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium">Valor (R$)</label>
                    <input
                        name="amount"
                        type="number"
                        step="0.01"
                        min="0.01"
                        required
                        className="rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                    />
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium">Tipo</label>
                    <select
                        name="type"
                        required
                        className="rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                    >
                        <option value="income">Receita</option>
                        <option value="expense">Despesa</option>
                    </select>
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium">Categoria</label>
                    <select
                        name="category"
                        required
                        className="rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                    >
                        {categories.map(c => (
                            <option key={c} value={c}>{c}</option>
                        ))}
                    </select>
                </div>

                <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-medium">Data</label>
                    <input
                        name="date"
                        type="date"
                        required
                        className="rounded-md border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring"
                    />
                </div>
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <button
                type="submit"
                disabled={loading}
                className="self-start rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
                {loading ? 'Salvando...' : 'Adicionar transação'}
            </button>
        </form>
    )
}