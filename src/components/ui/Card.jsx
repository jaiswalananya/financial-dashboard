import { motion } from 'framer-motion'
import clsx from 'clsx'

export function Card({ className, children, hover = false }) {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={hover ? { type: 'spring', stiffness: 220, damping: 20 } : undefined}
      className={clsx(
        'relative overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-5 shadow-md backdrop-blur-xl transition-all duration-300 ease-in-out dark:border-white/10 dark:bg-gradient-to-br dark:from-[#020617] dark:via-[#0b1220] dark:to-[#0f172a] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_10px_40px_rgba(0,0,0,0.7)] dark:hover:border-white/15 dark:hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_0_30px_rgba(59,130,246,0.08),0_14px_44px_rgba(0,0,0,0.7)]',
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-slate-100/20 dark:from-white/[0.03] dark:via-transparent dark:to-sky-400/[0.03]" />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  )
}
