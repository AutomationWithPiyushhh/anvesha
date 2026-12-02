'use client'

const STACK = [
  'Playwright',
  'Selenium',
  'REST Assured',
  'Jenkins',
  'Docker',
  'Kafka',
  'Redis',
  'Java',
  'TypeScript',
]

export function TechMarquee() {
  return (
    <section
      aria-label="Technologies covered"
      className="w-full bg-[#0F172A] text-[#FAF7F0] border-b border-slate-800 overflow-hidden py-4"
    >
      <div className="animate-marquee flex items-center">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center shrink-0">
            {STACK.map((tech) => (
              <span
                key={`${dup}-${tech}`}
                className="flex items-center font-mono-code text-xs sm:text-sm tracking-wider uppercase text-slate-200 px-6 sm:px-8"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#F7B93E] mr-4" />
                {tech}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
