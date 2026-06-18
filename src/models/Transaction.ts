// src/models/Transaction.ts
import mongoose, { Schema, Document } from 'mongoose'

export interface ITransaction extends Document {
    description: string
    amount: number
    type: 'income' | 'expense'
    category: string
    date: Date
    userId: string
}

const TransactionSchema = new Schema<ITransaction>(
    {
        description: { type: String, required: true },
        amount: { type: Number, required: true },
        type: { type: String, enum: ['income', 'expense'], required: true },
        category: { type: String, required: true },
        date: { type: Date, required: true },
        userId: { type: String, required: true },
    },
    { timestamps: true }
)

// Evita recompilar o model em cada hot reload
export const Transaction =
    mongoose.models.Transaction ||
    mongoose.model<ITransaction>('Transaction', TransactionSchema)