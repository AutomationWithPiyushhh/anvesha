'use client'

export function Footer() {
  return (
    <footer className="w-full border-t border-slate-200/80 bg-white/40 backdrop-blur-md mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <div className="w-6 h-6 rounded-md bg-[#ffc107] text-black text-xs font-bold flex items-center justify-center">
            A
          </div>
          <span>
            © 2026 <strong>ANVESHA</strong>
          </span>
        </div>
      </div>
    </footer>
  )
}
