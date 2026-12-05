'use client'

import { useState, type FormEvent } from 'react'
import { ExternalLink, Loader2, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, Input, Panel, Select } from '@/components/form'
import { IntegrationBadge } from '@/components/brand'
import { simulateLatency } from '@/lib/platform'

type Brief = {
  topic: string
  depth: string
  summary: string
  findings: string[]
  sources: { title: string; publisher: string }[]
  next: string[]
}

function buildBrief(topic: string, depth: string): Brief {
  return {
    topic,
    depth,
    summary: `${topic} is an emerging priority for institutions in East Africa. This ${depth.toLowerCase()} brief maps the current landscape, key opportunities, and the risks to manage before scaling.`,
    findings: [
      `Adoption of ${topic.toLowerCase()} is accelerating where mobile connectivity and local-language tools are available.`,
      'Capacity building and data governance are the most cited barriers to scale.',
      'Public–private partnerships shorten pilot-to-production timelines.',
      ...(depth === 'Comprehensive'
        ? ['Measurement frameworks are inconsistent; shared KPIs would enable comparison across pilots.']
        : []),
    ],
    sources: [
      { title: 'Digital Transformation Strategy for Africa', publisher: 'African Union (demo source)' },
      { title: 'State of AI in Emerging Markets', publisher: 'Research Institute (demo source)' },
      { title: 'Responsible Technology Guidelines', publisher: 'UNESCO (demo source)' },
    ],
    next: [
      'Interview three local stakeholders to validate findings.',
      'Define pilot success metrics and data-sharing agreements.',
      'Draft a funding proposal for a 6-month pilot.',
    ],
  }
}

export function ResearchAssistant() {
  const [brief, setBrief] = useState<Brief | null>(null)
  const [pending, setPending] = useState(false)

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const topic = String(data.get('topic') ?? '').trim()
    if (!topic) return
    setPending(true)
    await simulateLatency(1200)
    setBrief(buildBrief(topic, String(data.get('depth'))))
    setPending(false)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[22rem_1fr]">
      <Panel className="h-fit">
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <Field label="Research topic" htmlFor="topic">
            <Input id="topic" name="topic" placeholder="e.g. AI in Ethiopian agriculture" defaultValue="AI adoption in East African education" required />
          </Field>
          <Field label="Depth" htmlFor="depth">
            <Select id="depth" name="depth" defaultValue="Standard">
              <option>Quick</option>
              <option>Standard</option>
              <option>Comprehensive</option>
            </Select>
          </Field>
          <Button type="submit" size="lg" className="h-10" disabled={pending}>
            {pending ? <Loader2 className="animate-spin" aria-hidden="true" /> : <Sparkles aria-hidden="true" />}
            Generate brief
          </Button>
        </form>
      </Panel>

      <Panel aria-live="polite" className="min-h-80">
        {!brief && !pending && (
          <div className="grid h-full min-h-64 place-items-center text-center text-sm text-muted-foreground">
            Enter a topic to generate a structured research brief.
          </div>
        )}
        {pending && (
          <div className="flex flex-col gap-3" aria-label="Generating brief">
            {[80, 95, 60, 90, 70].map((w, i) => (
              <div key={i} className="h-3 animate-pulse rounded bg-muted" style={{ width: `${w}%` }} />
            ))}
          </div>
        )}
        {brief && !pending && (
          <article className="flex flex-col gap-6">
            <header className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-primary">{brief.depth} brief</span>
                <IntegrationBadge type="ai" />
              </div>
              <h2 className="text-xl font-semibold">{brief.topic}</h2>
              <p className="leading-relaxed text-muted-foreground">{brief.summary}</p>
            </header>
            <section>
              <h3 className="mb-2 text-sm font-semibold">Key findings</h3>
              <ul className="flex flex-col gap-2 text-sm leading-relaxed">
                {brief.findings.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h3 className="mb-2 text-sm font-semibold">Sources</h3>
              <ul className="flex flex-col gap-2">
                {brief.sources.map((s) => (
                  <li key={s.title} className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2 text-sm">
                    <span>
                      {s.title} <span className="text-muted-foreground">— {s.publisher}</span>
                    </span>
                    <ExternalLink className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-muted-foreground">
                Sources are placeholders. Live citations require a search API and AI integration.
              </p>
            </section>
            <section>
              <h3 className="mb-2 text-sm font-semibold">Recommended next steps</h3>
              <ol className="flex list-decimal flex-col gap-1.5 pl-5 text-sm leading-relaxed">
                {brief.next.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ol>
            </section>
          </article>
        )}
      </Panel>
    </div>
  )
}
