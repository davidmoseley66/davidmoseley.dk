import type { CaseStudy } from '../types'

interface CaseStudiesProps {
  caseStudies: CaseStudy[]
}

export default function CaseStudies({ caseStudies }: CaseStudiesProps) {
  return (
    <section id="case-studies" className="py-24 px-6 bg-brand-surface">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-brand-accent text-sm font-semibold uppercase tracking-widest">
          Work
        </p>
        <h2 className="text-4xl font-bold text-brand-white mt-3">
          Selected Projects
        </h2>
        <p className="text-brand-muted mt-4 max-w-xl mx-auto leading-relaxed">
          A selection of engagements where I have delivered measurable outcomes
          for clients across industries.
        </p>
      </div>

      <div className="flex flex-col gap-8 max-w-4xl mx-auto mt-16">
        {caseStudies.map((study) => (
          <div
            key={study.id}
            className="bg-brand-black border border-brand-border rounded-2xl p-8 relative"
          >
            {/* Left accent bar */}
            <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl bg-gradient-to-b from-brand-accent to-brand-accent2" />

            <div className="pl-6">
              {/* Top row: client + period */}
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <h3 className="text-xl font-bold text-brand-white">
                  {study.client}
                </h3>
                <span className="text-sm text-brand-muted ml-auto whitespace-nowrap">
                  {study.period}
                </span>
              </div>

              {/* Role badge */}
              <span className="inline-block mt-1 bg-brand-accent2/20 text-brand-accent2 border border-brand-accent2/30 text-xs font-medium px-3 py-1 rounded-full">
                {study.role}
              </span>

              {/* Summary */}
              <p className="mt-4 text-brand-muted leading-relaxed">
                {study.summary}
              </p>

              {/* Outcomes */}
              <ul className="mt-4 space-y-2">
                {study.outcomes.map((outcome, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-brand-accent mt-0.5 shrink-0">→</span>
                    <span className="text-brand-white">{outcome}</span>
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div className="mt-6 flex flex-wrap gap-2">
                {study.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-brand-surface text-brand-accent text-xs font-medium px-3 py-1 rounded-full border border-brand-border"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
