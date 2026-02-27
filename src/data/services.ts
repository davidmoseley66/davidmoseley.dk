import type { ServiceCard } from '../types'

export const SERVICES: ServiceCard[] = [
  {
    id: 'software-architecture',
    icon: '⬡',
    title: 'Software Architecture',
    description:
      'Designing resilient, scalable systems from the ground up. Whether you need to decompose a monolith, define service boundaries, or establish API contracts, I bring a pragmatic, patterns-first approach to every engagement.',
    tags: ['TypeScript', 'Node.js', 'REST', 'gRPC'],
  },
  {
    id: 'full-stack-development',
    icon: '◈',
    title: 'Full-Stack Development',
    description:
      'End-to-end delivery of web products — from polished React frontends to robust Node.js backends. Strongly typed throughout, test-covered, and built for teams to maintain long after go-live.',
    tags: ['React', 'Node.js', 'TypeScript', 'PostgreSQL'],
  },
]
