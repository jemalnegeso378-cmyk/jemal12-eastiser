import type { Metadata } from 'next'
import { PageHeader } from '@/components/dashboard/page-header'
import { AssistantChat } from '@/components/modules/assistant-chat'

export const metadata: Metadata = { title: 'AI Assistant — EATISERA AI' }

export default function AssistantPage() {
  return (
    <>
      <PageHeader
        eyebrow="Module 01"
        title="AI Assistant"
        description="Plan, write and solve problems in conversation."
        integration="ai"
        note="Replies are simulated until a language model is connected."
      />
      <AssistantChat />
    </>
  )
}
