import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function CtaSection() {
  return (
    <section id="vision" className="mx-auto max-w-7xl px-4 py-24 md:px-8">
      <div className="relative overflow-hidden rounded-2xl border border-primary/40 bg-primary/10 p-8 md:p-14">
        <div className="absolute inset-0 grid-lines" aria-hidden="true" />
        <div className="relative flex flex-col gap-6 md:max-w-2xl">
          <blockquote className="text-balance font-heading text-2xl font-medium leading-snug md:text-3xl">
            {'“Intelligence should speak our languages, solve our problems and belong to our future.”'}
          </blockquote>
          <p className="text-sm text-muted-foreground">Jemal Negeso — Founder, EATISERA TECHNOLOGY</p>
          <div className="flex flex-wrap gap-3">
            <Link href="/register" className={cn(buttonVariants({ size: 'lg' }), 'h-11 px-5')}>
              Join EATISERA AI
            </Link>
            <Link href="/login" className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-11 px-5')}>
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
