'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, type ReactNode } from 'react'
import { LogOut, Menu, X } from 'lucide-react'
import { Avatar, Logo } from '@/components/brand'
import { demoUser, navItems } from '@/lib/platform'
import { cn } from '@/lib/utils'

function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  return (
    <ul className="flex flex-col gap-1">
      {navItems.map((item) => {
        const active =
          item.href === '/dashboard' ? pathname === '/dashboard' : pathname.startsWith(item.href)
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                active
                  ? 'bg-sidebar-accent font-medium text-sidebar-accent-foreground'
                  : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground',
              )}
            >
              <item.icon
                className={cn('size-4', active ? 'text-primary' : '')}
                aria-hidden="true"
              />
              {item.label}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

function UserCard() {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-sidebar-border p-3">
      <Avatar initials={demoUser.initials} size="sm" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{demoUser.name}</p>
        <p className="truncate text-xs text-muted-foreground">{demoUser.plan}</p>
      </div>
      <Link
        href="/login"
        aria-label="Sign out"
        className="grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
      >
        <LogOut className="size-4" aria-hidden="true" />
      </Link>
    </div>
  )
}

export function AppShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex min-h-dvh">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-6 border-r border-sidebar-border bg-sidebar p-4 lg:flex">
        <Logo className="px-2 pt-1" />
        <nav aria-label="Workspace" className="flex-1 overflow-y-auto">
          <NavList />
        </nav>
        <UserCard />
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
          <button
            type="button"
            aria-label="Close navigation"
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="relative flex h-full w-72 flex-col gap-6 border-r border-sidebar-border bg-sidebar p-4 animate-in slide-in-from-left duration-200">
            <div className="flex items-center justify-between">
              <Logo className="px-2" />
              <button
                type="button"
                aria-label="Close navigation"
                onClick={() => setOpen(false)}
                className="grid size-9 place-items-center rounded-lg hover:bg-sidebar-accent"
              >
                <X className="size-5" />
              </button>
            </div>
            <nav aria-label="Workspace mobile" className="flex-1 overflow-y-auto">
              <NavList onNavigate={() => setOpen(false)} />
            </nav>
            <UserCard />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background/85 px-4 backdrop-blur-md lg:hidden">
          <button
            type="button"
            aria-label="Open navigation"
            onClick={() => setOpen(true)}
            className="grid size-9 place-items-center rounded-lg border border-border"
          >
            <Menu className="size-5" />
          </button>
          <Logo />
          <Link href="/dashboard/settings" aria-label="Profile and settings">
            <Avatar initials={demoUser.initials} size="sm" />
          </Link>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 md:px-8 md:py-10">{children}</main>
      </div>
    </div>
  )
}
