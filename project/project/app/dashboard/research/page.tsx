import type { Metadata } from 'next'
import { PageHeader } from '@/components/dashboard/page-header'
import { ResearchAssistant } from '@/components/modules/research-assistant'

export const metadata: Metadata = { title: 'Research Assistant — EATISERA AI' }

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Module 02"
        title="Research Assistant"
        description="Turn a question into a structured brief with findings, sources and next steps."
        integration="ai"
        note="Briefs use templated demo content; real research needs AI + web search."
      />
      <ResearchAssistant />
    </>
  )
}
