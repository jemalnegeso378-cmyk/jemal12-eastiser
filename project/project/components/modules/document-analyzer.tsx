'use client'

import { useMemo, useState, type ChangeEvent } from 'react'
import { FileUp, ScanText } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Panel, Textarea } from '@/components/form'
import { IntegrationBadge } from '@/components/brand'

const sample = `Smart Policing Pilot Proposal. EATISERA TECHNOLOGY proposes a six-month pilot to support community safety in Adama using anonymized incident data. The system will visualize patterns to help planners allocate patrol resources more effectively. Privacy is a core requirement: no facial recognition will be used and all personal data will be removed before analysis. Success will be measured by response times, community satisfaction surveys and transparency reports. The estimated budget is 2.4 million birr, covering software, training and independent auditing.`

const stopwords = new Set(
  'the a an and or of to in on for with by is are be will be as at from that this all no it its using more before into over'.split(' '),
)

function analyze(text: string) {
  const words = text.match(/[\p{L}\p{N}'-]+/gu) ?? []
  const sentences = text.split(/(?<=[.!?።])\s+/).filter((s) => s.trim())
  const freq = new Map<string, number>()
  for (const w of words) {
    const k = w.toLowerCase()
    if (k.length > 3 && !stopwords.has(k)) freq.set(k, (freq.get(k) ?? 0) + 1)
  }
  const keywords = [...freq.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8)
  const numbers = text.match(/\d[\d.,]*\s?(million|billion|birr|%|months?)?/gi) ?? []
  const riskTerms = ['privacy', 'personal data', 'budget', 'surveillance', 'facial recognition', 'risk'].filter((t) =>
    text.toLowerCase().includes(t),
  )
  return {
    words: words.length,
    sentences: sentences.length,
    minutes: Math.max(1, Math.round(words.length / 220)),
    summary: sentences.slice(0, 2).join(' '),
    keywords,
    numbers: [...new Set(numbers.map((n) => n.trim()))].slice(0, 6),
    riskTerms,
  }
}

export function DocumentAnalyzer() {
  const [text, setText] = useState(sample)
  const [fileName, setFileName] = useState('Smart Policing Pilot Proposal.txt')
  const [error, setError] = useState('')
  const result = useMemo(() => (text.trim() ? analyze(text) : null), [text])

  function onFile(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    if (!/\.(txt|md|csv)$/i.test(file.name)) {
      setError('This prototype reads .txt, .md and .csv files. PDF and DOCX parsing requires a backend service.')
      return
    }
    setError('')
    const reader = new FileReader()
    reader.onload = () => {
      setText(String(reader.result ?? ''))
      setFileName(file.name)
    }
    reader.readAsText(file)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Panel className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold">Document</h2>
          <label className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-border px-3 text-sm hover:bg-muted focus-within:ring-3 focus-within:ring-primary/40">
            <FileUp className="size-4" aria-hidden="true" />
            Upload file
            <input type="file" accept=".txt,.md,.csv" className="sr-only" onChange={onFile} />
          </label>
        </div>
        <p className="font-mono text-xs text-muted-foreground">{fileName || 'Pasted text'}</p>
        <label htmlFor="doc-text" className="sr-only">
          Document text
        </label>
        <Textarea
          id="doc-text"
          value={text}
          onChange={(e) => {
            setText(e.target.value)
            setFileName('')
          }}
          rows={14}
          className="min-h-72"
        />
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <div className="flex gap-2">
          <Button variant="outline" size="lg" onClick={() => { setText(''); setFileName('') }}>
            Clear
          </Button>
          <Button variant="ghost" size="lg" onClick={() => { setText(sample); setFileName('Smart Policing Pilot Proposal.txt') }}>
            Load sample
          </Button>
        </div>
      </Panel>

      <Panel aria-live="polite" className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-semibold">
            <ScanText className="size-4 text-primary" aria-hidden="true" />
            Analysis
          </h2>
          <span className="font-mono text-[11px] uppercase tracking-wider text-primary">Runs locally · live</span>
        </div>
        {!result ? (
          <p className="text-sm text-muted-foreground">Paste text or upload a file to analyze it.</p>
        ) : (
          <>
            <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-lg border border-border bg-border">
              {[
                ['Words', result.words],
                ['Sentences', result.sentences],
                ['Read time', `${result.minutes} min`],
              ].map(([k, v]) => (
                <div key={k} className="flex flex-col gap-1 bg-card p-3">
                  <dt className="text-xs text-muted-foreground">{k}</dt>
                  <dd className="font-heading text-lg font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
            <section className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold">Key terms</h3>
              <ul className="flex flex-wrap gap-2">
                {result.keywords.map(([k, n]) => (
                  <li key={k} className="rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 text-xs">
                    {k} <span className="text-muted-foreground">×{n}</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold">Figures detected</h3>
              <p className="text-sm text-muted-foreground">
                {result.numbers.length ? result.numbers.join(' · ') : 'None found.'}
              </p>
            </section>
            <section className="flex flex-col gap-2">
              <h3 className="text-sm font-semibold">Compliance flags</h3>
              <p className="text-sm text-muted-foreground">
                {result.riskTerms.length ? `Mentions: ${result.riskTerms.join(', ')}` : 'No flagged terms.'}
              </p>
            </section>
            <section className="flex flex-col gap-2 rounded-lg border border-dashed border-signal/40 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold">Summary (extractive)</h3>
                <IntegrationBadge type="ai" />
              </div>
              <p className="text-sm leading-relaxed">{result.summary}</p>
              <p className="text-xs text-muted-foreground">
                Abstractive summaries, entity extraction and risk scoring need an AI model.
              </p>
            </section>
          </>
        )}
      </Panel>
    </div>
  )
}
