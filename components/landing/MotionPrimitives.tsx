'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface TextMaskRevealProps {
  children: React.ReactNode
  delay?: number
  className?: string
}

export function TextMaskReveal({ children, delay = 0, className = '' }: TextMaskRevealProps) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return <span className={`inline-block ${className}`}>{children}</span>
  }

  return (
    <span className={`inline-block overflow-hidden align-bottom ${className}`}>
      <motion.span
        className="inline-block"
        initial={{ y: '105%', opacity: 0 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.72, delay, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.span>
    </span>
  )
}

interface MagneticButtonProps {
  children: React.ReactNode
  className?: string
  strength?: number
}

export function MagneticWrap({ children, className = '', strength = 0.22 }: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const prefersReduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.5 })
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.5 })

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const dx = e.clientX - (rect.left + rect.width / 2)
    const dy = e.clientY - (rect.top + rect.height / 2)
    x.set(dx * strength)
    y.set(dy * strength)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={prefersReduced ? undefined : { x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  )
}

export function HandDrawnUnderline({ className = '' }: { className?: string }) {
  const prefersReduced = useReducedMotion()

  return (
    <svg
      viewBox="0 0 280 22"
      fill="none"
      aria-hidden="true"
      className={`w-full h-auto pointer-events-none select-none ${className}`}
      preserveAspectRatio="none"
    >
      <motion.path
        d="M3 15.5C68 6.5 148 3.5 276 11.5"
        stroke="#F7B93E"
        strokeWidth="4.5"
        strokeLinecap="round"
        initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.85, delay: 0.35, ease: EDITORIAL_EASE }}
      />
      <motion.path
        d="M18 19.5C95 14 185 13 262 17.5"
        stroke="#F7B93E"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.65"
        initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.5, ease: EDITORIAL_EASE }}
      />
    </svg>
  )
}

export function CountUpNumber({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })
  const prefersReduced = useReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView || prefersReduced) return
    let frame = 0
    const totalFrames = 32
    const timer = setInterval(() => {
      frame += 1
      const progress = Math.min(frame / totalFrames, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (frame >= totalFrames) clearInterval(timer)
    }, 22)
    return () => clearInterval(timer)
  }, [inView, target, prefersReduced])

  const displayValue = prefersReduced ? target : count

  return (
    <span ref={ref}>
      {displayValue}
      {suffix}
    </span>
  )
}

export function NoiseTextureOverlay() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 h-full w-full opacity-[0.025]"
    >
      <filter id="anvesha-noise">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.8"
          numOctaves="3"
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#anvesha-noise)" />
    </svg>
  )
}
