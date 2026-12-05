'use client'

import { useState } from 'react'
import { ArrowLeftRight, Check, Copy, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Panel, Select, Textarea } from '@/components/form'
import { IntegrationBadge } from '@/components/brand'
import { simulateLatency } from '@/lib/platform'

type Lang = 'en' | 'om' | 'am'

const languages: Record<Lang, string> = {
  en: 'English',
  om: 'Afaan Oromo',
  am: 'Amharic (አማርኛ)',
}

const phrasebook: Record<Lang, string>[] = [
  { en: 'Hello', om: 'Akkam', am: 'ሰላም' },
  { en: 'Good morning', om: 'Akkam bulte', am: 'እንደምን አደርክ' },
  { en: 'How are you?', om: 'Akkam jirta?', am: 'እንዴት ነህ?' },
  { en: 'I am fine', om: 'Nagaa dha', am: 'ደህና ነኝ' },
  { en: 'Thank you', om: 'Galatoomi', am: 'አመሰግናለሁ' },
  { en: 'Welcome', om: 'Baga nagaan dhuftan', am: 'እንኳን ደህና መጡ' },
  { en: 'What is your name?', om: 'Maqaan kee eenyu?', am: 'ስምህ ማን ነው?' },
  { en: 'My name is Jemal', om: 'Maqaan koo Jemal', am: 'ስሜ ጀማል ነው' },
  { en: 'Goodbye', om: 'Nagaatti', am: 'ደህና ሁን' },
  { en: 'Peace', om: 'Nagaa', am: 'ሰላም' },
  { en: 'Knowledge', om: 'Beekumsa', am: 'እውቀት' },
  { en: 'Technology', om: 'Teknooloojii', am: 'ቴክኖሎጂ' },
]

const normalize = (s: string) => s.trim().toLowerCase().replace(/[?.!።]+$/u, '')

function lookup(text: string, from: Lang, to: Lang) {
  const key = normalize(text)
  const entry = phrasebook.find((p) => normalize(p[from]) === key)
  return entry ? entry[to] : null
}

export function Translator() {
  const [from, setFrom] = useState<Lang>('en')
  const [to, setTo] = useState<Lang>('om')
  const [text, setText] = useState('Welcome')
  const [output, setOutput] = useState('')
  const [missing, setMissing] = useState(false)
  const [pending, setPending] = useState(false)
  const [copied, setCopied] = useState(false)

  async function translate(value = text, f = from, t = to) {
    if (!value.trim()) return
    setPending(true)
    await simulateLatency(500)
    const result = f === t ? value : lookup(value, f, t)
    setOutput(result ?? '')
    setMissing(result === null)
    setPending(false)
  }

  function swap() {
    setFrom(to)
    setTo(from)
    if (output) {
      setText(output)
      setOutput(text)
    }
  }

  async function copy() {
    await navigator.clipboard.writeText(output)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <div className="flex flex-col gap-6">
      <Panel className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end gap-3">
          <div className="flex min-w-40 flex-1 flex-col gap-1.5">
            <label htmlFor="from" className="text-sm font-medium">From</label>
            <Select id="from" value={from} onChange={(e) => setFrom(e.target.value as Lang)}>
              {Object.entries(languages).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </Select>
          </div>
          <Button variant="outline" size="icon-lg" className="size-10" onClick={swap} aria-label="Swap languages">
            <ArrowLeftRight />
          </Button>
          <div className="flex min-w-40 flex-1 flex-col gap-1.5">
            <label htmlFor="to" className="text-sm font-medium">To</label>
            <Select id="to" value={to} onChange={(e) => setTo(e.target.value as Lang)}>
              {Object.entries(languages).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
            </Select>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor="source-text" className="sr-only">Text to translate</label>
            <Textarea
              id="source-text"
              rows={6}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type text to translate…"
              className="min-h-40 text-base"
            />
            <Button size="lg" className="h-10" onClick={() => translate()} disabled={pending || !text.trim()}>
              {pending && <Loader2 className="animate-spin" aria-hidden="true" />}
              Translate
            </Button>
          </div>
          <div
            aria-live="polite"
            className="relative flex min-h-40 flex-col gap-2 rounded-lg border border-border bg-muted/40 p-3"
          >
            <span className="font-mono text-[11px] uppercase tracking-wider text-primary">{languages[to]}</span>
            {missing ? (
              <div className="flex flex-col gap-2">
                <IntegrationBadge type="ai" className="w-fit" />
                <p className="text-sm leading-relaxed text-muted-foreground">
                  This phrase isn&apos;t in the offline phrasebook. Free-form translation needs a translation model
                  connected. Try a phrase below.
                </p>
              </div>
            ) : (
              <p className="whitespace-pre-line text-lg leading-relaxed">{output}</p>
            )}
            {output && !missing && (
              <Button variant="ghost" size="sm" className="absolute right-2 top-2" onClick={copy} aria-label="Copy translation">
                {copied ? <Check /> : <Copy />}
              </Button>
            )}
          </div>
        </div>
      </Panel>

      <Panel>
        <h2 className="mb-1 font-semibold">Offline phrasebook</h2>
        <p className="mb-4 text-sm text-muted-foreground">Verified phrases that translate instantly. Click to use.</p>
        <ul className="flex flex-wrap gap-2">
          {phrasebook.map((p) => (
            <li key={p.en}>
              <button
                type="button"
                onClick={() => {
                  setText(p[from])
                  translate(p[from])
                }}
                className="rounded-full border border-border px-3 py-1.5 text-sm transition-colors hover:border-primary hover:bg-primary/10"
              >
                {p[from]}
              </button>
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
