import { Logo } from '@/components/brand'

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-8">
        <Logo />
        <p className="text-sm text-muted-foreground">
          {'© 2026 EATISERA TECHNOLOGY. Founded by Jemal Negeso. Frontend prototype — demo data only.'}
        </p>
      </div>
    </footer>
  )
}
