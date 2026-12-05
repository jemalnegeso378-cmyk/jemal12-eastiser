'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { Logo } from '@/components/brand'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const links = [
  { href: '#platform', label: 'Platform' },
  { href: '#sectors', label: 'Sectors' },
  { href: '#vision', label: 'Vision' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-8"
      >
        <Logo />
        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden items-center gap-2 md:flex">
          <Link href="/login" className={buttonVariants({ variant: 'ghost', size: 'lg' })}>
            Sign in
          </Link>
          <Link href="/register" className={cn(buttonVariants({ size: 'lg' }), 'px-4')}>
            Get started
          </Link>
        </div>
        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg border border-border md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>
      {open && (
        <div id="mobile-nav" className="flex flex-col gap-2 border-t border-border px-4 py-4 md:hidden">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
          <div className="flex gap-2 pt-2">
            <Link href="/login" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'flex-1')}>
              Sign in
            </Link>
            <Link href="/register" className={cn(buttonVariants({ size: 'lg' }), 'flex-1')}>
              Get started
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
