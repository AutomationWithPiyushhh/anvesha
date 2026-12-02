'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'
import { ArrowRight, Play, CheckCircle2, Terminal } from 'lucide-react'
import {
  EDITORIAL_EASE,
  HandDrawnUnderline,
  MagneticWrap,
  TextMaskReveal,
} from './MotionPrimitives'

const CODE_LINES = [
  `test('checkout flow passes', async ({ page }) => {`,
  `  await page.goto('/courses/playwright');`,
  `  await page.getByRole('button', { name: 'Enroll' }).click();`,
  `  await expect(page.getByText('Lesson 01')).toBeVisible();`,
  `});`,
]

const FULL_CODE = CODE_LINES.join('\n')

export function HeroSection({ isLoggedIn }: { isLoggedIn: boolean }) {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReduced = useReducedMotion()

  // Parallax background & custom hero dot cursor
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const bgX = useSpring(mouseX, { stiffness: 90, damping: 24 })
  const bgY = useSpring(mouseY, { stiffness: 90, damping: 24 })

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const smoothCursorX = useSpring(cursorX, { stiffness: 450, damping: 32 })
  const smoothCursorY = useSpring(cursorY, { stiffness: 450, damping: 32 })
  const [cursorVisible, setCursorVisible] = useState(false)
  const [cursorScaled, setCursorScaled] = useState(false)

  // Typing code animation
  const [typedLength, setTypedLength] = useState(0)

  useEffect(() => {
    if (prefersReduced) return
    let idx = 0
    const timer = setInterval(() => {
      idx += 2
      if (idx >= FULL_CODE.length) {
        setTypedLength(FULL_CODE.length)
        clearInterval(timer)
      } else {
        setTypedLength(idx)
      }
    }, 32)
    return () => clearInterval(timer)
  }, [prefersReduced])

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced || !sectionRef.current) return
    const rect = sectionRef.current.getBoundingClientRect()
    const relX = (e.clientX - rect.left) / rect.width - 0.5
    const relY = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(relX * -18)
    mouseY.set(relY * -18)
    cursorX.set(e.clientX - rect.left)
    cursorY.set(e.clientY - rect.top)
    if (!cursorVisible) setCursorVisible(true)

    const target = e.target as HTMLElement
    setCursorScaled(Boolean(target.closest('a, button')))
  }

  const effectiveLength = prefersReduced ? FULL_CODE.length : typedLength
  const typedCode = FULL_CODE.slice(0, effectiveLength)
  const isDoneTyping = effectiveLength >= FULL_CODE.length

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCursorVisible(false)}
      className="relative overflow-hidden bg-[#FAF7F0] border-b border-slate-900/10"
    >
      {/* Faint animated dotted blueprint grid with subtle parallax */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { x: bgX, y: bgY }}
        className="pointer-events-none absolute -inset-6 blueprint-grid opacity-80"
      />

      {/* Custom yellow cursor dot inside hero on desktop */}
      {!prefersReduced && cursorVisible && (
        <motion.div
          aria-hidden="true"
          style={{ x: smoothCursorX, y: smoothCursorY }}
          animate={{ scale: cursorScaled ? 2.6 : 1, opacity: cursorScaled ? 0.5 : 0.85 }}
          transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
          className="hidden lg:block pointer-events-none absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 z-30 w-3 h-3 rounded-full bg-[#F7B93E] mix-blend-multiply"
        />
      )}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:pt-20 sm:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT: Editorial Typography & CTA */}
          <div className="lg:col-span-7">
            <div className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-slate-500 mb-6 flex items-center gap-2.5">
              <span className="w-6 h-[1px] bg-slate-900/40" />
              <span>00 / PRIVATE ENGINEERING ACADEMY</span>
            </div>

            <h1
              className="font-display text-[#0F172A] tracking-[-0.03em] leading-[0.94] font-normal"
              style={{ fontSize: 'clamp(3.35rem, 8.2vw, 6.8rem)' }}
            >
              <span className="block">
                <TextMaskReveal delay={0.05}>Software</TextMaskReveal>
              </span>
              <span className="block">
                <TextMaskReveal delay={0.14}>
                  <span className="italic relative inline-block pr-2">
                    engineering,
                    <HandDrawnUnderline className="absolute -bottom-1.5 left-0 w-full" />
                  </span>
                </TextMaskReveal>
              </span>
              <span className="block">
                <TextMaskReveal delay={0.23}>taught live.</TextMaskReveal>
              </span>
            </h1>

            <motion.p
              initial={prefersReduced ? undefined : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35, ease: EDITORIAL_EASE }}
              className="mt-7 text-base sm:text-lg text-slate-700 max-w-md leading-relaxed"
            >
              No piracy. No shortcuts. Just real engineering — test automation, backend systems, and production code.
            </motion.p>

            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45, ease: EDITORIAL_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticWrap>
                <Link
                  href={isLoggedIn ? '/dashboard' : '/login'}
                  className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-xl bg-[#0F172A] text-[#FAF7F0] font-semibold text-sm shadow-[4px_4px_0px_#F7B93E] hover:shadow-[6px_6px_0px_#F7B93E] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F172A]"
                >
                  <span>{isLoggedIn ? 'Go to My Courses' : 'Student Sign In'}</span>
                  <ArrowRight className="w-4 h-4 stroke-[1.75] transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </MagneticWrap>

              {!isLoggedIn && (
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl border border-slate-900/20 bg-white/70 text-[#0F172A] font-medium text-sm hover:border-slate-900/50 hover:bg-white transition-colors"
                >
                  Create Account
                </Link>
              )}
            </motion.div>
          </div>

          {/* RIGHT: Tilted 3D Video Player + Overlapping Code Editor + Sticky Notes */}
          <div className="lg:col-span-5 relative pt-4 lg:pt-0">
            <motion.div
              initial={prefersReduced ? undefined : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.25, ease: EDITORIAL_EASE }}
              className="relative mx-auto max-w-md lg:max-w-none"
              style={{ perspective: '1200px' }}
            >
              {/* Sticky note 1 */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -top-5 -left-4 z-20 px-3 py-1.5 bg-[#F7B93E] text-[#0F172A] font-mono-code text-[11px] font-semibold border border-[#0F172A]/20 shadow-[3px_4px_10px_rgba(15,23,42,0.12)] -rotate-3"
              >
                12 modules
              </div>

              {/* Sticky note 2 */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-4 right-4 z-20 px-3 py-1.5 bg-white text-[#0F172A] font-mono-code text-[11px] font-medium border border-slate-900/15 shadow-[3px_4px_12px_rgba(15,23,42,0.1)] rotate-2"
              >
                live sessions
              </div>

              {/* Tilted Video Player Mockup */}
              <div
                className="rounded-2xl bg-[#0F172A] border border-slate-800 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.35)] overflow-hidden"
                style={{
                  transform: 'rotateY(-6deg) rotateX(3deg)',
                }}
              >
                {/* Player Top Bar */}
                <div className="px-4 py-2.5 border-b border-slate-800 flex items-center justify-between text-[11px] font-mono-code text-slate-400">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#F7B93E]" />
                    lesson-04-playwright-ci.mp4
                  </span>
                  <span>1080p HLS</span>
                </div>

                {/* Video Canvas */}
                <div className="relative h-48 sm:h-56 bg-gradient-to-br from-[#0F172A] via-[#17223B] to-[#0B1220] p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="font-mono-code text-[10px] text-[#F7B93E]/80 border border-[#F7B93E]/30 px-2 py-0.5 rounded">
                      MODULE 04
                    </span>
                    <span className="font-mono-code text-[10px] text-slate-400/70">
                      piyush@anvesha.dev
                    </span>
                  </div>

                  {/* Center Play Button */}
                  <div className="mx-auto w-12 h-12 rounded-full bg-[#F7B93E] text-[#0F172A] flex items-center justify-center shadow-lg">
                    <Play className="w-5 h-5 stroke-[1.75] ml-0.5" />
                  </div>

                  {/* Scrubber */}
                  <div className="space-y-1.5">
                    <div className="w-full h-1 bg-slate-700/80 rounded-full overflow-hidden">
                      <div className="w-2/3 h-full bg-[#F7B93E]" />
                    </div>
                    <div className="flex justify-between font-mono-code text-[10px] text-slate-400">
                      <span>14:22</span>
                      <span>21:40</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Overlapping Code Editor Window */}
              <div className="relative z-10 -mt-10 ml-4 sm:ml-10 mr-0 sm:-mr-3 rounded-xl bg-[#0B1220] border border-slate-700/80 shadow-[0_20px_50px_-10px_rgba(15,23,42,0.5)] overflow-hidden">
                <div className="px-3.5 py-2 bg-[#131C31] border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 font-mono-code text-[11px] text-slate-300">
                    <Terminal className="w-3.5 h-3.5 stroke-[1.5] text-[#F7B93E]" />
                    <span>checkout.spec.ts</span>
                  </div>

                  {isDoneTyping && (
                    <motion.span
                      initial={prefersReduced ? undefined : { opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-500/15 border border-emerald-400/40 font-mono-code text-[10px] font-semibold text-emerald-300"
                    >
                      <CheckCircle2 className="w-3 h-3 stroke-[1.5]" />
                      PASSED
                    </motion.span>
                  )}
                </div>

                <pre className="p-4 font-mono-code text-[11px] sm:text-xs leading-relaxed text-slate-200 overflow-x-auto min-h-[126px]">
                  <code>
                    {typedCode}
                    <span className="inline-block w-1.5 h-3.5 bg-[#F7B93E] align-middle ml-0.5 animate-pulse" />
                  </code>
                </pre>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
