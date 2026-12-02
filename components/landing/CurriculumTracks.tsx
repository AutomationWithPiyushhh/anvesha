'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { CountUpNumber, EDITORIAL_EASE, TextMaskReveal } from './MotionPrimitives'

const TRACKS = [
  {
    num: '01',
    tag: 'SDET / AUTOMATION',
    title: 'Enterprise Test Automation',
    moduleCount: 12,
    summary: 'Playwright, Selenium WebDriver, Page Object architecture, and parallel CI pipelines.',
    modules: [
      '01. Locator strategies & auto-waiting',
      '02. Page Object Model at scale',
      '03. API + UI hybrid fixtures',
      '04. Jenkins & GitHub Actions sharding',
    ],
  },
  {
    num: '02',
    tag: 'BACKEND SYSTEMS',
    title: 'Distributed Systems & APIs',
    moduleCount: 8,
    summary: 'REST Assured, Kafka event streams, Redis caching, and resilient service boundaries.',
    modules: [
      '01. Contract testing with REST Assured',
      '02. Kafka consumer groups & retries',
      '03. Redis rate-limiting & cache invalidation',
      '04. Docker Compose multi-service labs',
    ],
  },
  {
    num: '03',
    tag: 'CORE ENGINEERING',
    title: 'High-Performance Java & TS',
    moduleCount: 10,
    summary: 'Concurrency, memory profiling, clean architecture, and production debugging.',
    modules: [
      '01. Async event loops & worker threads',
      '02. Heap profiling & leak detection',
      '03. Designing strict TypeScript SDKs',
      '04. Observability & structured logging',
    ],
  },
]

export function CurriculumTracks() {
  const prefersReduced = useReducedMotion()
  const [activeTrack, setActiveTrack] = useState<string | null>(null)

  return (
    <section className="py-20 sm:py-28 bg-[#FAF7F0] border-b border-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <div className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-slate-500 mb-3">
              03 / CURRICULUM
            </div>
            <h2
              className="font-display text-[#0F172A] tracking-tight leading-[0.98]"
              style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
            >
              <TextMaskReveal>Three focused </TextMaskReveal>
              <TextMaskReveal delay={0.1}>
                <span className="italic">tracks.</span>
              </TextMaskReveal>
            </h2>
          </div>
          <p className="font-mono-code text-xs text-slate-500">
            Hover or tap a track to inspect modules
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {TRACKS.map((track, idx) => {
            const isOpen = activeTrack === track.num
            return (
              <motion.article
                key={track.num}
                initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: EDITORIAL_EASE }}
                onMouseEnter={() => setActiveTrack(track.num)}
                onMouseLeave={() => setActiveTrack(null)}
                onClick={() => setActiveTrack(isOpen ? null : track.num)}
                className="group relative overflow-hidden rounded-2xl bg-white border border-slate-900/12 p-7 sm:p-8 min-h-[380px] flex flex-col justify-between cursor-pointer shadow-[0_10px_30px_-15px_rgba(15,23,42,0.08)] hover:border-[#F7B93E] transition-colors"
              >
                {/* Huge Outlined Numeral Behind Text */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none select-none font-display italic text-[9.5rem] leading-none outline-numeral absolute -top-4 right-4 transition-transform duration-500 group-hover:scale-105"
                >
                  {track.num}
                </span>

                <div className="relative z-10">
                  <span className="font-mono-code text-[11px] uppercase tracking-wider text-[#d97706] font-semibold">
                    {track.tag}
                  </span>
                  <h3 className="font-display text-3xl text-[#0F172A] mt-3 leading-tight max-w-[85%]">
                    {track.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-3 leading-relaxed">
                    {track.summary}
                  </p>
                </div>

                {/* Expandable Module List */}
                <div className="relative z-10 mt-6">
                  <motion.div
                    initial={false}
                    animate={{
                      height: isOpen ? 'auto' : 0,
                      opacity: isOpen ? 1 : 0,
                    }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                    className="overflow-hidden"
                  >
                    <ul className="space-y-2 pb-5 pt-3 border-t border-slate-900/10 font-mono-code text-xs text-slate-700">
                      {track.modules.map((m) => (
                        <li key={m}>{m}</li>
                      ))}
                    </ul>
                  </motion.div>

                  <div className="pt-4 border-t border-slate-900/10 flex items-center justify-between">
                    <div className="font-mono-code text-xs text-slate-600">
                      <span className="text-xl font-bold text-[#0F172A] mr-1.5">
                        <CountUpNumber target={track.moduleCount} />
                      </span>
                      modules
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 stroke-[1.5] text-slate-500 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-[#d97706]' : ''
                      }`}
                    />
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
