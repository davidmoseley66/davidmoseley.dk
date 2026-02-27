interface Stat {
  value: string
  label: string
}

const STATS: Stat[] = [
  { value: '10+', label: 'Years Experience' },
  { value: '20+', label: 'Projects Delivered' },
  { value: '3', label: 'Countries Worked In' },
]

export default function About() {
  return (
    <section
      id="about"
      className="bg-brand-black py-24 px-6"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

        {/* Left column — photo placeholder */}
        <div className="flex justify-center lg:justify-start">
          <div
            className="
              relative flex flex-col items-center justify-center
              w-full max-w-sm aspect-square
              rounded-2xl
              bg-gradient-to-br from-brand-accent2/20 to-brand-accent/10
              border border-brand-border
            "
          >
            {/* Initials */}
            <span
              className="
                text-6xl font-bold select-none
                bg-gradient-to-br from-brand-accent to-brand-accent2
                bg-clip-text text-transparent
              "
            >
              DM
            </span>

            {/* Name & title */}
            <p className="mt-4 text-lg font-semibold text-brand-white tracking-wide">
              David Moseley
            </p>
            <p className="text-sm text-brand-muted mt-1">IT Consultant</p>

            {/* Subtle decorative ring */}
            <div
              className="
                absolute inset-0 rounded-2xl
                ring-1 ring-brand-accent/10
                pointer-events-none
              "
            />
          </div>
        </div>

        {/* Right column — text content */}
        <div className="flex flex-col gap-8">

          {/* Section label */}
          <p className="text-brand-accent text-sm font-semibold uppercase tracking-wider">
            About
          </p>

          {/* Heading */}
          <h2 className="text-4xl font-bold text-brand-white leading-snug">
            Building software that lasts
          </h2>

          {/* Bio paragraphs */}
          <div className="flex flex-col gap-4 text-brand-muted leading-relaxed">
            <p>
              With over a decade of hands-on experience as a senior engineer and
              solutions architect, I specialise in taming complexity — turning
              ambiguous requirements into robust, maintainable systems. My core
              stack is TypeScript, Node.js, and React, though I am comfortable
              reaching for whatever the problem demands.
            </p>
            <p>
              I have worked across the full spectrum: early-stage start-ups
              where speed and pragmatism matter most, and large enterprises
              where governance, scalability, and long-term maintainability are
              non-negotiable. That breadth shapes how I approach every
              engagement — I design for today&apos;s needs while keeping tomorrow&apos;s
              growth in mind.
            </p>
            <p>
              Based in Denmark, I work with clients across Europe and globally,
              either embedded in existing teams or as a solo delivery partner.
              I care deeply about shipping — real, working software in
              production, not just slide decks and diagrams.
            </p>
          </div>

          {/* Stat grid */}
          <div className="grid grid-cols-3 gap-4">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="
                  bg-brand-surface border border-brand-border
                  rounded-xl p-4
                  flex flex-col gap-1
                "
              >
                <span className="text-3xl font-bold text-brand-accent">
                  {stat.value}
                </span>
                <span className="text-xs text-brand-muted leading-tight">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
