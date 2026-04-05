# Premium Finance Dashboard

A frontend-only personal finance dashboard built with React, Vite, Tailwind CSS, Zustand, Recharts, and Framer Motion. It presents seeded transaction data in a polished admin-style interface with an overview screen, transaction management tools, and an insights page.

The project solves the UI side of a finance dashboard: it gives a developer a ready-made interface for viewing balances, exploring spending breakdowns, switching between admin and viewer modes, and managing transactions in the browser. In its current state, it is a local demo application rather than a connected production system.

## 1. Project Title & Description

`Premium Finance Dashboard` is a single-page finance dashboard that runs entirely in the browser.

What it currently does:

- Loads a predefined set of transaction records from [`src/data/seed.js`]
- Stores user changes in a persisted Zustand store in [`src/store/useFinanceStore.js`]
- Displays summary metrics, charts, transaction tables, and insight cards
- Allows admin-mode users to add, edit, delete, filter, sort, paginate, and export transactions
- Supports dark/light theme switching and a collapsible responsive sidebar

What it does not currently do:

- Connect to any backend, API, database, or Firebase project
- Authenticate real users
- Sync data across devices
- Fetch live financial data

## 2. Overview of Approach

### Architecture

The repository contains only a frontend application.

- Frontend: React 19 + Vite in [`src/App.jsx`]
- State management: Zustand with `persist` middleware in [`src/store/useFinanceStore.js`]
- Styling: Tailwind CSS plus custom CSS in [`src/index.css`]
- Data visualization: Recharts components for area, pie, and bar charts
- Motion/UX polish: Framer Motion across cards, page transitions, tables, and modals
- Data source: local seed arrays in [`src/data/seed.js`]

### End-to-End Flow

1. The app boots from [`src/main.jsx`] and applies the saved theme from `localStorage`.
2. The Zustand store initializes with seeded transactions and persisted UI preferences.
3. [`src/App.jsx`] computes derived finance metrics using helper functions from [`src/utils/finance.js`].
4. The app renders three main sections:
   - Overview
   - Transactions
   - Insights
5. User actions such as filtering, sorting, adding, editing, deleting, changing role, collapsing the sidebar, or toggling theme update the local Zustand store.
6. Persisted store state is saved to `localStorage`, so changes remain after refresh.

### Key Design Decisions

- The app is intentionally local-first: all data changes happen in client state without server calls.
- The `role` switch is UI-driven and is used to gate edit capabilities between `admin` and `viewer`.
- Charts and summary cards use derived values from transactions rather than duplicated state.
- A short boot/loading phase is simulated with skeleton components before content is shown.
- Theme is persisted both through store state and a direct `localStorage` check in `index.html` to reduce flash on load.

## 3. Features

### Dashboard Overview

- Executive summary card showing available capital, monthly savings, highest expense category, monthly delta, and current role
- Three summary cards for total balance, total income, and total expenses
- Balance area chart using static six-month seed data from `balanceSeries`
- Spending donut chart built from the current expense transactions by category
- Quick finance signal cards and an admin-only button to create a transaction

### Transaction Management

- Table view on desktop and stacked card view on mobile
- Filter by transaction type
- Filter by category based on categories present in the current dataset
- Sort by newest date, oldest date, highest amount, and lowest amount
- Pagination with six items per page
- CSV export of the current transaction list
- Empty state when filters produce no results

### Admin vs Viewer Mode

- `admin` can add, edit, and delete transactions
- `viewer` sees a read-only experience and cannot access mutation actions
- Role is selected from the sidebar and persisted in browser storage

### Add / Edit Transaction Modal

- Shared modal for both create and edit flows
- Validation for required date, description, category, and positive amount
- Supports toggling transaction type between `income` and `expense`

### Insights Screen

- Hero insight summary
- Category dominance card
- Spend momentum sparkline/area chart
- Savings runway bar chart
- Trend brief with cumulative spending chart and top categories list

### Theme and Layout

- Dark/light theme toggle
- Collapsible desktop sidebar
- Mobile sidebar drawer
- Persisted theme and layout preferences

### Loading and Presentation

- Skeleton placeholders during initial boot
- Motion transitions for sections, cards, modal, rows, and buttons
- Reusable UI primitives for cards, buttons, dropdowns, and skeletons

## 4. Tech Stack

### Frontend

- React 19
- Vite 7

### Styling

- Tailwind CSS
- Custom CSS in `src/index.css`

### State Management

- Zustand
- Zustand `persist` middleware with `localStorage`

### Charts and UI

- Recharts
- Framer Motion
- Lucide React
- `clsx`

### Backend / Database / External Services

- No backend in this repository
- No database in this repository
- No Firebase configuration in this repository
- No environment-variable-driven API integrations in the current codebase

## 5. Project Structure

```text
.
+-- index.html
+-- package.json
+-- postcss.config.js
+-- tailwind.config.js
+-- vite.config.js
`-- src
    +-- App.jsx
    +-- main.jsx
    +-- index.css
    +-- components
    |   +-- AddTransactionModal.jsx
    |   +-- BalanceChart.jsx
    |   +-- EmptyState.jsx
    |   +-- ExecutiveOverview.jsx
    |   +-- InsightCard.jsx
    |   +-- InsightsSection.jsx
    |   +-- Sidebar.jsx
    |   +-- SpendingDonut.jsx
    |   +-- SummaryCard.jsx
    |   +-- TopBar.jsx
    |   +-- TransactionTable.jsx
    |   `-- ui
    |       +-- Button.jsx    |       +-- Card.jsx
    |       +-- Dropdown.jsx
    |       `-- Skeleton.jsx
    +-- data
    |   `-- seed.js
    +-- store
    |   `-- useFinanceStore.js
    `-- utils
        `-- finance.js
```


## 6. Setup Instructions

### Prerequisites

- Node.js 18+ recommended
- npm

### Installation

```bash
npm install
```

### Environment Variables

No environment variables are required for the current implementation.

There is no Firebase setup, API key setup, or backend configuration in this repository as it exists today.

### Running the Backend

There is no backend service in the current codebase.

- No `server.js`
- No `routes/`, `middleware/`, `firebase/`, or `core-logic/` folders
- No `npm start` script in [`package.json`]

### Running the Frontend

```bash
npm run dev
```

Then open the local Vite development URL shown in the terminal.

### Production Build

```bash
npm run build
npm run preview
```

## 7. Usage / How to Use

Current user flow in the implemented app:

1. Start the app with `npm run dev`.
2. Open the dashboard and wait for the short boot animation/skeleton phase.
3. Use the sidebar to switch between `Overview`, `Transactions`, and `Insights`.
4. Change the role in the sidebar:
   - `Admin`: full local CRUD access
   - `Viewer`: read-only mode
5. In `Overview`, review summary metrics and charts.
6. In `Transactions`, filter, sort, paginate, export CSV, and optionally add/edit/delete items if in admin mode.
7. In `Insights`, review derived spending and savings visualizations.
8. Toggle theme or collapse the sidebar; those preferences persist after refresh.






