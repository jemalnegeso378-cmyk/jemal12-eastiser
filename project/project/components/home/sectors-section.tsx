import { sectors } from '@/lib/platform'
import { cn } from '@/lib/utils'

export function SectorsSection() {
  return (
    <section id="sectors" className="border-y border-border/60 bg-sidebar">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 md:px-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-4">
          <p className="font-mono text-xs uppercase tracking-widest text-primary">Expansion roadmap</p>
          <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Engineered to grow into every advanced technology sector.
          </h2>
          <p className="leading-relaxed text-muted-foreground">
            EUIP uses a modular architecture: each sector plugs in as its own module, sharing identity,
            data governance and the intelligence core.
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
          {sectors.map((s) => (
            <li key={s.name} className="flex items-center justify-between gap-4 bg-sidebar px-5 py-5">
              <span className="font-medium">{s.name}</span>
              <span
                className={cn(
                  'font-mono text-[11px] uppercase tracking-wider',
                  s.status === 'Active' ? 'text-primary' : s.status === 'Pilot' ? 'text-signal' : 'text-muted-foreground',
                )}
              >
                {s.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
