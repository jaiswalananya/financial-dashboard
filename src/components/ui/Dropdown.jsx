import { useEffect, useRef, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import clsx from 'clsx'

export function Dropdown({
  value,
  options,
  onChange,
  placeholder,
  className,
  buttonClassName,
  menuClassName,
}) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        setOpen(false)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [])

  const selectedOption = options.find((option) => option.value === value)

  return (
    <div ref={containerRef} className={clsx('relative', className)}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        className={clsx(
          'flex w-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-left text-sm text-slate-900 transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-400 dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0f172a] dark:to-[#020617] dark:text-white dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]',
          buttonClassName,
        )}
      >
        <span className="truncate">{selectedOption?.label ?? placeholder}</span>
        <ChevronDown
          size={16}
          className={clsx('shrink-0 text-slate-400 transition-transform duration-200 dark:text-slate-400', open && 'rotate-180')}
        />
      </button>

      {open ? (
        <div
          className={clsx(
            'absolute top-full z-30 mt-2 w-full rounded-xl border border-slate-200 bg-white shadow-lg backdrop-blur-md dark:border-white/10 dark:bg-gradient-to-b dark:from-[#020617] dark:to-[#0b1220] dark:shadow-[0_10px_40px_rgba(0,0,0,0.8)]',
            menuClassName,
          )}
        >
          <div className="py-1">
            {options.map((option) => {
              const active = option.value === value
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onChange(option.value)
                    setOpen(false)
                  }}
                  className={clsx(
                    'flex w-full items-center px-4 py-2 text-sm transition-all duration-200',
                    active
                      ? 'text-blue-500 dark:text-blue-400'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white',
                  )}
                >
                  {option.label}
                </button>
              )
            })}
          </div>
        </div>
      ) : null}
    </div>
  )
}
