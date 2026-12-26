# CashFlow — Personal Finance & Cash-Flow Analytics Dashboard

A zero-dependency, local-first personal finance and cash-flow analytics web app built for a Finance portfolio. It goes beyond basic expense logging by modeling **50/30/20 allocation benchmarks**, **emergency fund runway**, **compound investment forecasting**, **income-shock stress testing**, an **interactive Sankey cash-flow map**, a **rule-based analyst insights engine**, a **safe-to-spend daily gauge with a net worth snapshot**, and an **executive monthly statement** export.

## Key Financial Features

- **Cash Flow KPIs:** Live Net Cash Flow, Savings Rate (%), Monthly Budget Utilization (%), and multi-currency toggle (**USD $ / KRW ₩**).
- **50 / 30 / 20 Benchmark:** Classifies outflows into **Needs (50%)**, **Wants (30%)**, and **Savings & ETFs (20%)** against monthly income.
- **Interactive Sankey Cash-Flow Diagram:** A zero-dependency inline SVG map tracing `Total Income → Needs / Wants / Savings & ETF → individual categories` (plus an *Unspent Surplus* or *Shortfall* node so every dollar is accounted for). Hover on desktop or tap on touch to highlight a node or ribbon and read its exact amount and share of income in the active currency.
- **Smart Insights & Anomaly Engine:** A live rule-based analyst panel recomputed from the ledger, category caps, and 50/30/20 targets. Surfaces up to four concrete callouts — categories over or near their cap with the monthly saving from trimming back to cap, the largest expense driver, an anomaly flag when one charge is far above the usual amount for its category, savings rate versus the 20% benchmark, and the fixed-vs-variable flexibility lever with a 25% Wants cut scenario.
- **Safe-to-Spend Today:** A daily allowance gauge — remaining monthly budget ÷ remaining days in the current month, where the monthly budget is the tighter of the category-cap total and 80% of income (keeping the 20% savings target intact). Shows remaining budget, days left, the 20% savings target, spent %, and a pace tick marking where a steady spender would be today.
- **Net Worth Snapshot (Assets vs. Liabilities):** Per-key `localStorage` inputs for **Cash Reserve** (synced with the Forecast card's `bt_cash_reserve`), **ETF & Investments** (`bt_nw_etf`), **Other Assets** (`bt_nw_other_asset`), **Credit Cards** (`bt_nw_card_debt`), and **Student / Personal Loans** (`bt_nw_loans`). Displays **Total Net Worth**, **Debt-to-Asset Ratio**, and an Assets vs. Debt visual bar. Saved values are never overwritten on page load.
- **Executive Monthly PDF Statement:** One-tap **Print / Save PDF** (`window.print()` with a dedicated `@media print` stylesheet) and **Download Statement (.html)** (self-contained, wealth-management style report generated from a `blob:` URL via `<a download="cashflow-executive-statement.html">`). The report contains Net Cash Flow, Savings Rate, Net Worth, Safe-to-Spend, the 50/30/20 breakdown, Category Caps vs. Actuals, the Income-Shock Stress Test summary, and Top Insights.
- **Emergency Runway & Burn Rate:** Computes daily burn rate (`Monthly Expenses / 30`) and liquid cash runway (`Cash Reserve / Monthly Expenses`) with `Fragile (<3 mo)`, `Solid (3–6 mo)`, and `Strong (6+ mo)` risk tiers.
- **Compound Investment What-If Simulator:** Models future portfolio value using monthly compounding:
  $$FV = PMT \times \frac{(1 + r)^{n} - 1}{r}$$
  comparing total principal vs. compounded growth over 1–20 years.
- **Income-Shock Stress Test:** Simulates `-15%`, `-20%`, and `-30%` income shocks to evaluate **Stressed Net Flow**, **Savings Rate**, **Expense-to-Income Ratio**, and **Fixed vs. Variable Cost Split**.
- **Interactive Ledger & CSV Export:** Add/delete transactions, adjust category monthly caps, search/filter, and export ledger data to `.csv`.

## Deploy to Vercel in 60 Seconds

1. Create a new GitHub repository and push the contents of this folder (`index.html`, `vercel.json`, `robots.txt`, `sitemap.xml`, `README.md`).
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Keep Framework Preset as **Other** and click **Deploy** — no build step required.
4. Once the live URL is known, update the `<loc>` in `sitemap.xml` (currently the placeholder `https://cashflow-budget-tracker.vercel.app/`) to match it, then submit the sitemap in Google Search Console if you want it indexed.

## Tech Stack

- Vanilla HTML5, CSS3 (responsive grid + light/dark mode), and ES6 JavaScript
- Custom inline SVG data visualizations (Sankey cash-flow diagram, safe-to-spend gauge, 6-month grouped bar chart, compound growth area curve) — zero external libraries, fonts, or network calls
- `localStorage` persistence (one key per saved item) + Blob CSV and self-contained HTML statement export (`@media print` for PDF)
