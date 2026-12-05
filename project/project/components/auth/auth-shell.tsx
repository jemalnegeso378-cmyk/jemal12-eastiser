import Image from 'next/image'
import type { ReactNode } from 'react'

export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex items-center justify-center px-6 py-12">{children}</div>
      <aside className="relative hidden overflow-hidden border-l border-border lg:block">
        <Image src="/images/hero-core.png" alt="" fill className="object-cover" priority />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-12">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">EATISERA TECHNOLOGY</p>
          <p className="max-w-md text-balance font-heading text-3xl font-semibold leading-tight">
            Your Intelligence. Your Innovation. Your Future.
          </p>
        </div>
      </aside>
    </main>
  )
}
