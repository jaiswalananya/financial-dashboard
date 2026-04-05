export const seedTransactions = [
  { id: 'txn-1', date: '2026-03-01', description: 'Salary payout', amount: 7200, category: 'Salary', type: 'income' },
  { id: 'txn-2', date: '2026-03-03', description: 'Apple subscription', amount: 18.99, category: 'Subscriptions', type: 'expense' },
  { id: 'txn-3', date: '2026-03-04', description: 'Equity dividend', amount: 320, category: 'Investments', type: 'income' },
  { id: 'txn-4', date: '2026-03-05', description: 'Grocery market', amount: 164.72, category: 'Groceries', type: 'expense' },
  { id: 'txn-5', date: '2026-03-06', description: 'Freelance invoice', amount: 1450, category: 'Freelance', type: 'income' },
  { id: 'txn-6', date: '2026-03-09', description: 'Airline booking', amount: 620, category: 'Travel', type: 'expense' },
  { id: 'txn-7', date: '2026-03-12', description: 'Restaurant dinner', amount: 92.4, category: 'Dining', type: 'expense' },
  { id: 'txn-8', date: '2026-03-13', description: 'Cloud reimbursement', amount: 210, category: 'Reimbursements', type: 'income' },
  { id: 'txn-9', date: '2026-03-15', description: 'Gym membership', amount: 65, category: 'Health', type: 'expense' },
  { id: 'txn-10', date: '2026-03-18', description: 'Home office setup', amount: 310, category: 'Office', type: 'expense' },
  { id: 'txn-11', date: '2026-03-21', description: 'Course sale', amount: 860, category: 'Digital Sales', type: 'income' },
  { id: 'txn-12', date: '2026-03-24', description: 'Ride sharing', amount: 46.8, category: 'Transport', type: 'expense' },
]

export const balanceSeries = [
  { month: 'Oct', balance: 15800 },
  { month: 'Nov', balance: 17150 },
  { month: 'Dec', balance: 16880 },
  { month: 'Jan', balance: 18220 },
  { month: 'Feb', balance: 19860 },
  { month: 'Mar', balance: 21420 },
]

export const navItems = [
  { id: 'overview', label: 'Overview' },
  { id: 'transactions', label: 'Transactions' },
  { id: 'insights', label: 'Insights' },
]
