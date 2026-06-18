// src/lib/auth-client.ts
import { createAuthClient } from 'better-auth/react'

export const authClient = createAuthClient({
    baseURL: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
})

// Exporta os hooks e métodos mais usados
export const { signIn, signUp, signOut, useSession } = authClient;