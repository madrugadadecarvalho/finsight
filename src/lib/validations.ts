// src/lib/validations.ts
import { z } from 'zod'

export const transactionSchema = z.object({
    description: z.string().min(1, 'Descrição obrigatória'),
    amount: z.number().positive('Valor deve ser positivo'),
    type: z.enum(['income', 'expense']),
    category: z.string().min(1, 'Categoria obrigatória'),
    date: z.string().datetime({ message: 'Data inválida' }),
})

export type TransactionInput = z.infer<typeof transactionSchema>