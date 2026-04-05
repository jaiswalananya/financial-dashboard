import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import { Button } from './ui/Button'

const initialForm = {
  date: '',
  description: '',
  amount: '',
  category: '',
  type: 'expense',
}

export function AddTransactionModal({ open, onClose, onSubmit, transaction }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (transaction) {
      setForm({ ...transaction, amount: String(transaction.amount) })
      return
    }
    setForm(initialForm)
  }, [transaction, open])

  const validate = () => {
    const nextErrors = {}
    if (!form.date) nextErrors.date = 'Date is required'
    if (!form.description.trim()) nextErrors.description = 'Description is required'
    if (!form.category.trim()) nextErrors.category = 'Category is required'
    if (!form.amount || Number(form.amount) <= 0) nextErrors.amount = 'Amount must be greater than 0'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return

    onSubmit({
      ...transaction,
      ...form,
      amount: Number(form.amount),
      id: transaction?.id ?? `txn-${Date.now()}`,
    })
    onClose()
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-md"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 max-[480px]:items-end max-[480px]:px-3 max-[480px]:pb-3 max-[480px]:pt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              className="w-full max-w-[500px] overflow-y-auto rounded-[2rem] border border-white/10 bg-gradient-to-br from-white via-blue-50 to-blue-100 p-6 shadow-glass backdrop-blur-2xl dark:bg-gradient-to-b dark:from-[#020617] dark:via-[#0b1220] dark:to-[#0f172a] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_10px_40px_rgba(0,0,0,0.8)] max-[480px]:max-h-[92vh] max-[480px]:max-w-none max-[480px]:rounded-[1.75rem] max-[480px]:p-4 max-[480px]:pb-6 max-[480px]:scroll-smooth"
            >
              <div className="mb-6 flex items-start justify-between gap-4 max-[480px]:mb-5">
                <div className="min-w-0 flex-1">
                  <p className="text-sm text-sky-500">{transaction ? 'Edit transaction' : 'Add transaction'}</p>
                  <h2 className="font-display text-2xl font-semibold text-slate-950 dark:text-white">
                    {transaction ? 'Refine a financial record' : 'Create a new financial entry'}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-2xl border border-slate-200/80 p-2 text-slate-500 dark:border-white/10"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2 max-[480px]:grid-cols-1 max-[480px]:pb-4">
                {[
                  { key: 'date', label: 'Date', type: 'date' },
                  { key: 'description', label: 'Description', type: 'text' },
                  { key: 'amount', label: 'Amount', type: 'number', step: '0.01' },
                  { key: 'category', label: 'Category', type: 'text' },
                ].map((field) => (
                  <label key={field.key} className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">
                      {field.label}
                    </span>
                    <input
                      type={field.type}
                      step={field.step}
                      value={form[field.key]}
                      onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))}
                      className="w-full rounded-2xl border border-slate-200/80 bg-white/70 px-4 py-3 outline-none transition focus:border-sky-400 dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0f172a] dark:to-[#020617] dark:text-white"
                    />
                    {errors[field.key] ? <span className="mt-2 block text-xs text-rose-500">{errors[field.key]}</span> : null}
                  </label>
                ))}

                <label className="block md:col-span-2 max-[480px]:col-span-1">
                  <span className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200">Type</span>
                  <div className="flex gap-3">
                    {['income', 'expense'].map((type) => (
                      <button
                        type="button"
                        key={type}
                        onClick={() => setForm((current) => ({ ...current, type }))}
                        className={`flex-1 rounded-2xl border px-4 py-3 text-sm font-medium capitalize transition ${
                          form.type === type
                            ? 'border-sky-500 bg-sky-500/10 text-sky-500'
                            : 'border-slate-200/80 text-slate-600 dark:border-white/10 dark:text-slate-300'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </label>

                <div className="mt-2 flex justify-end gap-3 pb-1 md:col-span-2 max-[480px]:col-span-1 max-[480px]:flex-col max-[480px]:pt-2">
                  <Button type="button" variant="ghost" className="max-[480px]:w-full" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button type="submit" className="max-[480px]:w-full">{transaction ? 'Save changes' : 'Add transaction'}</Button>
                </div>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
