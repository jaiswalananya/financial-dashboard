import { useEffect, useMemo, useState } from 'react'
import { Download, Filter, Pencil, Plus, Trash2 } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from './ui/Card'
import { Button } from './ui/Button'
import { Dropdown } from './ui/Dropdown'
import { EmptyState } from './EmptyState'
import { formatDate, preciseCurrency, sortTransactions } from '../utils/finance'

const PAGE_SIZE = 6

export function TransactionTable({
  transactions,
  filters,
  sortBy,
  onFilterChange,
  onSortChange,
  onExport,
  role,
  onAdd,
  onEdit,
  onDelete,
}) {
  const [page, setPage] = useState(1)

  useEffect(() => {
    setPage(1)
  }, [transactions, filters, sortBy])

  const categories = useMemo(
    () => ['all', ...new Set(transactions.map((item) => item.category))],
    [transactions],
  )

  const typeOptions = [
    { value: 'all', label: 'All types' },
    { value: 'income', label: 'Income' },
    { value: 'expense', label: 'Expense' },
  ]

  const categoryOptions = categories.map((category) => ({
    value: category,
    label: category === 'all' ? 'All categories' : category,
  }))

  const sortOptions = [
    { value: 'date-desc', label: 'Newest first' },
    { value: 'date-asc', label: 'Oldest first' },
    { value: 'amount-desc', label: 'Highest amount' },
    { value: 'amount-asc', label: 'Lowest amount' },
  ]

  const filtered = useMemo(() => {
    const items = transactions.filter((item) => {
      if (filters.type !== 'all' && item.type !== filters.type) return false
      if (filters.category !== 'all' && item.category !== filters.category) return false
      return true
    })
    return sortTransactions(items, sortBy)
  }, [transactions, filters, sortBy])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <Card className="w-full overflow-hidden p-4 md:p-6">
      <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <p className="mb-2 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Transaction ledger</p>
          <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
            Searchable, filterable, export-ready
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="ghost" onClick={onExport}>
            <Download size={16} />
            Export CSV
          </Button>
          {role === 'admin' && (
            <Button onClick={onAdd}>
              <Plus size={16} />
              Add Transaction
            </Button>
          )}
        </div>
      </div>

      <div className="mb-6 grid gap-4 rounded-2xl bg-gradient-to-br from-white via-blue-50 to-blue-100 p-3 md:grid-cols-3 dark:border dark:border-white/10 dark:bg-none dark:bg-[#020617] dark:backdrop-blur-md">
        <label className="flex items-center gap-3 rounded-xl bg-gradient-to-br from-white via-blue-50 to-blue-100 px-4 py-3 dark:bg-none dark:bg-[#0b1220]">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-gradient-to-b dark:from-[#0f172a] dark:to-[#020617] dark:text-slate-300">
            <Filter size={15} className="text-current" />
          </div>
          <Dropdown
            value={filters.type}
            options={typeOptions}
            onChange={(value) => onFilterChange({ type: value })}
            className="w-full"
            buttonClassName="border-0 bg-transparent px-0 py-0 shadow-none dark:bg-transparent"
            menuClassName="dark:bg-[rgba(2,6,23,0.96)]"
          />
        </label>

        <label className="flex items-center gap-3 rounded-xl bg-gradient-to-br from-white via-blue-50 to-blue-100 px-4 py-3 dark:bg-none dark:bg-[#0b1220]">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-gradient-to-b dark:from-[#0f172a] dark:to-[#020617] dark:text-slate-300">
            <Filter size={15} className="text-current" />
          </div>
          <Dropdown
            value={filters.category}
            options={categoryOptions}
            onChange={(value) => onFilterChange({ category: value })}
            className="w-full"
            buttonClassName="border-0 bg-transparent px-0 py-0 shadow-none dark:bg-transparent"
            menuClassName="dark:bg-[rgba(2,6,23,0.96)]"
          />
        </label>

        <label className="flex items-center gap-3 rounded-xl bg-gradient-to-br from-white via-blue-50 to-blue-100 px-4 py-3 dark:bg-none dark:bg-[#0b1220]">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-gradient-to-b dark:from-[#0f172a] dark:to-[#020617] dark:text-slate-300">
            <Filter size={15} className="text-current" />
          </div>
          <Dropdown
            value={sortBy}
            options={sortOptions}
            onChange={onSortChange}
            className="w-full"
            buttonClassName="border-0 bg-transparent px-0 py-0 shadow-none dark:bg-transparent"
            menuClassName="dark:bg-[rgba(2,6,23,0.96)]"
          />
        </label>
      </div>

      {filtered.length ? (
        <>
          <div className="hidden overflow-x-auto rounded-2xl bg-gradient-to-br from-white via-blue-50 to-blue-100 md:block dark:border dark:border-white/10 dark:bg-none dark:bg-[#020617]">
            <table className="min-w-[720px] w-full">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-400 dark:bg-[#0b1220] dark:text-slate-300">
                <tr>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Description</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Type</th>
                  <th className="px-5 py-4">Amount</th>
                  {role === 'admin' ? <th className="px-5 py-4 text-right">Actions</th> : null}
                </tr>
              </thead>
              <tbody>
                <AnimatePresence initial={false}>
                  {paged.map((item) => (
                    <motion.tr
                      key={item.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="border-t border-slate-200/70 bg-gradient-to-br from-white via-blue-50 to-blue-100 transition-all duration-200 ease-in-out hover:bg-slate-50 dark:border-white/10 dark:bg-none dark:bg-[#020617] dark:hover:bg-[#0b1220]"
                    >
                      <td className="px-5 py-4 text-sm text-slate-500 dark:text-slate-200">{formatDate(item.date)}</td>
                      <td className="px-5 py-4">
                        <div className="font-medium text-slate-900 dark:text-white">{item.description}</div>
                        <div className="mt-1 text-xs uppercase tracking-wide text-slate-400 dark:text-slate-400">Recorded movement</div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-200">
                          {item.category}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                            item.type === 'income'
                              ? 'bg-emerald-500/15 text-emerald-500'
                              : 'bg-rose-500/15 text-rose-500'
                          }`}
                        >
                          {item.type}
                        </span>
                      </td>
                      <td
                        className={`px-5 py-4 text-sm font-semibold ${
                          item.type === 'income' ? 'text-emerald-500' : 'text-rose-500'
                        }`}
                      >
                        {item.type === 'income' ? '+' : '-'}
                        {preciseCurrency.format(item.amount)}
                      </td>
                      {role === 'admin' ? (
                        <td className="px-5 py-4">
                          <div className="flex justify-end gap-2">
                            <button
                              onClick={() => onEdit(item)}
                              className="rounded-xl border border-slate-200/70 p-2 text-slate-500 transition-all duration-200 ease-in-out hover:bg-slate-50 hover:text-slate-900 dark:border-white/10 dark:hover:bg-white/10"
                              aria-label={`Edit ${item.description}`}
                            >
                              <Pencil size={15} />
                            </button>
                            <button
                              onClick={() => onDelete(item.id)}
                              className="rounded-xl border border-slate-200/70 p-2 text-slate-500 transition-all duration-200 ease-in-out hover:bg-slate-50 hover:text-rose-500 dark:border-white/10 dark:hover:bg-white/10"
                              aria-label={`Delete ${item.description}`}
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        </td>
                      ) : null}
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </div>

          <div className="space-y-3 md:hidden">
            {paged.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl bg-gradient-to-br from-white via-blue-50 to-blue-100 p-4 dark:border dark:border-white/10 dark:bg-none dark:bg-[#020617]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{item.description}</p>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-200">{formatDate(item.date)}</p>
                  </div>
                  <span className={`text-sm font-semibold ${item.type === 'income' ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {item.type === 'income' ? '+' : '-'}
                    {preciseCurrency.format(item.amount)}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="rounded-full bg-slate-900/5 px-3 py-1 text-xs font-semibold text-slate-600 dark:bg-white/10 dark:text-slate-200">
                    {item.category}
                  </span>
                  {role === 'admin' && (
                    <div className="flex gap-2">
                      <button onClick={() => onEdit(item)} className="rounded-xl border border-slate-200/70 p-2 dark:border-white/10">
                        <Pencil size={14} />
                      </button>
                      <button onClick={() => onDelete(item.id)} className="rounded-xl border border-slate-200/70 p-2 dark:border-white/10">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-2xl bg-gradient-to-br from-white via-blue-50 to-blue-100 px-4 py-4 max-[480px]:items-center max-[480px]:text-center sm:flex-row sm:items-center sm:justify-between dark:border dark:border-white/10 dark:bg-none dark:bg-[#020617]">
            <p className="shrink-0 text-sm text-slate-500 dark:text-slate-200">
              Showing {paged.length} of {filtered.length} entries
            </p>
            <div className="flex w-full items-center gap-2 max-[480px]:justify-center sm:w-auto">
              <Button
                variant="ghost"
                className="min-h-11 flex-1 whitespace-nowrap px-4 text-slate-900 dark:text-slate-200 disabled:opacity-60 disabled:text-slate-400 dark:disabled:text-slate-500 max-[480px]:basis-0 sm:flex-none"
                onClick={() => setPage((value) => Math.max(1, value - 1))}
                disabled={page === 1}
              >
                Previous
              </Button>
              <span className="min-w-[64px] whitespace-nowrap text-center text-sm text-slate-500 dark:text-slate-200">
                {page} / {totalPages}
              </span>
              <Button
                variant="ghost"
                className="min-h-11 flex-1 whitespace-nowrap px-4 max-[480px]:basis-0 sm:flex-none"
                onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
                disabled={page === totalPages}
              >
                Next
              </Button>
            </div>
          </div>
        </>
      ) : (
        <EmptyState
          title="No matching transactions"
          message="Try a wider filter or add a new transaction if you're in admin mode."
          action={role === 'admin' ? <Button onClick={onAdd}>Create entry</Button> : null}
        />
      )}
    </Card>
  )
}
