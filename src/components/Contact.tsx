import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import type { ContactFormState, ContactFormStatus } from '../types'

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/PLACEHOLDER_FORM_ID'

const initialFormData: ContactFormState = {
  name: '',
  email: '',
  company: '',
  message: '',
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormState>(initialFormData)
  const [status, setStatus] = useState<ContactFormStatus>('idle')

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('submitting')

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setStatus('success')
        setFormData(initialFormData)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputClass =
    'bg-brand-surface border border-brand-border rounded-lg px-4 py-3 text-brand-white placeholder:text-brand-muted w-full focus:outline-none focus:border-brand-accent transition'

  const labelClass = 'block text-sm font-medium text-brand-white mb-1.5'

  return (
    <section id="contact" className="py-24 px-6 bg-brand-black">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center">
          <p className="text-brand-accent text-sm font-semibold uppercase tracking-widest">
            Contact
          </p>
          <h2 className="text-4xl font-bold text-brand-white mt-3">
            Let&apos;s Work Together
          </h2>
          <p className="text-brand-muted mt-4 max-w-xl mx-auto leading-relaxed">
            Have a project in mind or need IT consultancy? Reach out and I&apos;ll
            get back to you within 24 hours.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: contact info */}
          <div className="flex flex-col gap-8">
            {/* Email */}
            <div className="flex items-start gap-4">
              <span className="text-2xl text-brand-accent mt-0.5" aria-hidden="true">
                ✉
              </span>
              <div>
                <p className="text-sm font-medium text-brand-muted uppercase tracking-wide">
                  Email
                </p>
                <a
                  href="mailto:hello@davidmoseley.dk"
                  className="text-brand-white hover:text-brand-accent transition mt-0.5 inline-block"
                >
                  hello@davidmoseley.dk
                </a>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-start gap-4">
              <span className="text-2xl text-brand-accent mt-0.5" aria-hidden="true">
                📍
              </span>
              <div>
                <p className="text-sm font-medium text-brand-muted uppercase tracking-wide">
                  Location
                </p>
                <p className="text-brand-white mt-0.5">Denmark / Remote</p>
              </div>
            </div>

            {/* LinkedIn */}
            <div className="flex items-start gap-4">
              <span className="text-2xl text-brand-accent mt-0.5" aria-hidden="true">
                💼
              </span>
              <div>
                <p className="text-sm font-medium text-brand-muted uppercase tracking-wide">
                  LinkedIn
                </p>
                <a
                  href="#"
                  className="text-brand-white hover:text-brand-accent transition mt-0.5 inline-block"
                >
                  Connect on LinkedIn
                </a>
              </div>
            </div>

            {/* Availability badge */}
            <div className="inline-flex items-center gap-2 bg-brand-surface border border-brand-border rounded-full px-4 py-2 w-fit">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shrink-0" />
              <span className="text-sm text-brand-white font-medium">
                Available for new projects
              </span>
            </div>
          </div>

          {/* Right: form */}
          <div>
            {status === 'success' ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-12 gap-4">
                <span className="text-5xl text-brand-accent" aria-hidden="true">
                  ✓
                </span>
                <h3 className="text-xl font-bold text-brand-white">
                  Message sent!
                </h3>
                <p className="text-brand-muted">
                  I&apos;ll be in touch within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
                {/* Name */}
                <div>
                  <label htmlFor="name" className={labelClass}>
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    aria-required="true"
                    placeholder="Jane Smith"
                    value={formData.name}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className={labelClass}>
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    aria-required="true"
                    placeholder="jane@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                {/* Company */}
                <div>
                  <label htmlFor="company" className={labelClass}>
                    Company{' '}
                    <span className="text-brand-muted font-normal">
                      (optional)
                    </span>
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="Acme Corp"
                    value={formData.company}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className={labelClass}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    aria-required="true"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleChange}
                    className={`${inputClass} resize-none`}
                  />
                </div>

                {/* Error state */}
                {status === 'error' && (
                  <div
                    role="alert"
                    className="text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3"
                  >
                    Something went wrong. Please email me directly at{' '}
                    <a
                      href="mailto:hello@davidmoseley.dk"
                      className="underline hover:text-red-300 transition"
                    >
                      hello@davidmoseley.dk
                    </a>
                    .
                  </div>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="bg-brand-accent text-brand-black font-semibold py-3 rounded-lg hover:bg-brand-accent/90 transition disabled:opacity-50 disabled:cursor-not-allowed w-full"
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
