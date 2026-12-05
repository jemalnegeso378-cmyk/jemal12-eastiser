import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { modules } from '@/lib/platform'
import { IntegrationBadge } from '@/components/brand'

export function ModulesSection() {
  return (
    <section id="platform" className="mx-auto max-w-7xl px-4 py-24 md:px-8">
      <div className="flex flex-col gap-4 md:max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">The platform</p>
        <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Six intelligence modules. One secure workspace.
        </h2>
        <p className="leading-relaxed text-muted-foreground">
          Each module runs today as an interactive prototype. Badges show exactly which capabilities
          still need a backend or a real AI model connected.
        </p>
      </div>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {modules.map((m) => (
          <li key={m.slug}>
            <Link
              href={m.href}
              className="group flex h-full flex-col gap-6 rounded-xl border border-border bg-card p-6 transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:bg-accent/40 focus-visible:outline-2 focus-visible:outline-primary"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-11 place-items-center rounded-lg bg-primary/15 text-primary">
                  <m.icon className="size-5" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <div className="flex flex-1 flex-col gap-2">
                <h3 className="text-lg font-semibold">{m.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{m.description}</p>
              </div>
              <IntegrationBadge type={m.integration} className="w-fit" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
