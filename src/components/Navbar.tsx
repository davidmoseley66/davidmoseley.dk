import { useState, useEffect, useRef } from 'react'
import { NavLink } from '../types'

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#case-studies' },
  { label: 'Contact', href: '#contact' },
]

const SECTION_IDS = ['hero', 'about', 'services', 'case-studies', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('hero')
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sectionElements: Element[] = []

    observerRef.current = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      {
        threshold: 0.4,
        rootMargin: '-20% 0px -60% 0px',
      }
    )

    for (const id of SECTION_IDS) {
      const el = document.getElementById(id)
      if (el) {
        observerRef.current.observe(el)
        sectionElements.push(el)
      }
    }

    return () => {
      if (observerRef.current) {
        for (const el of sectionElements) {
          observerRef.current.unobserve(el)
        }
        observerRef.current.disconnect()
      }
    }
  }, [])

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  return (
    <header
      className={[
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-brand-black/90 backdrop-blur-sm border-b border-brand-border'
          : 'bg-transparent',
      ].join(' ')}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#hero"
          className="flex items-center gap-2 select-none"
          onClick={handleLinkClick}
        >
          <span className="text-xl font-bold text-brand-accent">DM</span>
          <span className="text-brand-white font-medium">David Moseley</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.replace('#', '')
            const isActive = activeSection === sectionId
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={[
                    'text-sm font-medium transition-colors duration-200',
                    isActive
                      ? 'text-brand-accent'
                      : 'text-brand-muted hover:text-brand-white',
                  ].join(' ')}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#contact"
          className="hidden md:inline-flex bg-brand-accent text-brand-black font-semibold px-4 py-2 rounded-lg hover:bg-brand-accent/90 transition-colors duration-200"
        >
          Let&apos;s Talk
        </a>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden flex flex-col justify-center items-center w-9 h-9 gap-1.5 group"
        >
          <span
            className={[
              'block w-6 h-0.5 bg-brand-white transition-all duration-300 origin-center',
              mobileOpen ? 'rotate-45 translate-y-2' : '',
            ].join(' ')}
          />
          <span
            className={[
              'block w-6 h-0.5 bg-brand-white transition-all duration-300',
              mobileOpen ? 'opacity-0 scale-x-0' : '',
            ].join(' ')}
          />
          <span
            className={[
              'block w-6 h-0.5 bg-brand-white transition-all duration-300 origin-center',
              mobileOpen ? '-rotate-45 -translate-y-2' : '',
            ].join(' ')}
          />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div
        className={[
          'md:hidden overflow-hidden transition-all duration-300 ease-in-out',
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0',
          'bg-brand-black/95 backdrop-blur-sm border-b border-brand-border',
        ].join(' ')}
      >
        <ul className="flex flex-col px-6 py-4 gap-1">
          {NAV_LINKS.map((link) => {
            const sectionId = link.href.replace('#', '')
            const isActive = activeSection === sectionId
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={handleLinkClick}
                  className={[
                    'block py-3 text-base font-medium transition-colors duration-200 border-b border-brand-border/50 last:border-none',
                    isActive
                      ? 'text-brand-accent'
                      : 'text-brand-muted hover:text-brand-white',
                  ].join(' ')}
                >
                  {link.label}
                </a>
              </li>
            )
          })}
          <li className="pt-3">
            <a
              href="#contact"
              onClick={handleLinkClick}
              className="inline-flex bg-brand-accent text-brand-black font-semibold px-4 py-2 rounded-lg hover:bg-brand-accent/90 transition-colors duration-200"
            >
              Let&apos;s Talk
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
