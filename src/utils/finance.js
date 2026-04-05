export const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export const preciseCurrency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 2,
})

export const formatDate = (value) =>
  new Date(value).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })

export const getSummaryMetrics = (transactions) => {
  const income = transactions
    .filter((item) => item.type === 'income')
    .reduce((sum, item) => sum + item.amount, 0)
  const expenses = transactions
    .filter((item) => item.type === 'expense')
    .reduce((sum, item) => sum + item.amount, 0)

  return {
    balance: income - expenses,
    income,
    expenses,
  }
}

export const getCategoryBreakdown = (transactions) => {
  const totals = transactions
    .filter((item) => item.type === 'expense')
    .reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + item.amount
      return acc
    }, {})

  return Object.entries(totals).map(([name, value], index) => ({
    name,
    value,
    fill: ['#38bdf8', '#34d399', '#60a5fa', '#f59e0b', '#f472b6', '#818cf8'][index % 6],
  }))
}

export const getInsights = (transactions) => {
  const expenses = transactions.filter((item) => item.type === 'expense')
  const income = transactions.filter((item) => item.type === 'income')
  const highestCategory = getCategoryBreakdown(transactions).sort((a, b) => b.value - a.value)[0]

  const now = new Date('2026-03-31')
  const currentMonth = now.getMonth()
  const previousMonth = currentMonth - 1

  const monthTotal = (items, month) =>
    items
      .filter((item) => new Date(item.date).getMonth() === month)
      .reduce((sum, item) => sum + item.amount, 0)

  const currentSpend = monthTotal(expenses, currentMonth)
  const previousSpend = monthTotal(expenses, previousMonth)
  const savings = monthTotal(income, currentMonth) - currentSpend
  const change = previousSpend === 0 ? 0 : (currentSpend - previousSpend) / previousSpend

  return {
    highestCategory,
    currentSpend,
    previousSpend,
    savings,
    change,
  }
}

export const getInsightVisuals = (transactions) => {
  const expenses = transactions
    .filter((item) => item.type === 'expense')
    .sort((a, b) => new Date(a.date) - new Date(b.date))
  const income = transactions
    .filter((item) => item.type === 'income')
    .sort((a, b) => new Date(a.date) - new Date(b.date))
  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0)
  const categoryBreakdown = getCategoryBreakdown(transactions).sort((a, b) => b.value - a.value)
  const highestCategory = categoryBreakdown[0]

  const spendSparkline = expenses.map((item, index) => ({
    label: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    value: item.amount,
    cumulative: expenses.slice(0, index + 1).reduce((sum, entry) => sum + entry.amount, 0),
  }))

  const savingsSparkline = transactions
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .reduce((acc, item, index) => {
      const previous = index === 0 ? 0 : acc[index - 1].value
      const delta = item.type === 'income' ? item.amount : -item.amount
      acc.push({
        label: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        value: previous + delta,
      })
      return acc
    }, [])

  const now = new Date('2026-03-31')
  const currentMonth = now.getMonth()
  const previousMonth = currentMonth - 1

  const monthlyTotal = (items, month) =>
    items
      .filter((item) => new Date(item.date).getMonth() === month)
      .reduce((sum, item) => sum + item.amount, 0)

  const comparison = [
    { label: 'Last month', value: monthlyTotal(expenses, previousMonth) },
    { label: 'This month', value: monthlyTotal(expenses, currentMonth) },
  ]

  const categoryShare = !highestCategory || totalExpense === 0 ? 0 : (highestCategory.value / totalExpense) * 100
  const savingsTotal = income.reduce((sum, item) => sum + item.amount, 0) - totalExpense

  return {
    highestCategory,
    categoryBreakdown,
    spendSparkline,
    savingsSparkline,
    comparison,
    categoryShare,
    savingsTotal,
  }
}

export const sortTransactions = (transactions, sortBy) => {
  const sorted = [...transactions]
  switch (sortBy) {
    case 'amount-asc':
      return sorted.sort((a, b) => a.amount - b.amount)
    case 'amount-desc':
      return sorted.sort((a, b) => b.amount - a.amount)
    case 'date-asc':
      return sorted.sort((a, b) => new Date(a.date) - new Date(b.date))
    default:
      return sorted.sort((a, b) => new Date(b.date) - new Date(a.date))
  }
}

export const downloadCsv = (transactions) => {
  const header = ['Date', 'Description', 'Category', 'Type', 'Amount']
  const rows = transactions.map((item) => [
    item.date,
    `"${item.description}"`,
    item.category,
    item.type,
    item.amount,
  ])
  const csvContent = [header, ...rows].map((row) => row.join(',')).join('\n')
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'transactions.csv'
  link.click()
  URL.revokeObjectURL(url)
}
