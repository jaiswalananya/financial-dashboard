import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { motion } from 'framer-motion'
import { Card } from './ui/Card'
import { preciseCurrency } from '../utils/finance'

export function SpendingDonut({ data, collapsed, theme }) {
  if (!data) return null

  const isDark = theme === 'dark'
  const tooltipBackground = isDark ? 'rgba(2,6,23,0.96)' : 'rgba(255,255,255,0.96)'

  return (
    <Card className="overflow-hidden p-6">
      <div className="mb-4">
        <p className="mb-2 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Spending by category</p>
        <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
          Expense mix distribution
        </h3>
      </div>
      <p className="mb-4 text-sm text-slate-500 dark:text-slate-300">
        Category allocation with softer palette treatment and clearer spacing.
      </p>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}>
        {data.length ? (
          <div className="flex min-w-0 flex-col gap-6 xl:flex-row">
            <div className="flex min-h-[250px] w-full min-w-0 items-center justify-center">
              <div className="w-full max-w-[260px] min-h-[250px]">
                <div className="mx-auto w-full h-[250px] min-h-[250px]">
                  <ResponsiveContainer key={collapsed ? 'collapsed' : 'expanded'} width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={60}
                        outerRadius={92}
                        paddingAngle={3}
                      >
                        {data.map((entry) => (
                          <Cell key={entry.name} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          borderRadius: '18px',
                          border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(148,163,184,0.24)',
                          background: tooltipBackground,
                        }}
                        formatter={(value) => [preciseCurrency.format(value), 'Spend']}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
            <div className="flex w-full min-w-0 flex-col gap-3">
              {data.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-gradient-to-br from-white via-blue-50 to-blue-100 px-4 py-2 transition-all duration-200 ease-in-out hover:bg-slate-100 dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0f172a] dark:to-[#020617] dark:hover:bg-[#0b1220]"
                >
                  <div className="flex items-center gap-3">
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: item.fill }} />
                    <span className="text-sm font-medium text-slate-700 dark:text-white">{item.name}</span>
                  </div>
                  <span className="text-sm text-slate-500 dark:text-slate-300">
                    {preciseCurrency.format(item.value)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex min-h-[250px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300/70 text-center dark:border-white/10">
            <p className="font-medium text-slate-700 dark:text-white">No expense data yet</p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">Add expense transactions to populate the chart.</p>
          </div>
        )}
      </motion.div>
    </Card>
  )
}
