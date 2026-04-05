# Finance Dashboard UI

A visually stunning, interactive, and responsive finance dashboard built with React. This application allows users to monitor their financial health, add custom transactions, track spending patterns visually, and receive dynamically generated insights.

## Outstanding Features

- **Premium Modern Design**: Hand-crafted CSS enforcing a sleek dark mode aesthetic with glassmorphism panels, modern typography, and subtle micro-animations.
- **Role-Based Access (Mocked)**: Effortlessly switch between "Viewer" and "Admin" mode. The Admin role unlocks an animated inline form for adding new transactions.
- **Dynamic Chart Visualizations**: Built with `recharts`, displaying a Time-Based Balance Trend (Income vs Expenses over time) and a Categorical breakdown of expenses.
- **Intelligent AI Insights**: The Insights panel isn't just static text. It actively calculates your Savings Rate, tracks the highest category percentages, and flags remarkably large single transactions dynamically as they are added.
- **Graceful Empty States**: The table and charts fallback beautifully to customized empty states with SVG icons when data is cleared or filtered to 0 results.
- **Responsive Architecture**: Extensively tested with custom media queries. Grid layouts seamlessly collapse from sweeping multi-column desktop views to highly accessible stacked mobile views.

## Architecture & State Management

**Lifting State Up (App is the Source of Truth):**
Rather than over-engineering the solution with Redux or heavy context providers for a simple dashboard, state is cleanly managed at the root `App.js` level using React's robust `setState`.

This creates a central source of truth for:
1. `transactions`: The array of financial records (pre-populated by `mockData.js`).
2. `role`: The active user role ("viewer" or "admin").

These are passed down via prop drilling. For instance, `setTransactions` is passed directly explicitly down to `Dashboard -> TransactionTable`, where the "Add Transaction" form utilizes it to unshift new arrays into the state. Because React immediately triggers a re-render of `App.js` upon this state change, all descendant components (`DashboardCharts`, `Insights`, `SummaryCard`) instantly re-calculate their statistics simultaneously. This enforces single-directional data flow, eliminates stale data bugs, and keeps the component tree highly performant and lean.

## Technologies Used

- **React** Structure & Components
- **Vanilla CSS** No bulky frameworks. Pure, performant modern CSS.
- **Recharts** Data Visualization

## Getting Started

First, ensure you have Node.js installed.

1. **Clone the repository** (if applicable):
   ```bash
   git clone [repository-url]
   cd finance-dashboard
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the Development Server**:
   ```bash
   npm start
   ```

The dashboard will automatically open in your default browser at `http://localhost:3000`.
