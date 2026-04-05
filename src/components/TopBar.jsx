import { Bell, Menu, ShieldCheck } from 'lucide-react'

export function TopBar({ onToggleMobileNav, isSidebarOpen }) {
  return (
    <div className="mb-6">
      <div className="rounded-2xl border border-slate-200/80 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-4 shadow-md md:p-6 dark:border-white/10 dark:bg-gradient-to-br dark:from-[#020617] dark:via-[#0b1220] dark:to-[#020617] dark:shadow-[0_10px_40px_rgba(0,0,0,0.75)]">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="min-w-0">
            <div className="flex items-center gap-3">
              {!isSidebarOpen && (
                <button
                  onClick={onToggleMobileNav}
                  className="z-50 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-900 opacity-100 hover:bg-slate-100 lg:hidden dark:border-white/10 dark:bg-[#020617] dark:text-white dark:hover:bg-white/10"
                  aria-label="Open navigation"
                >
                  <Menu size={18} />
                </button>
              )}
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Financial command center</p>
                <h1 className="mt-3 max-w-2xl font-display text-3xl font-semibold leading-tight text-slate-900 dark:text-white md:text-4xl">
                  Clean capital visibility, designed for focus.
                </h1>
                <p className="mt-3 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-300">
                  A calmer overview of balances, spending, and movement trends with stronger hierarchy and more balanced spacing.
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-2 text-xs font-medium text-slate-500 dark:border dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0f172a] dark:to-[#020617] dark:text-slate-300">
              <ShieldCheck size={14} />
              Secure sync
            </div>
            <button className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-all duration-200 ease-in-out hover:bg-slate-50 dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0f172a] dark:to-[#020617] dark:text-slate-300 dark:hover:bg-[#0f172a]">
              <Bell size={16} />
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="w-full flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-white via-blue-50 to-blue-100 px-4 py-3 text-center dark:border dark:border-white/10 dark:bg-gradient-to-br dark:from-[#0b1220] dark:to-[#020617]">
            <p className="text-[11px] uppercase tracking-wide text-slate-400">Net worth pace</p>
            <p className="mt-2 font-display text-xl font-semibold text-slate-900 dark:text-white">+12.4%</p>
          </div>
          <div className="w-full flex flex-col items-center justify-center rounded-xl bg-gradient-to-br from-white via-blue-50 to-blue-100 px-4 py-3 text-center dark:border dark:border-white/10 dark:bg-gradient-to-br dark:from-[#0b1220] dark:to-[#020617]">
            <p className="text-[11px] uppercase tracking-wide text-slate-400">Cash flow health</p>
            <p className="mt-2 font-display text-xl font-semibold text-slate-900 dark:text-white">Strong</p>
          </div>
        </div>
      </div>
    </div>
  )
}
