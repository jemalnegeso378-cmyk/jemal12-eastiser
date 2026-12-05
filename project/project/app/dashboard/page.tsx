import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Mail, MapPin, CalendarDays } from 'lucide-react'
import { Avatar, IntegrationBadge } from '@/components/brand'
import { Panel } from '@/components/form'
import { demoUser, modules, sectors } from '@/lib/platform'

export const metadata: Metadata = { title: 'Dashboard — EATISERA AI' }

const activity = [
  { module: 'Translator', text: 'Translated "Welcome to EATISERA" into Afaan Oromo', time: '12 min ago' },
  { module: 'Research', text: 'Generated brief: AI adoption in East African education', time: '1 h ago' },
  { module: 'Documents', text: 'Analyzed "Smart Policing Pilot Proposal.txt"', time: 'Yesterday' },
  { module: 'Innovation', text: 'Moved "Campus Safety Drone" to Prototype', time: '2 days ago' },
]

const usage = [
  { label: 'Assistant sessions', value: 48 },
  { label: 'Documents analyzed', value: 17 },
  { label: 'Translations', value: 132 },
  { label: 'Active ideas', value: 9 },
]

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <section className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 md:p-8">
        <div className="absolute inset-0 grid-lines opacity-70" aria-hidden="true" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-5">
            <Avatar initials={demoUser.initials} size="lg" />
            <div className="flex flex-col gap-1">
              <p className="font-mono text-xs uppercase tracking-widest text-primary">Welcome back</p>
              <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">{demoUser.name}</h1>
              <p className="text-sm text-muted-foreground">{demoUser.role}</p>
            </div>
          </div>
          <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-primary" aria-hidden="true" />
              {demoUser.email}
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="size-4 text-primary" aria-hidden="true" />
              {demoUser.location}
            </li>
            <li className="flex items-center gap-2">
              <CalendarDays className="size-4 text-primary" aria-hidden="true" />
              Member since {demoUser.joined}
            </li>
          </ul>
        </div>
      </section>

      <Panel aria-labelledby="usage-heading">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h2 id="usage-heading" className="font-semibold">This month</h2>
          <IntegrationBadge type="demo" />
        </div>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-4">
          {usage.map((u) => (
            <div key={u.label} className="flex flex-col gap-1 bg-card p-4">
              <dt className="text-xs text-muted-foreground">{u.label}</dt>
              <dd className="font-heading text-2xl font-semibold">{u.value}</dd>
            </div>
          ))}
        </dl>
      </Panel>

      <section aria-labelledby="modules-heading" className="flex flex-col gap-4">
        <h2 id="modules-heading" className="font-semibold">Intelligence modules</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((m) => (
            <li key={m.slug}>
              <Link
                href={m.href}
                className="group flex h-full items-start gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/60 hover:bg-accent/40"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary">
                  <m.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1">
                  <span className="flex items-center justify-between gap-2 font-medium">
                    {m.title}
                    <ArrowUpRight className="size-4 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{m.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <Panel aria-labelledby="activity-heading">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2 id="activity-heading" className="font-semibold">Recent activity</h2>
            <IntegrationBadge type="demo" />
          </div>
          <ol className="flex flex-col divide-y divide-border">
            {activity.map((a) => (
              <li key={a.text} className="flex flex-col gap-1 py-3 first:pt-0 last:pb-0">
                <span className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-primary">{a.module}</span>
                  <span className="text-xs text-muted-foreground">{a.time}</span>
                </span>
                <span className="text-sm">{a.text}</span>
              </li>
            ))}
          </ol>
        </Panel>
        <Panel aria-labelledby="roadmap-heading">
          <h2 id="roadmap-heading" className="mb-4 font-semibold">Sector roadmap</h2>
          <ul className="flex flex-col gap-2.5">
            {sectors.map((s) => (
              <li key={s.name} className="flex items-center justify-between gap-2 text-sm">
                <span>{s.name}</span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                  {s.status}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  )
}
