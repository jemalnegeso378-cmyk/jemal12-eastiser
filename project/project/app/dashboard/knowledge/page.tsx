import type { Metadata } from 'next'
import { PageHeader } from '@/components/dashboard/page-header'
import { KnowledgeCenter } from '@/components/modules/knowledge-center'

export const metadata: Metadata = { title: 'Knowledge Center — EATISERA AI' }

export default function KnowledgePage() {
  return (
    <>
      <PageHeader
        eyebrow="Module 05"
        title="Knowledge Center"
        description="Guides, playbooks and technical references for every EATISERA sector."
        integration="backend"
        note="Articles are demo content; publishing and editing need a CMS or database."
      />
      <KnowledgeCenter />
    </>
  )
}
