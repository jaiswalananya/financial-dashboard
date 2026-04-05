import { Inbox } from 'lucide-react'
import { motion } from 'framer-motion'

export function EmptyState({ title, message, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex min-h-[280px] flex-col items-center justify-center rounded-4xl border border-dashed border-slate-300/80 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-8 text-center dark:border-white/10 dark:bg-gradient-to-br dark:from-[#020617] dark:via-[#0b1220] dark:to-[#0f172a]"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-sky-500/10 text-sky-500">
        <Inbox size={28} />
      </div>
      <h3 className="mt-5 font-display text-2xl font-semibold text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-6 text-slate-500 dark:text-slate-300">{message}</p>
      {action ? <div className="mt-6">{action}</div> : null}
    </motion.div>
  )
}
