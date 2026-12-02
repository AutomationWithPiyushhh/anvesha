'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { MagneticWrap, TextMaskReveal } from './MotionPrimitives'

export function FinalCta({ isLoggedIn }: { isLoggedIn: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()
  const [hovered, setHovered] = useState(false)

  const glowX = useMotionValue(400)
  const glowY = useMotionValue(200)
  const smoothX = useSpring(glowX, { stiffness: 120, damping: 24 })
  const smoothY = useSpring(glowY, { stiffness: 120, damping: 24 })

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    glowX.set(e.clientX - rect.left)
    glowY.set(e.clientY - rect.top)
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative overflow-hidden bg-[#0F172A] text-[#FAF7F0] py-24 sm:py-32"
    >
      {/* Cursor-following yellow glow */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ x: smoothX, y: smoothY }}
          animate={{ opacity: hovered ? 0.22 : 0.1 }}
          className="pointer-events-none absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-[#F7B93E] blur-[110px]"
        />
      )}

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-[#F7B93E] mb-5">
          06 / START LEARNING
        </div>

        <h2
          className="font-display tracking-tight leading-[0.95] text-white"
          style={{ fontSize: 'clamp(2.75rem, 7vw, 5.75rem)' }}
        >
          <TextMaskReveal>Ready to write </TextMaskReveal>
          <TextMaskReveal delay={0.1}>
            <span className="italic text-[#F7B93E]">better code?</span>
          </TextMaskReveal>
        </h2>

        <p className="mt-6 text-sm sm:text-base text-slate-300 max-w-md mx-auto">
          Sign in to your student workspace or create an account to browse available tracks.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticWrap>
            <Link
              href={isLoggedIn ? '/dashboard' : '/login'}
              className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#F7B93E] text-[#0F172A] font-bold text-sm hover:bg-[#ffca2c] transition-colors shadow-lg"
            >
              <span>{isLoggedIn ? 'Open My Courses' : 'Student Sign In'}</span>
              <ArrowRight className="w-4 h-4 stroke-[1.75] transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </MagneticWrap>

          {!isLoggedIn && (
            <Link
              href="/signup"
              className="inline-flex items-center px-6 py-4 rounded-xl border border-slate-700 text-slate-200 text-sm font-medium hover:border-slate-500 hover:text-white transition-colors"
            >
              Create Account
            </Link>
          )}
        </div>
      </div>
    </section>
  )
}
