'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Input } from '@/components/form'
import { cn } from '@/lib/utils'

const articles = [
  { title: 'Getting started with EUIP', category: 'Platform', minutes: 4, excerpt: 'Set up your workspace, invite collaborators and tour the six intelligence modules.' },
  { title: 'Writing effective prompts', category: 'AI', minutes: 6, excerpt: 'Frame goals, context and constraints so the assistant returns precise, usable answers.' },
  { title: 'Responsible AI principles', category: 'AI', minutes: 8, excerpt: 'Fairness, transparency and human oversight guidelines followed across EATISERA products.' },
  { title: 'Data privacy checklist', category: 'Security', minutes: 5, excerpt: 'Minimize, anonymize and secure data before it enters any analysis pipeline.' },
  { title: 'Threat modeling for small teams', category: 'Security', minutes: 10, excerpt: 'A lightweight STRIDE walkthrough for identifying risks in new systems.' },
  { title: 'Designing an EdTech pilot', category: 'Education', minutes: 7, excerpt: 'From school selection to learning metrics: a repeatable pilot template.' },
  { title: 'Local-language content guide', category: 'Education', minutes: 5, excerpt: 'Best practices for writing learning content in Afaan Oromo and Amharic.' },
  { title: 'Intro to robotics prototyping', category: 'Robotics', minutes: 9, excerpt: 'Choosing microcontrollers, sensors and frameworks for your first robot.' },
]

const categories = ['All', ...new Set(articles.map((a) => a.category))]

export function KnowledgeCenter() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return articles.filter(
      (a) =>
        (category === 'All' || a.category === category) &&
        (!q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)),
    )
  }, [query, category])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
          <label htmlFor="kb-search" className="sr-only">Search articles</label>
          <Input id="kb-search" type="search" placeholder="Search guides…" value={query} onChange={(e) => setQuery(e.target.value)} className="pl-9" />
        </div>
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
              className={cn(
                'rounded-full border px-3 py-1.5 text-sm transition-colors',
                category === c ? 'border-primary bg-primary text-primary-foreground' : 'border-border text-muted-foreground hover:text-foreground',
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-muted-foreground" aria-live="polite">{results.length} articles</p>

      <ul className="grid gap-4 md:grid-cols-2">
        {results.map((a) => (
          <li key={a.title}>
            <article className="flex h-full flex-col gap-3 rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/60">
              <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider">
                <span className="text-primary">{a.category}</span>
                <span className="text-muted-foreground">{a.minutes} min read</span>
              </div>
              <h2 className="font-semibold">{a.title}</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">{a.excerpt}</p>
            </article>
          </li>
        ))}
      </ul>
      {results.length === 0 && (
        <p className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
          No articles match your search.
        </p>
      )}
    </div>
  )
}
