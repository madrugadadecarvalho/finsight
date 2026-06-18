// src/lib/db.ts
import mongoose from 'mongoose'

const MONGODB_URI = process.env.MONGODB_URI!

if (!MONGODB_URI) {
    throw new Error('MONGODB_URI não definida no .env.local')
}

// Isso evita criar múltiplas conexões em desenvolvimento
// O Next.js recarrega módulos constantemente no hot reload
// Sem esse cache, você abriria centenas de conexões com o banco
declare global {
    var mongoose: {
        conn: typeof import('mongoose') | null
        promise: Promise<typeof import('mongoose')> | null
    }
}

const cached = global.mongoose ?? { conn: null, promise: null }
global.mongoose = cached

export async function connectDB() {
    if (cached.conn) return cached.conn

    if (!cached.promise) {
        cached.promise = mongoose.connect(MONGODB_URI).then(m => m)
    }

    cached.conn = await cached.promise
    return cached.conn
}