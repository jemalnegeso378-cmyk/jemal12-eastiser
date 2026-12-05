'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, type FormEvent } from 'react'
import { Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Field, Input } from '@/components/form'
import { IntegrationBadge, Logo } from '@/components/brand'
import { demoUser, simulateLatency } from '@/lib/platform'

export function AuthForm({ mode }: { mode: 'login' | 'register' }) {
  const router = useRouter()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState('')
  const isRegister = mode === 'register'

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const password = String(data.get('password') ?? '')
    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    if (isRegister && password !== String(data.get('confirm') ?? '')) {
      setError('Passwords do not match.')
      return
    }
    setError('')
    setPending(true)
    await simulateLatency(800)
    router.push('/dashboard')
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-8">
      <Logo />
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          {isRegister ? 'Create your workspace' : 'Welcome back'}
        </h1>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {isRegister
            ? 'Join the EATISERA Universal Intelligence Platform.'
            : 'Sign in to your EATISERA AI workspace.'}
        </p>
        <IntegrationBadge type="backend" className="mt-1 w-fit" />
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate={false}>
        {isRegister && (
          <Field label="Full name" htmlFor="name">
            <Input id="name" name="name" autoComplete="name" defaultValue={demoUser.name} required />
          </Field>
        )}
        <Field label="Email" htmlFor="email">
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            defaultValue={demoUser.email}
            required
          />
        </Field>
        <Field
          label="Password"
          htmlFor="password"
          hint={isRegister ? 'At least 8 characters.' : undefined}
        >
          <Input
            id="password"
            name="password"
            type="password"
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            defaultValue="demo-password"
            required
          />
        </Field>
        {isRegister && (
          <Field label="Confirm password" htmlFor="confirm">
            <Input
              id="confirm"
              name="confirm"
              type="password"
              autoComplete="new-password"
              defaultValue="demo-password"
              required
            />
          </Field>
        )}

        {error && (
          <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
            {error}
          </p>
        )}

        <Button type="submit" size="lg" className="h-11 text-base" disabled={pending}>
          {pending && <Loader2 className="animate-spin" aria-hidden="true" />}
          {isRegister ? 'Create account' : 'Sign in'}
        </Button>
        <p className="text-xs leading-relaxed text-muted-foreground">
          Prototype: any credentials open the demo workspace for {demoUser.name}. Real accounts require
          an authentication backend (e.g. Better Auth + database).
        </p>
      </form>

      <p className="text-sm text-muted-foreground">
        {isRegister ? 'Already have an account? ' : 'New to EATISERA AI? '}
        <Link href={isRegister ? '/login' : '/register'} className="font-medium text-primary hover:underline">
          {isRegister ? 'Sign in' : 'Create an account'}
        </Link>
      </p>
    </div>
  )
}
