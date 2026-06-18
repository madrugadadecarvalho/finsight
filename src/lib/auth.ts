// src/lib/auth.ts
import { betterAuth } from 'better-auth'
import { mongodbAdapter } from 'better-auth/adapters/mongodb'
import { MongoClient } from 'mongodb'

const client = new MongoClient(process.env.MONGODB_URI!)
const db = client.db('finsight')

export const auth = betterAuth({
    database: mongodbAdapter(db),

    emailAndPassword: {
        enabled: true,
        minPasswordLength: 8,
    },

    session: {
        expiresIn: 60 * 60 * 24 * 7, // 7 dias em segundos
    },
})

// Tipo da sessão — usado em Server Components
export type Session = typeof auth.$Infer.Session