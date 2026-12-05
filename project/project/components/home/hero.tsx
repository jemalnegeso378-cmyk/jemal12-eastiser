import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <Image
        src="/images/hero-core.png"
        alt=""
        fill
        priority
        className="object-cover object-right opacity-70"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/20" />
      <div className="absolute inset-0 grid-lines opacity-60" />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-8 px-4 py-24 md:px-8 md:py-36">
        <p className="flex w-fit items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary animate-in fade-in slide-in-from-bottom-2 duration-700">
          EATISERA TECHNOLOGY · EUIP v0.1
        </p>
        <h1 className="max-w-3xl text-balance text-4xl font-semibold leading-tight tracking-tight md:text-6xl animate-in fade-in slide-in-from-bottom-3 duration-700 fill-mode-both [animation-delay:120ms]">
          EATISERA Universal Intelligence Platform
        </h1>
        <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground animate-in fade-in slide-in-from-bottom-3 duration-700 fill-mode-both [animation-delay:240ms]">
          <span className="text-foreground">Your Intelligence. Your Innovation. Your Future.</span>{' '}
          One workspace for AI assistance, research, document intelligence and trilingual
          translation — built to expand into security, robotics and education.
        </p>
        <div className="flex flex-wrap gap-3 animate-in fade-in slide-in-from-bottom-3 duration-700 fill-mode-both [animation-delay:360ms]">
          <Link href="/register" className={cn(buttonVariants({ size: 'lg' }), 'h-11 px-5 text-base')}>
            Create your workspace
            <ArrowRight data-icon="inline-end" />
          </Link>
          <Link
            href="/dashboard"
            className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 px-5 text-base')}
          >
            View live demo
          </Link>
        </div>
        <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4 font-mono text-xs uppercase tracking-wider text-muted-foreground animate-in fade-in duration-700 fill-mode-both [animation-delay:480ms]">
          <div className="flex flex-col gap-1">
            <dt>Languages</dt>
            <dd className="text-foreground">Afaan Oromo · Amharic · English</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt>Founder</dt>
            <dd className="text-foreground">Jemal Negeso</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
