import { Card } from './ui/Card'

export function ExecutiveOverview({ balance, savings, highestCategory, change, role }) {
  return (
    <Card className="w-full overflow-hidden rounded-2xl border border-blue-100 bg-gradient-to-br from-white via-blue-50 to-blue-100/40 p-4 shadow-[0_10px_30px_rgba(59,130,246,0.08)] md:p-6 dark:border-white/10 dark:bg-gradient-to-r dark:from-[#020617] dark:via-[#0b1220] dark:to-[#020617]">
      <div className="mb-4 h-[2px] w-20 rounded-full bg-gradient-to-r from-blue-500 to-transparent" />
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr] items-stretch">
        <div className="flex h-full flex-col justify-between">
          <p className="mb-2 text-xs uppercase tracking-wide text-gray-500 dark:text-slate-400">Executive overview</p>
          <h2 className="max-w-2xl font-display text-3xl font-semibold leading-tight text-gray-900 dark:text-white md:text-4xl">
            Cash management with clearer balance and calmer contrast.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-gray-600 dark:text-slate-300">
            A clean snapshot of liquidity, momentum, and expense concentration with stronger hierarchy and more breathable spacing.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4">
            <div className="w-full flex flex-col justify-center items-center text-center rounded-xl border border-gray-200 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-4 dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0b1220] dark:to-[#020617] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
              <p className="text-[11px] uppercase tracking-wide text-gray-500 dark:text-slate-400">Available capital</p>
              <p className="mt-2 font-display text-2xl font-semibold text-gray-900 dark:text-white">{balance}</p>
            </div>
            <div className="w-full flex flex-col justify-center items-center text-center rounded-xl border border-gray-200 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-4 dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0b1220] dark:to-[#020617] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
              <p className="text-[11px] uppercase tracking-wide text-gray-500 dark:text-slate-400">Monthly savings</p>
              <p className="mt-2 font-display text-2xl font-semibold text-gray-900 dark:text-white">{savings}</p>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
          <div className="rounded-xl border border-gray-200 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-4 backdrop-blur-sm dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0b1220] dark:to-[#020617] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
            <p className="text-[11px] uppercase tracking-wide text-gray-500 dark:text-slate-400">Highest expense lane</p>
            <p className="mt-3 font-display text-2xl font-semibold text-gray-900 dark:text-white">{highestCategory}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-4 backdrop-blur-sm dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0b1220] dark:to-[#020617] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
            <p className="text-[11px] uppercase tracking-wide text-gray-500 dark:text-slate-400">Monthly delta</p>
            <p className="mt-3 font-display text-2xl font-semibold text-gray-900 dark:text-white">{change}</p>
          </div>
          <div className="rounded-xl border border-gray-200 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-4 backdrop-blur-sm dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0b1220] dark:to-[#020617] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]">
            <p className="text-[11px] uppercase tracking-wide text-gray-500 dark:text-slate-400">Role permissions</p>
            <p className="mt-3 font-display text-2xl font-semibold capitalize text-gray-900 dark:text-white">{role}</p>
          </div>
        </div>
      </div>
    </Card>
  )
}
