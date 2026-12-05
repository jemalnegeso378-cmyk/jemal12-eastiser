import { SiteHeader } from '@/components/home/site-header'
import { Hero } from '@/components/home/hero'
import { ModulesSection } from '@/components/home/modules-section'
import { SectorsSection } from '@/components/home/sectors-section'
import { CtaSection } from '@/components/home/cta-section'
import { SiteFooter } from '@/components/home/site-footer'

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <ModulesSection />
        <SectorsSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  )
}
