'use client'

export function Footer() {
  return (
    <footer className="w-full border-t border-slate-900/10 bg-[#FAF7F0] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-sm text-slate-700">
          <div className="w-6 h-6 rounded-md bg-[#F7B93E] text-[#0F172A] text-xs font-bold flex items-center justify-center border border-[#0F172A]/15">
            A
          </div>
          <span className="font-medium tracking-tight">
            © 2026 <strong className="text-[#0F172A]">ANVESHA</strong>
          </span>
        </div>

        <div className="flex items-center gap-2 font-mono-code text-xs text-slate-600">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span>All systems operational</span>
        </div>
      </div>
    </footer>
  )
}
