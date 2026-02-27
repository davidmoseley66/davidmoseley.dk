import { useEffect, useState } from 'react'

function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return reduced
}

export default function Hero() {
  const reducedMotion = useReducedMotion()

  const animClass = (delay: string) => {
    if (reducedMotion) return 'opacity-100'
    return `opacity-0 animate-fade-up ${delay}`
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-brand-black dot-grid bg-hero-glow overflow-hidden"
    >
      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto px-6 gap-8">
        {/* Eyebrow badge */}
        <span
          className={[
            'inline-flex items-center border border-brand-border text-brand-accent bg-brand-surface rounded-full px-4 py-1.5 text-sm font-medium',
            animClass(''),
          ].join(' ')}
        >
          Available for projects · Denmark &amp; Remote
        </span>

        {/* Main heading */}
        <h1
          className={[
            'text-display-xl font-bold text-brand-white leading-tight',
            animClass('animation-delay-150'),
          ].join(' ')}
        >
          Architect.{' '}
          <span className="text-brand-accent">Builder.</span>{' '}
          Problem Solver.
        </h1>

        {/* Subheading */}
        <p
          className={[
            'text-xl text-brand-muted max-w-2xl mx-auto leading-relaxed',
            animClass('animation-delay-300'),
          ].join(' ')}
        >
          I help companies design and build software systems that scale — from
          architecture decisions to production-ready code.
        </p>

        {/* CTA buttons */}
        <div
          className={[
            'flex flex-wrap items-center justify-center gap-4',
            animClass('animation-delay-450'),
          ].join(' ')}
        >
          <a
            href="#case-studies"
            className="bg-brand-accent text-brand-black font-semibold px-6 py-3 rounded-lg hover:bg-brand-accent/90 transition-colors duration-200"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="border border-brand-border text-brand-white font-semibold px-6 py-3 rounded-lg hover:border-brand-accent hover:text-brand-accent transition-colors duration-200"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  )
}
