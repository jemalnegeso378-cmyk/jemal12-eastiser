import type { Metadata } from 'next'
import { PageHeader } from '@/components/dashboard/page-header'
import { Translator } from '@/components/modules/translator'

export const metadata: Metadata = { title: 'Language Translator — EATISERA AI' }

export default function TranslatorPage() {
  return (
    <>
      <PageHeader
        eyebrow="Module 04"
        title="Language Translator"
        description="Translate between Afaan Oromo, Amharic and English."
        integration="ai"
        note="Phrasebook entries work offline; open-ended text needs a translation model."
      />
      <Translator />
    </>
  )
}
