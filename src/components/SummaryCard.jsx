import { TrendingDown, TrendingUp } from 'lucide-react'
import { Card } from './ui/Card'
import { currency } from '../utils/finance'

export function SummaryCard({ title, value, icon: Icon, trend, tone }) {
  const positive = trend >= 0

  return (
    <Card hover className="min-h-[140px] overflow-hidden p-5">
      <div className="flex h-full flex-col justify-between gap-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-400">{title}</p>
            <h3 className="font-display text-3xl font-semibold text-slate-900 dark:text-white">
              {currency.format(value)}
            </h3>
          </div>
          <div className={`rounded-2xl p-3 ${tone}`}>
            <Icon size={21} className="text-white" />
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-2">
            <div
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                positive
                  ? 'bg-emerald-500/15 text-emerald-500'
                  : 'bg-rose-500/15 text-rose-500'
              }`}
            >
              {positive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              <span>{Math.abs(trend).toFixed(1)}%</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-300">vs previous month</p>
          </div>
          <div className="flex items-end justify-between gap-4">
            <div className="flex gap-1.5">
              {[32, 44, 30, 52, 40, 58, 46].map((height, index) => (
                <span
                  key={index}
                  className="w-2 rounded-full bg-gradient-to-t from-slate-200 to-slate-400 dark:from-white/10 dark:to-white/40"
                  style={{ height }}
                />
              ))}
            </div>
            <p className="rounded-full bg-slate-100 px-3 py-1 text-[11px] uppercase tracking-wide text-slate-500 dark:border dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0f172a] dark:to-[#020617] dark:text-slate-300">
              7-day pulse
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}
