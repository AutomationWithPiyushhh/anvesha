'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { EDITORIAL_EASE, TextMaskReveal } from './MotionPrimitives'

const SNIPPET_BLOCKS = [
  {
    id: 0,
    code: [
      `// 1. Mint a directory-scoped Bunny token`,
      `const expires = Math.floor(Date.now() / 1000) + 1800;`,
      `const hashable = securityKey + tokenPath + expires;`,
    ],
    noteTitle: 'Directory-level expiry',
    noteBody: 'Instead of signing individual .ts chunks, we sign the parent directory path for 30 minutes.',
  },
  {
    id: 1,
    code: [
      `const token = crypto`,
      `  .createHash('sha256')`,
      `  .update(hashable)`,
      `  .digest('base64url');`,
    ],
    noteTitle: 'URL-safe SHA-256 digest',
    noteBody: 'Base64url encoding strips +, /, and = so CDN edge nodes validate the signature without escaping issues.',
  },
  {
    id: 2,
    code: [
      `return \`https://\${cdnHost}/bcdn_token=\${token}\` +`,
      `  \`&expires=\${expires}&token_path=\${tokenPath}/playlist.m3u8\`;`,
    ],
    noteTitle: 'Zero leaked video IDs',
    noteBody: 'The browser receives only the short-lived playlist URL; raw storage identifiers stay server-side.',
  },
]

export function InsideLectureSplit() {
  const [activeBlock, setActiveBlock] = useState(0)
  const prefersReduced = useReducedMotion()

  return (
    <section className="py-20 sm:py-28 bg-white border-b border-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <div className="font-mono-code text-[11px] uppercase tracking-[0.2em] text-slate-500 mb-3">
            04 / INSIDE A LECTURE
          </div>
          <h2
            className="font-display text-[#0F172A] tracking-tight leading-[0.98]"
            style={{ fontSize: 'clamp(2.25rem, 5vw, 4rem)' }}
          >
            <TextMaskReveal>Real code, </TextMaskReveal>
            <TextMaskReveal delay={0.1}>
              <span className="italic">annotated line by line.</span>
            </TextMaskReveal>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Syntax-Highlighted Code Window */}
          <div className="lg:col-span-7 rounded-2xl bg-[#0F172A] border border-slate-800 overflow-hidden shadow-[0_20px_50px_-15px_rgba(15,23,42,0.28)]">
            <div className="px-4 py-3 border-b border-slate-800 flex items-center justify-between font-mono-code text-xs text-slate-400">
              <span>lib/bunny/token.ts</span>
              <span className="text-[#F7B93E]">TypeScript</span>
            </div>

            <div className="p-4 sm:p-6 font-mono-code text-xs sm:text-[13px] leading-relaxed space-y-2 overflow-x-auto">
              {SNIPPET_BLOCKS.map((block) => {
                const isActive = activeBlock === block.id
                return (
                  <div
                    key={block.id}
                    onMouseEnter={() => setActiveBlock(block.id)}
                    className={`rounded-lg px-3 py-2 transition-colors duration-200 border-l-2 cursor-pointer ${
                      isActive
                        ? 'bg-[#F7B93E]/10 border-[#F7B93E] text-slate-100'
                        : 'border-transparent text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {block.code.map((line, i) => (
                      <div key={i} className="whitespace-pre">
                        {line}
                      </div>
                    ))}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right: Linked Lecture Notes */}
          <div className="lg:col-span-5 space-y-4">
            {SNIPPET_BLOCKS.map((block) => {
              const isActive = activeBlock === block.id
              return (
                <motion.button
                  key={block.id}
                  type="button"
                  onClick={() => setActiveBlock(block.id)}
                  onMouseEnter={() => setActiveBlock(block.id)}
                  onViewportEnter={() => setActiveBlock(block.id)}
                  viewport={{ amount: 0.7 }}
                  initial={prefersReduced ? undefined : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
                  className={`w-full text-left rounded-2xl p-5 border transition-all duration-200 ${
                    isActive
                      ? 'bg-[#FAF7F0] border-[#F7B93E] shadow-sm'
                      : 'bg-white border-slate-900/10 hover:border-slate-900/25'
                  }`}
                >
                  <div className="flex items-center gap-2.5 mb-1.5">
                    <span
                      className={`font-mono-code text-[11px] font-bold px-2 py-0.5 rounded ${
                        isActive
                          ? 'bg-[#F7B93E] text-[#0F172A]'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      0{block.id + 1}
                    </span>
                    <h3 className="font-semibold text-sm text-[#0F172A]">{block.noteTitle}</h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{block.noteBody}</p>
                </motion.button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
