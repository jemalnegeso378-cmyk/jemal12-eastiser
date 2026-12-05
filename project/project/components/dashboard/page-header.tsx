import type { ReactNode } from 'react'
import { IntegrationBadge } from '@/components/brand'
import type { Integration } from '@/lib/platform'

export function PageHeader({
  eyebrow,
  title,
  description,
  integration,
  note,
  actions,
}: {
  eyebrow: string
  title: string
  description: string
  integration?: Integration
  note?: ReactNode
  actions?: ReactNode
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-2">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">{eyebrow}</p>
        <h1 className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">{title}</h1>
        <p className="max-w-2xl text-pretty leading-relaxed text-muted-foreground">{description}</p>
        {(integration || note) && (
          <div className="mt-1 flex flex-wrap items-center gap-3">
            {integration && <IntegrationBadge type={integration} />}
            {note && <p className="text-xs text-muted-foreground">{note}</p>}
          </div>
        )}
      </div>
      {actions}
    </div>
  )
}
