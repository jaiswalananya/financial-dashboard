import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  BarChart,
  Bar,
  Area,
  AreaChart,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts'
import { Sparkles, TrendingUp, Wallet } from 'lucide-react'
import { Card } from './ui/Card'
import { currency } from '../utils/finance'

const getTooltipStyle = (isDark) => ({
  background: isDark ? 'rgba(2, 6, 23, 0.96)' : 'rgba(255, 255, 255, 0.98)',
  border: isDark ? '1px solid rgba(255,255,255,0.10)' : '1px solid rgba(148,163,184,0.24)',
  borderRadius: 10,
  color: isDark ? '#ffffff' : '#0f172a',
  padding: '8px 10px',
})

export function InsightsSection({ insights, visuals, theme }) {
  const isDark = theme === 'dark'

  return (
    <section className="flex flex-col gap-6">
      <HeroInsight insights={insights} visuals={visuals} />

      <div className="grid gap-6 lg:grid-cols-3">
        <CategoryCard insights={insights} visuals={visuals} isDark={isDark} />
        <SpendMomentumCard insights={insights} visuals={visuals} isDark={isDark} />
        <SavingsRunwayCard visuals={visuals} isDark={isDark} />
      </div>

      <TrendBriefCard insights={insights} visuals={visuals} isDark={isDark} />
    </section>
  )
}

export function HeroInsight({ insights, visuals }) {
  return (
    <Card className="relative overflow-hidden p-6 text-center md:p-8 dark:bg-gradient-to-r dark:from-[#020617] dark:via-[#0b1220] dark:to-[#020617]">
      <div className="relative z-10">
        <div className="mb-3 flex justify-center">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/20 to-cyan-400/10 shadow-[0_0_20px_rgba(59,130,246,0.15)]">
            <Sparkles size={18} className="text-blue-400" />
          </div>
        </div>
        <p className="mb-2 text-center text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
          Hero Insight
        </p>
        <h2 className="text-3xl font-semibold leading-tight text-slate-900 dark:text-white md:text-4xl">
          You&apos;re saving {(insights.change * 100).toFixed(1)}% more discipline than last month.
        </h2>
        <p className="mx-auto mt-3 max-w-4xl text-base text-slate-500 dark:text-slate-300">
          Net savings landed at {currency.format(visuals.savingsTotal)} this month while your strongest spending pulse stayed in{' '}
          {visuals.highestCategory?.name ?? 'Travel'}.
        </p>
      </div>
    </Card>
  )
}

export function CategoryCard({ insights, visuals, isDark }) {
  const dominant = visuals.highestCategory?.value ?? 0
  const dominantName = visuals.highestCategory?.name ?? 'Travel'
  const pieData = [
    { name: 'dominant', value: Math.max(0, visuals.categoryShare || 0), fill: isDark ? '#22c55e' : '#0f766e' },
    { name: 'rest', value: Math.max(0, 100 - (visuals.categoryShare || 0)), fill: isDark ? '#38bdf8' : '#334155' },
  ]

  return (
    <Card className="h-full p-5">
      <div className="flex h-full flex-col justify-between rounded-2xl">
        <div>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Category Dominance</p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                {(visuals.categoryShare || 0).toFixed(0)}%
              </h3>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-gradient-to-br from-red-500/20 to-rose-400/10">
              <Sparkles size={18} className="text-red-400" />
            </div>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            You spent {(insights.change * 100).toFixed(1)}% more on {dominantName} this month, making it your biggest cost center.
          </p>
        </div>

        <div className="mt-5 flex items-center gap-6">
          <div className="flex h-28 w-28 shrink-0 items-center justify-center drop-shadow-[0_0_12px_rgba(56,189,248,0.25)]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" innerRadius={22} outerRadius={46} paddingAngle={0} stroke="none">
                  {pieData.map((slice) => (
                    <Cell key={slice.name} fill={slice.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex flex-col gap-1">
            <p className="text-base font-semibold text-slate-900 dark:text-white">{dominantName}</p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Accounts for {currency.format(Math.round(dominant))} of total expense volume.
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}

export function SpendMomentumCard({ insights, visuals, isDark }) {
  const spendData = (visuals.spendSparkline || []).map((item, index) => ({
    x: index + 1,
    y: item.cumulative,
  }))

  return (
    <Card className="h-full p-5">
      <div className="flex h-full flex-col justify-between rounded-2xl">
        <div>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Spend Momentum</p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                {currency.format(insights.currentSpend)}
              </h3>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-gradient-to-br from-indigo-500/20 to-purple-400/10">
              <TrendingUp size={18} className="text-indigo-400" />
            </div>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Your expense curve accelerated through the month. The sparkline shows how quickly outflows built up after each spending event.
          </p>
        </div>

        <div className="mt-4 h-[120px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={spendData} margin={{ top: 8, right: 8, bottom: 6, left: 0 }}>
              <defs>
                <linearGradient id="spendGlow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={isDark ? '#38bdf8' : '#1e3a8a'} stopOpacity={0.45} />
                  <stop offset="100%" stopColor={isDark ? '#38bdf8' : '#1e3a8a'} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <XAxis dataKey="x" hide />
              <YAxis hide domain={['auto', 'auto']} />
              <Tooltip contentStyle={getTooltipStyle(isDark)} />
              <Area type="monotone" dataKey="y" stroke="none" fill="url(#spendGlow)" />
              <Line type="monotone" dataKey="y" stroke={isDark ? '#38bdf8' : '#1e3a8a'} strokeWidth={3} dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  )
}

export function SavingsRunwayCard({ visuals, isDark }) {
  const thisMonth = visuals.comparison?.[1]?.value ?? 0

  return (
    <Card className="h-full p-5">
      <div className="flex h-full flex-col justify-between rounded-2xl">
        <div>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Savings Runway</p>
              <h3 className="mt-2 text-lg font-semibold text-slate-900 dark:text-white">
                {currency.format(Math.round(visuals.savingsTotal || 0))}
              </h3>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-gradient-to-br from-green-500/20 to-emerald-400/10">
              <Wallet size={18} className="text-green-400" />
            </div>
          </div>

          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            You are preserving more capital than last cycle. The bar view compares this month with the prior month at a glance.
          </p>
        </div>

        <div className="mt-4 flex h-[120px] w-full items-end justify-center">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[{ name: 'current', value: thisMonth }]} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
              <XAxis hide dataKey="name" />
              <YAxis hide />
              <Tooltip contentStyle={getTooltipStyle(isDark)} />
              <Bar dataKey="value" fill={isDark ? '#22c55e' : '#047857'} radius={[10, 10, 0, 0]} maxBarSize={58} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </Card>
  )
}

export function TrendBriefCard({ insights, visuals, isDark }) {
  const colors = isDark ? ['#38bdf8', '#60a5fa', '#22c55e', '#f59e0b'] : ['#1e3a8a', '#334155', '#0f766e', '#b45309']
  const topCategories = (visuals.categoryBreakdown || []).slice(0, 4).map((item, index) => ({
    ...item,
    fill: colors[index] || item.fill,
  }))
  const maxValue = topCategories[0]?.value || 1

  return (
    <Card className="p-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Trend Brief</p>
          <h3 className="mt-3 text-3xl font-semibold leading-tight text-slate-900 dark:text-white md:text-4xl">
            Story behind the month
          </h3>
          <p className="mt-4 text-base leading-7 text-slate-500 dark:text-slate-300">
            Spending stayed concentrated in {visuals.highestCategory?.name ?? 'Travel'}, while overall monthly outflow increased{' '}
            {(insights.change * 100).toFixed(1)}% versus last month.
          </p>

          <div className="mt-6 h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={visuals.spendSparkline} margin={{ top: 12, right: 0, bottom: 0, left: 0 }}>
                <defs>
                  <linearGradient id="trendFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={isDark ? '#22c55e' : '#0f766e'} stopOpacity={0.36} />
                    <stop offset="100%" stopColor={isDark ? '#22c55e' : '#0f766e'} stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <XAxis hide dataKey="label" />
                <YAxis hide />
                <Tooltip contentStyle={getTooltipStyle(isDark)} />
                <Area type="monotone" dataKey="cumulative" stroke={isDark ? '#22c55e' : '#0f766e'} strokeWidth={2.5} fill="url(#trendFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {topCategories.map((item) => (
            <div key={item.name} className="flex flex-col gap-2 rounded-xl border border-slate-200 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-4 dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0f172a] dark:to-[#020617]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.fill }} />
                  <span className="truncate text-base font-semibold text-slate-900 dark:text-white">{item.name}</span>
                </div>
                <span className="text-xl font-semibold text-slate-900 dark:text-white">{currency.format(Math.round(item.value))}</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                <div className="h-full rounded-full" style={{ width: `${Math.max(8, (item.value / maxValue) * 100)}%`, backgroundColor: item.fill }} />
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-300">
                {item.name === topCategories[0]?.name
                  ? 'Largest drag on monthly efficiency.'
                  : 'Secondary pressure shaping the expense curve.'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  )
}
