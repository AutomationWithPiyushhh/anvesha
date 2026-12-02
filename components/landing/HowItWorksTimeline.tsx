'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { EDITORIAL_EASE, TextMaskReveal } from './MotionPrimitives'

const STEPS = [
  {
    num: '01',
    title: 'Enroll',
    summary: 'Sign in with your student account and unlock the track directly or via UPI.',
  },
  {
    num: '02',
    title: 'Watch',
    summary: 'Stream protected HD modules with timestamped notes at your own pace.',
  },
  {
    num: '03',
    title: 'Build',
    summary: 'Write real test suites, APIs, and distributed workers alongside every lecture.',
  },
  {
    num: '04',
    title: 'Ship',
    summary: 'Push production-ready code to GitHub, wire CI/CD, and earn your certificate.',
  },
]

export function HowItWorksTimeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-42%'])
  const lineScaleX = useTransform(scrollYProgress, [0, 1], [0.15, 1])

  return (
    <section
      ref={containerRef}
      className="relative bg-[#FAF7F0] border-b border-slate-900/10 lg:h-[220vh]"
    >
      <div className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden py-16 lg:py-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-10 sm:mb-14">
          <div className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-slate-500 mb-3">
            01 / HOW IT WORKS
          </div>
          <h2
            className="font-display text-[#0F172A] tracking-tight leading-none"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
          >
            <TextMaskReveal>Four steps from zero to </TextMaskReveal>
            <TextMaskReveal delay={0.1}>
              <span className="italic text-[#d97706]">shipping.</span>
            </TextMaskReveal>
          </h2>
        </div>

        {/* Desktop horizontal scroll-driven track */}
        <div className="hidden lg:block max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="relative mb-8 h-[2px] bg-slate-900/10 rounded-full overflow-hidden">
            <motion.div
              style={prefersReduced ? { scaleX: 1 } : { scaleX: lineScaleX }}
              className="origin-left h-full bg-[#F7B93E]"
            />
          </div>

          <motion.div
            style={prefersReduced ? undefined : { x }}
            className="flex gap-8 w-[145%]"
          >
            {STEPS.map((step, i) => (
              <motion.div
                key={step.num}
                initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.65, delay: i * 0.08, ease: EDITORIAL_EASE }}
                className="w-1/4 shrink-0 bg-white border border-slate-900/10 rounded-2xl p-7 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.08)]"
              >
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono-code text-xs font-semibold px-2.5 py-1 rounded bg-[#F7B93E]/20 text-[#0F172A] border border-[#F7B93E]/40">
                    STEP {step.num}
                  </span>
                  <span className="font-display text-3xl text-slate-300 italic">{step.num}</span>
                </div>
                <h3 className="font-display text-3xl text-[#0F172A] mb-2">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.summary}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile / Tablet clean vertical timeline */}
        <div className="lg:hidden max-w-7xl mx-auto px-4 sm:px-6 w-full space-y-4">
          {STEPS.map((step, i) => (
            <motion.div
              key={step.num}
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: i * 0.06, ease: EDITORIAL_EASE }}
              className="bg-white border border-slate-900/10 rounded-2xl p-6 flex items-start gap-4"
            >
              <span className="font-mono-code text-xs font-bold px-2.5 py-1 rounded bg-[#F7B93E] text-[#0F172A] shrink-0">
                {step.num}
              </span>
              <div>
                <h3 className="font-display text-2xl text-[#0F172A] leading-tight">{step.title}</h3>
                <p className="text-sm text-slate-600 mt-1">{step.summary}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
