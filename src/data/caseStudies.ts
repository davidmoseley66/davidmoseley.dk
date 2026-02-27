import type { CaseStudy } from '../types'

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ecommerce-rearchitecture',
    client: 'E-commerce Scale-up',
    period: '2023–2024',
    role: 'Lead Architect',
    summary:
      'Led the decomposition of a high-traffic monolith into independently deployable microservices, eliminating a critical scaling bottleneck ahead of a peak trading season.',
    outcomes: [
      'Reduced deployment lead time from 2 weeks to same-day',
      'Achieved 99.97% uptime through rolling deployments',
      'Enabled three teams to ship independently without coordination overhead',
    ],
    tags: ['Microservices', 'TypeScript', 'Node.js', 'PostgreSQL', 'RabbitMQ'],
  },
  {
    id: 'saas-api-buildout',
    client: 'B2B SaaS Start-up',
    period: '2022–2023',
    role: 'Full-Stack Engineer',
    summary:
      'Greenfield build of a multi-tenant API platform and companion React dashboard, from zero to first paying customers in six months.',
    outcomes: [
      'Delivered MVP on schedule within a 2-person engineering team',
      'Designed multi-tenant data isolation model adopted as company standard',
      'Integrated third-party billing and auth, reducing in-house maintenance burden',
    ],
    tags: ['React', 'Node.js', 'TypeScript', 'PostgreSQL', 'REST'],
  },
  {
    id: 'frontend-modernisation',
    client: 'Enterprise Financial Services',
    period: '2021–2022',
    role: 'Front-End Lead',
    summary:
      'Incrementally migrated a legacy jQuery codebase to React within a live production environment, with zero downtime and no user-facing regression.',
    outcomes: [
      'Reduced front-end bundle size by 58%',
      'Cut page interaction response time from 800ms to under 100ms',
      'Established a component library adopted across four product squads',
    ],
    tags: ['React', 'TypeScript', 'Webpack', 'Jest', 'Storybook'],
  },
]
