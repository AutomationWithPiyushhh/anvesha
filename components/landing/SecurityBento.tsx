'use client'

import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Laptop, Smartphone, ShieldAlert, KeyRound, Eye } from 'lucide-react'
import { EDITORIAL_EASE, TextMaskReveal } from './MotionPrimitives'

const CHARS = 'abcdef0123456789xyz'

function makeToken() {
  let out = ''
  for (let i = 0; i < 16; i++) {
    out += CHARS[Math.floor(Math.random() * CHARS.length)]
  }
  return out
}

export function SecurityBento() {
  const prefersReduced = useReducedMotion()
  const [token, setToken] = useState('9f4a2c8e1d7b03a6')
  const [blockedPulse, setBlockedPulse] = useState(0)

  useEffect(() => {
    if (prefersReduced) return
    const id = setInterval(() => {
      setToken(makeToken())
    }, 2200)
    return () => clearInterval(id)
  }, [prefersReduced])

  useEffect(() => {
    if (prefersReduced) return
    const id = setInterval(() => {
      setBlockedPulse((n) => n + 1)
    }, 3200)
    return () => clearInterval(id)
  }, [prefersReduced])

  return (
    <section className="py-20 sm:py-28 bg-white border-b border-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-slate-500 mb-3">
            02 / INFRASTRUCTURE
          </div>
          <h2
            className="font-display text-[#0F172A] tracking-tight leading-[0.98]"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
          >
            <TextMaskReveal>Built to protect </TextMaskReveal>
            <TextMaskReveal delay={0.1}>
              <span className="italic">every frame.</span>
            </TextMaskReveal>
          </h2>
        </div>

        {/* Unequal Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Tile 1: Watermark (7 cols) */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, ease: EDITORIAL_EASE }}
            className="lg:col-span-7 bg-[#FAF7F0] border border-slate-900/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2 font-mono-code text-xs text-slate-600">
                <Eye className="w-4 h-4 stroke-[1.5] text-[#d97706]" />
                <span>LIVE WATERMARK</span>
              </div>
              <span className="font-mono-code text-[11px] text-slate-400">22s drift</span>
            </div>

            {/* Mini Player with drifting email */}
            <div className="relative h-44 rounded-xl bg-[#0F172A] overflow-hidden border border-slate-800 mb-6 flex items-center justify-center">
              <div className="absolute inset-0 blueprint-grid opacity-20" />
              <motion.div
                animate={
                  prefersReduced
                    ? undefined
                    : {
                        x: [-70, 80, -40, 60, -70],
                        y: [-35, 25, 40, -25, -35],
                      }
                }
                transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                className="font-mono-code text-xs text-[#F7B93E]/70 bg-[#0F172A]/60 px-2.5 py-1 rounded border border-[#F7B93E]/20 select-none"
              >
                arjun.mehta@student.dev
              </motion.div>
            </div>

            <div>
              <h3 className="font-display text-2xl text-[#0F172A]">Drifting Email Overlay</h3>
              <p className="text-sm text-slate-600 mt-1">
                Each stream renders the student&apos;s email across changing coordinates and halts if tampered with.
              </p>
            </div>
          </motion.div>

          {/* Tile 2: Token URL (5 cols) */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.1, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 bg-[#0F172A] text-[#FAF7F0] border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2 font-mono-code text-xs text-[#F7B93E]">
                <KeyRound className="w-4 h-4 stroke-[1.5]" />
                <span>SIGNED DIRECTORY TOKEN</span>
              </div>
              <span className="font-mono-code text-[11px] text-slate-400">SHA-256</span>
            </div>

            <div className="rounded-xl bg-[#0B1220] border border-slate-700/80 p-4 font-mono-code text-xs leading-relaxed break-all mb-6">
              <span className="text-slate-400">https://cdn.anvesha.dev/</span>
              <span className="text-[#F7B93E]">bcdn_token={token}</span>
              <span className="text-slate-400">&amp;expires=1796218</span>
              <span className="text-emerald-400">/playlist.m3u8</span>
            </div>

            <div>
              <h3 className="font-display text-2xl text-white">Expiring HLS Paths</h3>
              <p className="text-sm text-slate-300 mt-1">
                Video IDs never leave the server. Tokens are minted per request and expire automatically.
              </p>
            </div>
          </motion.div>

          {/* Tile 3: Device Lock (12 cols, horizontal split) */}
          <motion.div
            initial={prefersReduced ? undefined : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: 0.15, ease: EDITORIAL_EASE }}
            className="lg:col-span-12 bg-[#FAF7F0] border border-slate-900/10 rounded-2xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
          >
            <div className="md:col-span-5">
              <div className="font-mono-code text-xs text-slate-500 mb-2">HARDWARE LOCK</div>
              <h3 className="font-display text-3xl text-[#0F172A]">2-Device Limit</h3>
              <p className="text-sm text-slate-600 mt-2">
                Two registered devices per student. A third login is blocked automatically until an instructor resets slots.
              </p>
            </div>

            <div className="md:col-span-7 flex flex-wrap sm:flex-nowrap items-center justify-start md:justify-end gap-4">
              {/* Device 1: Active */}
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-emerald-500/40 shadow-sm">
                <Laptop className="w-5 h-5 stroke-[1.5] text-emerald-600" />
                <div className="font-mono-code text-xs">
                  <div className="font-semibold text-[#0F172A]">MacBook Pro</div>
                  <div className="text-[10px] text-emerald-600">ACTIVE</div>
                </div>
              </div>

              {/* Device 2: Active */}
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-white border border-emerald-500/40 shadow-sm">
                <Smartphone className="w-5 h-5 stroke-[1.5] text-emerald-600" />
                <div className="font-mono-code text-xs">
                  <div className="font-semibold text-[#0F172A]">Pixel 9</div>
                  <div className="text-[10px] text-emerald-600">ACTIVE</div>
                </div>
              </div>

              {/* Device 3: Blocked with shake */}
              <motion.div
                key={blockedPulse}
                animate={
                  prefersReduced
                    ? undefined
                    : { x: [0, -6, 6, -4, 4, 0] }
                }
                transition={{ duration: 0.45, ease: 'easeInOut' }}
                className="flex items-center gap-3 px-4 py-3 rounded-xl bg-rose-50 border border-rose-300"
              >
                <ShieldAlert className="w-5 h-5 stroke-[1.5] text-rose-600" />
                <div className="font-mono-code text-xs">
                  <div className="font-semibold text-rose-900">Unknown PC</div>
                  <div className="text-[10px] text-rose-600 font-semibold">BLOCKED (2/2)</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
