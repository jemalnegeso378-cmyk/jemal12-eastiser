import type { Metadata } from 'next'
import { PageHeader } from '@/components/dashboard/page-header'
import { DocumentAnalyzer } from '@/components/modules/document-analyzer'

export const metadata: Metadata = { title: 'Document Analyzer — EATISERA AI' }

export default function DocumentsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Module 03"
        title="Document Analyzer"
        description="Extract statistics, key terms, figures and compliance flags from reports and proposals."
        integration="ai"
        note="Text statistics run in your browser now; AI summaries and PDF/DOCX parsing need integration."
      />
      <DocumentAnalyzer />
    </>
  )
}
