// src/app/api/transactions/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { connectDB } from '@/lib/db'
import { Transaction } from '@/models/Transaction'
import { transactionSchema } from '@/lib/validations'

export async function GET() {
    const session = await auth.api.getSession({
        headers: await headers(),
    })

    if (!session) {
        return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    await connectDB()

    const transactions = await Transaction.find({ userId: session.user.id })
        .sort({ date: -1 })
        .limit(50)
        .lean()

    return NextResponse.json({
        data: transactions.map(t => ({
            ...t,
            _id: t._id.toString(),
            date: (t.date as Date).toISOString(),
        })),
    })
}

export async function POST(request: NextRequest) {
    const session = await auth.api.getSession({
        headers: await headers(),
    })

    if (!session) {
        return NextResponse.json({ error: 'Não autorizado' }, { status: 401 })
    }

    await connectDB()

    const body = await request.json()
    const parsed = transactionSchema.safeParse(body)

    if (!parsed.success) {
        return NextResponse.json(
            { error: parsed.error.flatten().fieldErrors },
            { status: 400 }
        )
    }

    const transaction = await Transaction.create({
        ...parsed.data,
        userId: session.user.id,
        date: new Date(parsed.data.date),
    })

    return NextResponse.json({ data: transaction }, { status: 201 })
}