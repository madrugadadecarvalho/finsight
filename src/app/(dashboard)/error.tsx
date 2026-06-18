// src/app/(dashboard)/error.tsx
'use client' // obrigatório — error boundaries precisam ser Client Components

export default function Error({ error, reset }: { error: Error, reset: () => void }) {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4">
            <p className="text-destructive">Algo deu errado.</p>
            <button
                onClick={reset}
                className="text-sm underline text-muted-foreground"
            >
                Tentar novamente
            </button>
        </div>
    )
}