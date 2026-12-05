'use client'

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { Bot, Loader2, SendHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/form'
import { Avatar } from '@/components/brand'
import { demoUser, simulateLatency } from '@/lib/platform'
import { cn } from '@/lib/utils'

type Message = { id: number; role: 'user' | 'assistant'; content: string }

const suggestions = [
  'Draft a vision statement for EATISERA TECHNOLOGY',
  'How can AI support crime prevention ethically?',
  'Outline an EdTech pilot for rural schools',
]

function demoReply(prompt: string) {
  const p = prompt.toLowerCase()
  if (p.includes('vision'))
    return 'Here is a draft vision statement:\n\n"EATISERA TECHNOLOGY builds trusted, multilingual intelligence that empowers people and institutions across Africa to learn faster, stay safer and innovate with confidence."\n\nWant a shorter tagline version or a mission statement to accompany it?'
  if (p.includes('crime') || p.includes('police') || p.includes('security'))
    return 'Responsible AI for crime prevention rests on three pillars:\n\n1. Privacy by design — minimize personal data and anonymize by default.\n2. Human oversight — AI suggests, trained officers decide.\n3. Bias auditing — regularly test models against community demographics.\n\nA good first pilot: anonymized incident-pattern dashboards for resource planning, not individual targeting.'
  if (p.includes('school') || p.includes('edtech') || p.includes('education'))
    return 'EdTech pilot outline:\n\n• Scope: 5 rural schools, grades 7–8, 12 weeks.\n• Tool: offline-first tutor in Afaan Oromo, Amharic and English.\n• Metrics: weekly active learners, quiz improvement, teacher feedback.\n• Infrastructure: low-cost tablets synced via a local hub.\n\nShall I draft a budget table next?'
  return `I understand you're asking about: "${prompt}".\n\nIn this prototype my replies are simulated. Once a real AI model is connected (for example through the Vercel AI Gateway), I'll give full, context-aware answers here.`
}

export function AssistantChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: 'assistant',
      content: `Hello ${demoUser.name.split(' ')[0]}, I'm the EATISERA AI Assistant. How can I help you build the future today?`,
    },
  ])
  const [input, setInput] = useState('')
  const [pending, setPending] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, pending])

  async function send(text: string) {
    const content = text.trim()
    if (!content || pending) return
    setInput('')
    setMessages((m) => [...m, { id: Date.now(), role: 'user', content }])
    setPending(true)
    await simulateLatency(1000)
    setMessages((m) => [...m, { id: Date.now() + 1, role: 'assistant', content: demoReply(content) }])
    setPending(false)
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    send(input)
  }

  function onKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey && !(e.nativeEvent.isComposing || e.keyCode === 229)) {
      e.preventDefault()
      send(input)
    }
  }

  return (
    <div className="flex h-[calc(100dvh-20rem)] min-h-[28rem] flex-col overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex-1 overflow-y-auto p-4 md:p-6" aria-live="polite">
        <ul className="flex flex-col gap-5">
          {messages.map((m) => (
            <li key={m.id} className={cn('flex gap-3', m.role === 'user' && 'flex-row-reverse')}>
              {m.role === 'user' ? (
                <Avatar initials={demoUser.initials} size="sm" />
              ) : (
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                  <Bot className="size-4" aria-hidden="true" />
                </span>
              )}
              <div
                className={cn(
                  'max-w-[80%] whitespace-pre-line rounded-xl px-4 py-3 text-sm leading-relaxed',
                  m.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted',
                )}
              >
                <span className="sr-only">{m.role === 'user' ? 'You: ' : 'Assistant: '}</span>
                {m.content}
              </div>
            </li>
          ))}
          {pending && (
            <li className="flex items-center gap-3 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin text-primary" aria-hidden="true" />
              Thinking…
            </li>
          )}
        </ul>
        <div ref={endRef} />
      </div>

      {messages.length === 1 && (
        <div className="flex flex-wrap gap-2 px-4 pb-3 md:px-6">
          {suggestions.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => send(s)}
              className="rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <form onSubmit={onSubmit} className="flex items-end gap-2 border-t border-border p-3 md:p-4">
        <label htmlFor="chat-input" className="sr-only">
          Message the assistant
        </label>
        <Textarea
          id="chat-input"
          rows={1}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder="Ask anything…"
          className="max-h-40 min-h-10 resize-none"
        />
        <Button type="submit" size="icon-lg" className="size-10" disabled={!input.trim() || pending} aria-label="Send message">
          <SendHorizontal />
        </Button>
      </form>
    </div>
  )
}
