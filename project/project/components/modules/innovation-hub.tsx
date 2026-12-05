'use client'

import { useState, type FormEvent } from 'react'
import { ChevronRight, Plus, ThumbsUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, Input, Panel, Select } from '@/components/form'
import { sectors } from '@/lib/platform'
import { cn } from '@/lib/utils'

const stages = ['Idea', 'Research', 'Prototype', 'Pilot'] as const
type Stage = (typeof stages)[number]
type Idea = { id: number; title: string; sector: string; stage: Stage; votes: number }

const initial: Idea[] = [
  { id: 1, title: 'Trilingual homework tutor', sector: 'Education Technology', stage: 'Pilot', votes: 24 },
  { id: 2, title: 'Campus safety drone', sector: 'Robotics', stage: 'Prototype', votes: 15 },
  { id: 3, title: 'Phishing awareness simulator', sector: 'Cybersecurity', stage: 'Research', votes: 11 },
  { id: 4, title: 'Crop disease photo diagnosis', sector: 'Smart Agriculture', stage: 'Idea', votes: 19 },
  { id: 5, title: 'Anonymized incident heatmaps', sector: 'Smart Policing', stage: 'Research', votes: 8 },
  { id: 6, title: 'Clinic triage assistant', sector: 'Health Intelligence', stage: 'Idea', votes: 13 },
]

export function InnovationHub() {
  const [ideas, setIdeas] = useState(initial)
  const [voted, setVoted] = useState<Set<number>>(new Set())

  function addIdea(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const title = String(data.get('title') ?? '').trim()
    if (!title) return
    setIdeas((list) => [{ id: Date.now(), title, sector: String(data.get('sector')), stage: 'Idea', votes: 0 }, ...list])
    form.reset()
  }

  function advance(id: number) {
    setIdeas((list) =>
      list.map((i) => (i.id === id ? { ...i, stage: stages[Math.min(stages.indexOf(i.stage) + 1, stages.length - 1)] } : i)),
    )
  }

  function vote(id: number) {
    const has = voted.has(id)
    setVoted((v) => {
      const next = new Set(v)
      if (has) next.delete(id)
      else next.add(id)
      return next
    })
    setIdeas((list) => list.map((i) => (i.id === id ? { ...i, votes: i.votes + (has ? -1 : 1) } : i)))
  }

  return (
    <div className="flex flex-col gap-6">
      <Panel>
        <form onSubmit={addIdea} className="flex flex-col gap-4 md:flex-row md:items-end">
          <div className="flex-1">
            <Field label="New idea" htmlFor="idea-title">
              <Input id="idea-title" name="title" placeholder="Describe your idea in one line" required maxLength={80} />
            </Field>
          </div>
          <div className="md:w-56">
            <Field label="Sector" htmlFor="idea-sector">
              <Select id="idea-sector" name="sector">
                {sectors.map((s) => <option key={s.name}>{s.name}</option>)}
              </Select>
            </Field>
          </div>
          <Button type="submit" size="lg" className="h-10">
            <Plus aria-hidden="true" />
            Add idea
          </Button>
        </form>
      </Panel>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stages.map((stage) => {
          const items = ideas.filter((i) => i.stage === stage).sort((a, b) => b.votes - a.votes)
          return (
            <section key={stage} aria-labelledby={`stage-${stage}`} className="flex flex-col gap-3 rounded-xl border border-border bg-sidebar p-3">
              <h2 id={`stage-${stage}`} className="flex items-center justify-between px-1 text-sm font-semibold">
                {stage}
                <span className="font-mono text-xs text-muted-foreground">{items.length}</span>
              </h2>
              <ul className="flex flex-col gap-2">
                {items.map((i) => (
                  <li key={i.id} className="flex flex-col gap-3 rounded-lg border border-border bg-card p-3 animate-in fade-in duration-300">
                    <div className="flex flex-col gap-1">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-primary">{i.sector}</span>
                      <span className="text-sm font-medium">{i.title}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => vote(i.id)}
                        aria-pressed={voted.has(i.id)}
                        aria-label={`Upvote ${i.title}`}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs transition-colors',
                          voted.has(i.id) ? 'bg-primary/15 text-primary' : 'text-muted-foreground hover:bg-muted',
                        )}
                      >
                        <ThumbsUp className="size-3.5" aria-hidden="true" />
                        {i.votes}
                      </button>
                      {stage !== 'Pilot' && (
                        <button
                          type="button"
                          onClick={() => advance(i.id)}
                          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-muted hover:text-foreground"
                        >
                          Advance
                          <ChevronRight className="size-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </li>
                ))}
                {items.length === 0 && <li className="px-1 py-4 text-center text-xs text-muted-foreground">Empty</li>}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}
