import { motion } from 'framer-motion'
import { Card } from './ui/Card'

export function InsightCard({ icon: Icon, title, value, description, progress, tone }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="h-full"
    >
      <Card className="h-full p-6 rounded-2xl">
        {/* TOP SECTION */}
        <div className="flex items-start justify-between">
          <div>
            <p className="mb-2 text-[11px] uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400">
              {title}
            </p>

            <h3 className="text-2xl font-semibold text-slate-900 dark:text-white">
              {value}
            </h3>
          </div>

          <div className={`rounded-xl p-3 ${tone} bg-opacity-20`}>
            <Icon size={18} className="text-slate-900 dark:text-white" />
          </div>
        </div>

        {/* DESCRIPTION */}
        <p className="mt-4 text-sm leading-6 text-slate-500 dark:text-slate-300">
          {description}
        </p>

        {/* PROGRESS BAR */}
        <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-blue-400 to-blue-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </Card>
    </motion.div>
  )
}
