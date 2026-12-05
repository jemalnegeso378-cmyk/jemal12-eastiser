import Link from 'next/link'
import { cn } from '@/lib/utils'
import type { Integration } from '@/lib/platform'

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn('flex items-center gap-2.5 font-heading', className)}
      aria-label="EATISERA AI home"
    >
      <span
        aria-hidden="true"
        className="grid size-8 place-items-center rounded-lg border border-primary/50 bg-primary/15 font-mono text-xs font-bold text-primary"
      >
        E
      </span>
      <span className="flex flex-col leading-none">
        <span className="text-sm font-semibold tracking-[0.18em]">EATISERA</span>
        <span className="text-[10px] tracking-[0.3em] text-muted-foreground">AI · EUIP</span>
      </span>
    </Link>
  )
}

const integrationCopy: Record<Integration, { label: string; title: string }> = {
  demo: { label: 'Demo data', title: 'Uses local demo data' },
  backend: { label: 'Requires backend', title: 'Needs a database / API to persist data' },
  ai: { label: 'Requires AI integration', title: 'Responses are simulated until a real AI model is connected' },
}

export function IntegrationBadge({
  type,
  className,
}: {
  type: Integration
  className?: string
}) {
  const copy = integrationCopy[type]
  return (
    <span
      title={copy.title}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider',
        type === 'demo'
          ? 'border-border text-muted-foreground'
          : 'border-signal/40 bg-signal/10 text-signal',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn('size-1.5 rounded-full', type === 'demo' ? 'bg-muted-foreground' : 'bg-signal')}
      />
      {copy.label}
    </span>
  )
}

export function Avatar({ initials, size = 'md' }: { initials: string; size?: 'sm' | 'md' | 'lg' }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid shrink-0 place-items-center rounded-full bg-primary font-heading font-semibold text-primary-foreground ring-2 ring-primary/30',
        size === 'sm' && 'size-8 text-xs',
        size === 'md' && 'size-10 text-sm',
        size === 'lg' && 'size-20 text-2xl',
      )}
    >
      {initials}
    </span>
  )
}
