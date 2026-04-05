import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownCircle, ArrowUpCircle, Wallet } from 'lucide-react'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'
import { SummaryCard } from './components/SummaryCard'
import { BalanceChart } from './components/BalanceChart'
import { SpendingDonut } from './components/SpendingDonut'
import { TransactionTable } from './components/TransactionTable'
import { ExecutiveOverview } from './components/ExecutiveOverview'
import { InsightsSection } from './components/InsightsSection'
import { AddTransactionModal } from './components/AddTransactionModal'
import { Skeleton } from './components/ui/Skeleton'
import { Card } from './components/ui/Card'
import { Button } from './components/ui/Button'
import { balanceSeries } from './data/seed'
import { useFinanceStore } from './store/useFinanceStore'
import { currency, downloadCsv, getCategoryBreakdown, getInsightVisuals, getInsights, getSummaryMetrics } from './utils/finance'

function App() {
  const {
    transactions,
    filters,
    role,
    theme,
    sortBy,
    isSidebarCollapsed,
    isBooting,
    setFilters,
    setRole,
    toggleTheme,
    setSortBy,
    toggleSidebar,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    finishBoot,
  } = useFinanceStore()

  const [activeSection, setActiveSection] = useState('overview')
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingTransaction, setEditingTransaction] = useState(null)

  useEffect(() => {
    const isDark = theme === 'dark'
    document.documentElement.classList.toggle('dark', isDark)
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    const timer = window.setTimeout(() => finishBoot(), 900)
    return () => window.clearTimeout(timer)
  }, [finishBoot])

  const summary = useMemo(() => getSummaryMetrics(transactions), [transactions])
  const spendingData = useMemo(() => getCategoryBreakdown(transactions), [transactions])
  const insights = useMemo(() => getInsights(transactions), [transactions])
  const insightVisuals = useMemo(() => getInsightVisuals(transactions), [transactions])

  const summaryCards = [
    {
      title: 'Total Balance',
      value: summary.balance,
      icon: Wallet,
      trend: 12.4,
      tone: 'bg-gradient-to-br from-blue-300 to-blue-400',
    },
    {
      title: 'Total Income',
      value: summary.income,
      icon: ArrowUpCircle,
      trend: 8.1,
      tone: 'bg-gradient-to-br from-emerald-300 to-teal-400',
    },
    {
      title: 'Total Expenses',
      value: summary.expenses,
      icon: ArrowDownCircle,
      trend: -3.2,
      tone: 'bg-gradient-to-br from-rose-300 to-amber-300',
    },
  ]

  const handleSaveTransaction = (transaction) => {
    if (editingTransaction) {
      updateTransaction(transaction)
      setEditingTransaction(null)
      return
    }
    addTransaction(transaction)
  }

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-500">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-10 top-20 h-44 w-44 rounded-full bg-blue-200/30 blur-3xl" />
        <div className="absolute bottom-20 right-10 h-52 w-52 rounded-full bg-slate-200/50 blur-3xl" />
      </div>

      {isSidebarOpen ? (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
          aria-hidden="true"
        />
      ) : null}

      <div className="relative mx-auto flex w-full max-w-[1600px] gap-4 bg-transparent p-4 md:p-6 lg:gap-6 lg:p-8">
        <Sidebar
          activeSection={activeSection}
          onNavigate={setActiveSection}
          collapsed={isSidebarCollapsed}
          onToggleCollapsed={toggleSidebar}
          theme={theme}
          onToggleTheme={toggleTheme}
          role={role}
          onRoleChange={setRole}
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
        />

        <main className={`min-w-0 flex-1 overflow-x-hidden ${isSidebarCollapsed ? 'lg:ml-[104px]' : 'lg:ml-[300px]'}`}>
          <TopBar onToggleMobileNav={() => setIsSidebarOpen((prev) => !prev)} isSidebarOpen={isSidebarOpen} />

          <AnimatePresence mode="wait">
            <motion.div
              key={activeSection}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="min-w-0 space-y-8"
            >
              <section id="overview" className={activeSection !== 'overview' ? 'hidden' : ''}>
                {isBooting ? (
                  <div className="flex w-full flex-col gap-6">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                      <Skeleton className="h-40" />
                      <Skeleton className="h-40" />
                      <Skeleton className="h-40" />
                    </div>
                    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.5fr_1fr]">
                      <Skeleton className="h-[360px]" />
                      <Skeleton className="h-[360px]" />
                    </div>
                  </div>
                ) : (
                  <div className="flex w-full flex-col gap-6">
                    <ExecutiveOverview
                      balance={currency.format(summary.balance)}
                      savings={currency.format(insights.savings)}
                      highestCategory={insights.highestCategory?.name ?? 'N/A'}
                      change={`${insights.change >= 0 ? '+' : ''}${(insights.change * 100).toFixed(1)}%`}
                      role={role}
                    />

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                      {summaryCards.map((card) => (
                        <SummaryCard key={card.title} {...card} />
                      ))}
                    </div>

                    <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1.45fr_1fr]">
                      <BalanceChart data={balanceSeries} collapsed={isSidebarCollapsed} theme={theme} />
                      <SpendingDonut data={spendingData} collapsed={isSidebarCollapsed} theme={theme} />
                    </div>

                    <Card className="w-full overflow-hidden p-4 md:p-6">
                      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                        <div>
                          <p className="mb-2 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Signals</p>
                          <h3 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
                            Fast read on your current cash posture
                          </h3>
                        </div>
                        {role === 'admin' ? (
                          <Button
                            onClick={() => {
                              setEditingTransaction(null)
                              setModalOpen(true)
                            }}
                          >
                            Create new movement
                          </Button>
                        ) : (
                          <div className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-sm text-slate-500 dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0f172a] dark:to-[#020617] dark:text-slate-300">
                            Viewer mode: read-only
                          </div>
                        )}
                      </div>
                      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <div className="rounded-2xl bg-gradient-to-br from-white via-blue-50 to-blue-100 p-5 dark:border dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0b1220] dark:to-[#020617] dark:shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
                          <p className="mb-2 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Cash reserve</p>
                          <p className="mt-3 font-display text-2xl font-semibold text-slate-900 dark:text-white">{currency.format(summary.balance)}</p>
                        </div>
                        <div className="rounded-2xl bg-gradient-to-br from-white via-blue-50 to-blue-100 p-5 dark:border dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0b1220] dark:to-[#020617] dark:shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
                          <p className="mb-2 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Highest spend</p>
                          <p className="mt-3 font-display text-2xl font-semibold text-slate-900 dark:text-white">{insights.highestCategory?.name ?? 'N/A'}</p>
                        </div>
                        <div className="rounded-2xl bg-gradient-to-br from-white via-blue-50 to-blue-100 p-5 dark:border dark:border-white/10 dark:bg-gradient-to-b dark:from-[#0b1220] dark:to-[#020617] dark:shadow-[0_8px_30px_rgba(0,0,0,0.6)]">
                          <p className="mb-2 text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">Savings this month</p>
                          <p className="mt-3 font-display text-2xl font-semibold text-slate-900 dark:text-white">{currency.format(insights.savings)}</p>
                        </div>
                      </div>
                    </Card>
                  </div>
                )}
              </section>

              <section id="transactions" className={activeSection !== 'transactions' ? 'hidden' : ''}>
                {isBooting ? (
                  <div className="space-y-4">
                    <Skeleton className="h-24" />
                    <Skeleton className="h-[420px]" />
                  </div>
                ) : (
                  <TransactionTable
                    transactions={transactions}
                    filters={filters}
                    sortBy={sortBy}
                    onFilterChange={setFilters}
                    onSortChange={setSortBy}
                    onExport={() => downloadCsv(transactions)}
                    role={role}
                    onAdd={() => {
                      setEditingTransaction(null)
                      setModalOpen(true)
                    }}
                    onEdit={(transaction) => {
                      setEditingTransaction(transaction)
                      setModalOpen(true)
                    }}
                    onDelete={deleteTransaction}
                  />
                )}
              </section>

              <section id="insights" className={activeSection !== 'insights' ? 'hidden' : ''}>
                {isBooting ? (
                  <div className="space-y-6">
                    <Skeleton className="h-56" />
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                      <Skeleton className="h-72" />
                      <Skeleton className="h-72" />
                      <Skeleton className="h-72" />
                    </div>
                    <Skeleton className="h-[360px]" />
                  </div>
                ) : (
                    <InsightsSection insights={insights} visuals={insightVisuals} theme={theme} />
                  )}
              </section>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <AddTransactionModal
        open={modalOpen}
        onClose={() => {
          setModalOpen(false)
          setEditingTransaction(null)
        }}
        onSubmit={handleSaveTransaction}
        transaction={editingTransaction}
      />
    </div>
  )
}

export default App
