import type { ServiceCard } from '../types'

interface ServicesProps {
  services: ServiceCard[]
}

export default function Services({ services }: ServicesProps) {
  return (
    <section id="services" className="py-24 px-6 bg-brand-black">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-brand-accent text-sm font-semibold uppercase tracking-widest">
          Services
        </p>
        <h2 className="text-4xl font-bold text-brand-white mt-3">
          What I Do
        </h2>
        <p className="text-brand-muted mt-4 max-w-xl mx-auto leading-relaxed">
          End-to-end IT consultancy spanning architecture, development, and
          infrastructure — delivered with clarity and ownership.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-16">
        {services.map((service) => (
          <div
            key={service.id}
            className="bg-brand-surface border border-brand-border rounded-2xl p-8 transition-all duration-300 hover:border-brand-accent/50 hover:-translate-y-1 cursor-default"
          >
            <span className="text-4xl" role="img" aria-label={service.title}>
              {service.icon}
            </span>

            <h3 className="text-xl font-bold text-brand-white mt-4">
              {service.title}
            </h3>

            <p className="text-brand-muted mt-2 leading-relaxed">
              {service.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {service.tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-brand-black text-brand-accent text-xs font-medium px-3 py-1 rounded-full border border-brand-border"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
