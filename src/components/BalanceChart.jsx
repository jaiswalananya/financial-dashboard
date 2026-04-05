import { motion } from 'framer-motion'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Card } from './ui/Card'
import { currency } from '../utils/finance'

export function BalanceChart({ data, collapsed, theme }) {
  if (!data?.length) return null

  const isDark = theme === 'dark'
  const axisColor = isDark ? '#94a3b8' : '#475569'
  const chartStroke = isDark ? '#60a5fa' : '#1d4ed8'
  const gridStroke = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(148, 163, 184, 0.2)'
  const tooltipBackground = isDark ? 'rgba(2,6,23,0.96)' : 'rgba(255,255,255,0.96)'
  const tooltipText = isDark ? '#ffffff' : '#0f172a'

  return (
    <Card className="h-full overflow-hidden p-6">
      <div className="flex h-full flex-col">
        <div>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="mb-2 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Balance over time</p>
              <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
                Smooth growth trajectory
              </h3>
            </div>
            <div className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-500 dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0f172a] dark:to-[#020617] dark:text-slate-300">
              Updated live
            </div>
          </div>
          <p className="mb-2 text-sm text-slate-500 dark:text-slate-300">
            Six-month liquidity trend with softer smoothing and restrained chart accents.
          </p>
        </div>

        <div className="flex flex-1 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="w-full"
          >
            <div className="h-[260px] w-full">
              <ResponsiveContainer key={collapsed ? 'collapsed' : 'expanded'} width="100%" height="100%">
                <AreaChart data={data} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="balanceFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={chartStroke} stopOpacity={0.26} />
                      <stop offset="100%" stopColor={chartStroke} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" stroke={gridStroke} />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: axisColor, fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tickFormatter={(value) => `$${value / 1000}k`} tick={{ fill: axisColor, fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      borderRadius: '20px',
                      border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(148,163,184,0.24)',
                      background: tooltipBackground,
                      color: tooltipText,
                    }}
                    formatter={(value) => [currency.format(value), 'Balance']}
                  />
                  <Area
                    type="monotone"
                    dataKey="balance"
                    stroke={chartStroke}
                    strokeWidth={3}
                    fill="url(#balanceFill)"
                    dot={false}
                    activeDot={{ r: 5 }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </Card>
  )
}
