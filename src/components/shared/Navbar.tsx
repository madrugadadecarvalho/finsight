// src/components/shared/Sidebar.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, ArrowLeftRight, LogOut } from 'lucide-react'
import { signOut } from '@/lib/auth-client'
import { useRouter } from 'next/navigation'

const links = [
    { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/transactions', label: 'Transações', icon: ArrowLeftRight },
]

export default function Sidebar() {
    const pathname = usePathname()
    const router = useRouter()

    async function handleSignOut() {
        await signOut()
        router.push('/sign-in')
    }

    return (
        <aside className="flex h-screen w-60 flex-col border-r bg-background px-4 py-6">
            <p className="px-2 text-lg font-bold mb-8">Finsight</p>

            <nav className="flex flex-col gap-1 flex-1">
                {links.map(({ href, label, icon: Icon }) => (
                    <Link
                        key={href}
                        href={href}
                        className={
                            `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors
                            ${pathname === href
                                ? 'bg-primary text-primary-foreground'
                                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                            }`
                        }
                    >
                        <Icon className="h-4 w-4" />
                        {label}
                    </Link>
                ))}
            </nav>

            <button
                onClick={handleSignOut}
                className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            >
                <LogOut className="h-4 w-4" />
                Sair
            </button>
        </aside>
    )
}