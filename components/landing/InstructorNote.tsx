'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { EDITORIAL_EASE } from './MotionPrimitives'

export function InstructorNote() {
  const prefersReduced = useReducedMotion()

  return (
    <section className="py-20 sm:py-28 bg-[#FAF7F0] border-b border-slate-900/10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-slate-500 mb-6">
          05 / FROM THE INSTRUCTOR
        </div>

        <motion.blockquote
          initial={prefersReduced ? undefined : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.75, ease: EDITORIAL_EASE }}
          className="font-display text-2xl sm:text-4xl text-[#0F172A] leading-[1.25] tracking-tight"
        >
          “I built Anvesha so my students have one quiet place to study real engineering—without
          clickbait, noisy feeds, or watered-down toy examples. Every module here is code I’d
          ship to production.”
        </motion.blockquote>

        <div className="mt-8 flex items-center justify-between flex-wrap gap-4">
          <div>
            <div className="text-sm font-semibold text-[#0F172A]">Piyush Baldaniya</div>
            <div className="font-mono-code text-xs text-slate-500">Instructor &amp; Engineer</div>
          </div>

          {/* Handwritten-style SVG signature path draw */}
          <svg
            viewBox="0 0 210 64"
            fill="none"
            aria-label="Piyush signature"
            className="w-40 h-12 text-[#0F172A]"
          >
            <motion.path
              d="M12 46 C 18 14, 42 10, 44 26 C 45 38, 22 40, 20 34 C 34 32, 48 28, 56 36 C 60 40, 64 26, 70 36 C 75 44, 84 22, 90 36 C 95 46, 108 18, 114 38 C 122 26, 134 32, 146 34 C 162 36, 178 28, 196 31"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 1.2, ease: EDITORIAL_EASE }}
            />
            <motion.path
              d="M28 52 C 74 47, 130 46, 184 49"
              stroke="#F7B93E"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: 0.65, ease: EDITORIAL_EASE }}
            />
          </svg>
        </div>
      </div>
    </section>
  )
}
