export interface ServiceCard {
  id: string
  icon: string
  title: string
  description: string
  tags: string[]
}

export interface CaseStudy {
  id: string
  client: string
  period: string
  role: string
  summary: string
  outcomes: string[]
  tags: string[]
}

export interface NavLink {
  label: string
  href: string
}

export type ContactFormStatus = 'idle' | 'submitting' | 'success' | 'error'

export interface ContactFormState {
  name: string
  email: string
  company: string
  message: string
}
