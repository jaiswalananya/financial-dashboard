import { motion } from 'framer-motion'
import clsx from 'clsx'

export function Button({ className, variant = 'primary', children, ...props }) {
  return (
    <motion.button
      whileHover={{ y: -1, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ease-in-out disabled:pointer-events-none disabled:opacity-50',
        variant === 'primary' &&
          'bg-slate-900 text-white hover:brightness-110 dark:border dark:border-white/10 dark:bg-gradient-to-b dark:from-[#020617] dark:to-[#0b1220] dark:text-white dark:shadow-[0_10px_30px_rgba(0,0,0,0.55)] dark:hover:bg-[#0b1220] dark:hover:shadow-[0_0_30px_rgba(59,130,246,0.08)]',
        variant === 'ghost' &&
          'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0f172a] dark:to-[#020617] dark:text-slate-200 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] dark:hover:bg-[#0b1220] dark:hover:text-white',
        variant === 'danger' && 'bg-rose-500/90 text-white hover:brightness-105',
        className,
      )}
      {...props}
    >
      {children}
    </motion.button>
  )
}
