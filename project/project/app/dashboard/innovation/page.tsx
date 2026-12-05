import type { Metadata } from 'next'
import { PageHeader } from '@/components/dashboard/page-header'
import { InnovationHub } from '@/components/modules/innovation-hub'

export const metadata: Metadata = { title: 'Innovation Hub — EATISERA AI' }

export default function InnovationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Module 06"
        title="Innovation Hub"
        description="Capture ideas and move them from research to pilot across every sector."
        integration="backend"
        note="Changes are kept in this session only; persistence needs a database."
      />
      <InnovationHub />
    </>
  )
}
