import type { Metadata } from 'next'
import { PageHeader } from '@/components/dashboard/page-header'
import { SettingsForm } from '@/components/modules/settings-form'

export const metadata: Metadata = { title: 'Profile & Settings — EATISERA AI' }

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Account"
        title="Profile & Settings"
        description="Manage your profile, preferences and platform integrations."
      />
      <SettingsForm />
    </>
  )
}
