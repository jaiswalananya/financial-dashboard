export function Skeleton({ className = '' }) {
  return (
    <div
      className={`animate-pulse rounded-3xl bg-slate-200/70 dark:bg-gradient-to-br dark:from-[#0b1220] dark:via-[#0f172a] dark:to-[#020617] ${className}`}
      aria-hidden="true"
    />
  )
}
