import {
  Bot,
  BookOpen,
  FileSearch,
  Languages,
  LayoutDashboard,
  Lightbulb,
  Microscope,
  Settings,
  type LucideIcon,
} from 'lucide-react'

export const demoUser = {
  name: 'Jemal Negeso',
  initials: 'JN',
  role: 'Founder, EATISERA TECHNOLOGY',
  email: 'jemal.negeso@eatisera.tech',
  plan: 'Founder Workspace',
  location: 'Addis Ababa, Ethiopia',
  joined: 'January 2026',
}

export type Integration = 'demo' | 'backend' | 'ai'

export type Module = {
  slug: string
  href: string
  title: string
  short: string
  description: string
  icon: LucideIcon
  integration: Integration
}

export const modules: Module[] = [
  {
    slug: 'assistant',
    href: '/dashboard/assistant',
    title: 'AI Assistant',
    short: 'Assistant',
    description: 'Conversational intelligence for planning, writing and problem solving.',
    icon: Bot,
    integration: 'ai',
  },
  {
    slug: 'research',
    href: '/dashboard/research',
    title: 'Research Assistant',
    short: 'Research',
    description: 'Structured research briefs with sources, findings and next steps.',
    icon: Microscope,
    integration: 'ai',
  },
  {
    slug: 'documents',
    href: '/dashboard/documents',
    title: 'Document Analyzer',
    short: 'Documents',
    description: 'Upload reports and policies to extract summaries, entities and risks.',
    icon: FileSearch,
    integration: 'ai',
  },
  {
    slug: 'translator',
    href: '/dashboard/translator',
    title: 'Language Translator',
    short: 'Translator',
    description: 'Translate between Afaan Oromo, Amharic and English.',
    icon: Languages,
    integration: 'ai',
  },
  {
    slug: 'knowledge',
    href: '/dashboard/knowledge',
    title: 'Knowledge Center',
    short: 'Knowledge',
    description: 'A curated library of guides, playbooks and technical references.',
    icon: BookOpen,
    integration: 'backend',
  },
  {
    slug: 'innovation',
    href: '/dashboard/innovation',
    title: 'Innovation Hub',
    short: 'Innovation',
    description: 'Track ideas and pilots across AI, security, robotics and education.',
    icon: Lightbulb,
    integration: 'backend',
  },
]

export const navItems: { href: string; label: string; icon: LucideIcon }[] = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  ...modules.map((m) => ({ href: m.href, label: m.short, icon: m.icon })),
  { href: '/dashboard/settings', label: 'Profile & Settings', icon: Settings },
]

export const sectors = [
  { name: 'Artificial Intelligence', status: 'Active' },
  { name: 'Cybersecurity', status: 'Roadmap' },
  { name: 'Smart Policing', status: 'Roadmap' },
  { name: 'Crime Prevention', status: 'Roadmap' },
  { name: 'Robotics', status: 'Roadmap' },
  { name: 'Education Technology', status: 'Pilot' },
  { name: 'Health Intelligence', status: 'Research' },
  { name: 'Smart Agriculture', status: 'Research' },
] as const

export function simulateLatency(ms = 900) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}
