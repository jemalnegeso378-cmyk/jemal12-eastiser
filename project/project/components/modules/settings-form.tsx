'use client'

import { useState, type FormEvent } from 'react'
import { Check, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, IntegrationBadge } from '@/components/brand'
import { Field, Input, Panel, Select } from '@/components/form'
import { demoUser, simulateLatency } from '@/lib/platform'

const integrations = [
  { name: 'Authentication & accounts', detail: 'Better Auth + Neon Postgres', type: 'backend' as const },
  { name: 'Language model', detail: 'Vercel AI Gateway', type: 'ai' as const },
  { name: 'Document storage', detail: 'Vercel Blob', type: 'backend' as const },
  { name: 'Translation model', detail: 'Afaan Oromo / Amharic capable model', type: 'ai' as const },
]

function Toggle({ id, label, description, defaultChecked }: { id: string; label: string; description: string; defaultChecked?: boolean }) {
  return (
    <label htmlFor={id} className="flex cursor-pointer items-start justify-between gap-4 py-3">
      <span className="flex flex-col gap-0.5">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-xs text-muted-foreground">{description}</span>
      </span>
      <input id={id} type="checkbox" defaultChecked={defaultChecked} className="peer sr-only" />
      <span
        aria-hidden="true"
        className="relative mt-0.5 h-5 w-9 shrink-0 rounded-full bg-muted transition-colors after:absolute after:left-0.5 after:top-0.5 after:size-4 after:rounded-full after:bg-foreground after:transition-transform peer-checked:bg-primary peer-checked:after:translate-x-4 peer-focus-visible:ring-3 peer-focus-visible:ring-primary/40"
      />
    </label>
  )
}

export function SettingsForm() {
  const [status, setStatus] = useState<'idle' | 'saving' | 'saved'>('idle')

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setStatus('saving')
    await simulateLatency(700)
    setStatus('saved')
    setTimeout(() => setStatus('idle'), 2000)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <form onSubmit={onSubmit} className="flex flex-col gap-6">
        <Panel className="flex flex-col gap-5">
          <div className="flex items-center gap-4">
            <Avatar initials={demoUser.initials} size="lg" />
            <div>
              <h2 className="text-lg font-semibold">{demoUser.name}</h2>
              <p className="text-sm text-muted-foreground">{demoUser.role}</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Full name" htmlFor="s-name">
              <Input id="s-name" defaultValue={demoUser.name} autoComplete="name" />
            </Field>
            <Field label="Email" htmlFor="s-email">
              <Input id="s-email" type="email" defaultValue={demoUser.email} autoComplete="email" />
            </Field>
            <Field label="Role" htmlFor="s-role">
              <Input id="s-role" defaultValue={demoUser.role} />
            </Field>
            <Field label="Location" htmlFor="s-location">
              <Input id="s-location" defaultValue={demoUser.location} />
            </Field>
            <Field label="Interface language" htmlFor="s-lang">
              <Select id="s-lang" defaultValue="en">
                <option value="en">English</option>
                <option value="om">Afaan Oromo</option>
                <option value="am">Amharic</option>
              </Select>
            </Field>
          </div>
        </Panel>

        <Panel>
          <h2 className="font-semibold">Preferences</h2>
          <div className="divide-y divide-border">
            <Toggle id="p-email" label="Email digests" description="Weekly summary of activity across modules." defaultChecked />
            <Toggle id="p-history" label="Save AI history" description="Keep assistant and research sessions for reference." defaultChecked />
            <Toggle id="p-beta" label="Early access modules" description="Preview Cybersecurity and Robotics as they launch." />
          </div>
        </Panel>

        <div className="flex items-center gap-3">
          <Button type="submit" size="lg" className="h-10 px-5" disabled={status === 'saving'}>
            {status === 'saving' && <Loader2 className="animate-spin" aria-hidden="true" />}
            {status === 'saved' && <Check aria-hidden="true" />}
            {status === 'saved' ? 'Saved' : 'Save changes'}
          </Button>
          <p className="text-xs text-muted-foreground" aria-live="polite">
            {status === 'saved' ? 'Saved for this session (demo).' : 'Saving persists once a backend is connected.'}
          </p>
        </div>
      </form>

      <Panel className="h-fit">
        <h2 className="mb-1 font-semibold">Integrations</h2>
        <p className="mb-4 text-sm text-muted-foreground">What it takes to turn this prototype into production.</p>
        <ul className="flex flex-col gap-3">
          {integrations.map((i) => (
            <li key={i.name} className="flex flex-col gap-2 rounded-lg border border-border p-3">
              <div className="flex flex-col">
                <span className="text-sm font-medium">{i.name}</span>
                <span className="text-xs text-muted-foreground">{i.detail}</span>
              </div>
              <IntegrationBadge type={i.type} className="w-fit" />
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
