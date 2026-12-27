# CashFlow — Personal Finance & Cash-Flow Analytics Dashboard

A zero-dependency, local-first personal finance and cash-flow analytics web app built for a Finance portfolio. It goes beyond basic expense logging by modeling **50/30/20 allocation benchmarks**, **emergency fund runway**, **compound investment forecasting**, **income-shock stress testing**, an **interactive Sankey cash-flow map**, a **rule-based analyst insights engine**, a **safe-to-spend daily gauge with a net worth snapshot**, and an **executive monthly statement** export — wrapped in an interactive layer: a **⌘K command palette**, **click-to-filter Sankey and 6-month chart**, **live What-If budget-cap sliders**, **1-click recruiter personas**, and **drag-and-drop JSON / CSV import**.

It also ships as an installable **Progressive Web App** with a **mobile floating Liquid Glass tab bar** and **Apple micro-interactions** — animated rolling numbers, a pointer-tracking 3D hero card with specular sheen, and staggered Bento entrances.

The interface is an Apple-grade design system built from the company's best UI/UX and product innovations of 2019–2026 — Liquid Glass, Dynamic Island, Focus modes, Activity Rings and Apple Intelligence — with zero external libraries, fonts, trackers, or network calls.

## Screenshots

**Live demo:** https://hasanboii.github.io/cashflowbudget-tracker/

| Overview — Dark | Interactive Sankey |
| --- | --- |
| ![CashFlow overview in dark mode](assets/cashflow-overview-dark.png) | ![Interactive Sankey cash-flow map](assets/cashflow-interactive-sankey.png) |

| Quick-Add presets & Recurring bills | Formulas & Methodology (`?` guide) |
| --- | --- |
| ![New Entry sheet with 1-tap Quick-Add presets](assets/cashflow-quick-add.png) | ![Formulas and Methodology in the Shortcuts & Tour guide](assets/cashflow-formulas.png) |

| Mobile — 4 tabs + Add | Big-KRW mobile auto-fit |
| --- | --- |
| ![CashFlow mobile floating tab bar](assets/cashflow-mobile-tabbar.png) | ![Big-KRW compact amounts at 390px](assets/cashflow-big-krw-mobile.png) |

## Apple Design System (2019–2026)

| Apple innovation | How CashFlow uses it |
| --- | --- |
| **iOS 26 Liquid Glass + concentric geometry** | The floating bottom **Focus pill bar** (`.glass-nav`) is translucent glass — `backdrop-filter: blur(24px) saturate(180%)` — with a specular top-edge highlight (`inset 0 1px 0 rgba(255,255,255,.85)`), a hairline glass border and a soft drop shadow over an ambient mesh gradient that gives the blur something to refract. It **shrinks to icon-only on scroll down** and **expands back to labelled pills on scroll up**. Geometry is concentric: **28px** outer cards → **20px** inner modules → **999px** pills. |
| **iOS 27 Clear ↔ Tinted Glass + iOS 13–18 semantic themes** | A **Clear ↔ Tinted glass slider** (range input driving the `--glass-t` custom property, which recomputes the glass alpha, border and highlight of every glass surface) sits beside a **Light / Dark / Auto** segmented theme switcher. Light mode uses `#F5F5F7` ground + `#FFFFFF` cards; Dark mode uses iOS true black `#000000` ground + `#1C1C1E` cards with iOS system accents. `Auto` follows `prefers-color-scheme`. Choices persist in `localStorage` (`bt_theme`, `bt_glass`). |
| **iOS 16–18 Dynamic Island / Live Activity** | A fixed top **Live Activity pill** shows **Safe-to-Spend Today** and a live budget-pacing dot (on track / ahead of pace / over budget). Tapping it springs open (cubic-bezier overshoot on width, radius and panel height) into a panel with a spent-vs-elapsed-month pacing bar (with a "today" tick) and quick actions: **Add Transaction**, **USD · KRW · UZS** currency switcher, **CSV export**, **Export Executive PDF**, plus the theme and glass controls. |
| **iOS 15 Focus modes** | A segmented **Focus pill bar** — **Overview · Analytics · Forecast · Ledger · Lab** — filters the dashboard to one domain at a time (`data-focus` tags on each section). **Overview** is a clean, high-signal summary: Hero Cash Flow, Safe-to-Spend & Net Worth, Activity Rings + Smart Insights, Recent Activity (with a Loans & Qarz mini strip) and an explore strip linking to the deep tabs. Deep tools live where they belong — **Analytics** (rings, 6-month chart, budget caps + What-If, Sankey, insights), **Forecast** (emergency runway, compound what-if, income-shock stress test + terrain), **Ledger** (executive statement, Loans & Qarz, full transaction ledger) and **Lab** (Design Lab hairline figures, collapsed by default until opened). Focus switches use a crisp card-in transition and the active Focus is kept for the session (`sessionStorage`). |
| **Apple Card adaptive gradient + Apple Health rings (Bento grid)** | The hero card's gradient **adapts to the user's Needs / Wants / Savings mix**: three radial aura layers (blue / orange / green) change opacity with the live allocation ratio, so the card's color shifts as spending changes. A **Budget Utilization ring** sits inside the hero, and a **50 / 30 / 20 Activity Rings** card (three concentric rings with target notches at 50% / 30% / 20%) anchors a modular **Bento grid** alongside the 6-month cash-flow chart and editable category caps. All figures use SF-style **tabular numerals** (`font-variant-numeric: tabular-nums`). |
| **iOS 18 Apple Intelligence** | The **Smart Insights** card wears a slowly rotating **iridescent accent border** (animated `conic-gradient` border-box behind a padding-box card via `@property --ai-angle`) with an "On-device intelligence" badge. Its natural-language engine translates raw ratios into plain-English nudges: cap overruns, pacing, anomalies, savings rate vs. the 20% target, runway, and stressed cash flow. |
| **Apple privacy-first promise** | An **On-Device** glass badge in the header opens a glass popover: *"On-Device Only — Your financial data stays in your browser. Zero servers, zero tracking."* No network requests are made at any point. |
| **Accessibility & motion** | 44px minimum tap targets, focus rings on inputs, `env(safe-area-inset-*)` padding for notched iPhones, reduced-motion support (`prefers-reduced-motion`), semantic ARIA labels, and contrast-checked light/dark text tokens. |

## Key Financial Features

- **Cash Flow KPIs:** Live Net Cash Flow, Savings Rate (%), Monthly Budget Utilization (%), a Needs/Wants/Savings mix pill, and 3-currency switcher (**USD $ · KRW ₩ · UZS so'm** — ₩1,430 and 13,050 so'm per USD).
- **Hasanboi vs. Husanjon Income Split:** Any income entry can be tagged with `owner: "husanjon"` (New Entry **Owner: Mine / Husanjon** toggle, inline edit Owner select, `#sync=`, Backup JSON or the CSV `Owner` column). When Husanjon income is above 0, a two-tone **Income Split** micro-bar appears under the Hero KPIs (Hasanboi green vs. Husanjon indigo, amount + share), every Husanjon row in the Ledger carries a distinct indigo **`Husanjon`** pill badge, the Ledger gains an **Owner: All · Mine · Husanjon** chip row, and the Sankey splits its income source into **Hasanboi** and **Husanjon** nodes that flow into **Total Income**. With no Husanjon income, single-user mode stays clean (bar and chips hidden).
- **50 / 30 / 20 Benchmark:** Classifies outflows into **Needs (50%)**, **Wants (30%)**, and **Savings & ETFs (20%)** against monthly income — shown both as Apple Health–style activity rings and as allocation bars.
- **Interactive Sankey Cash-Flow Diagram:** A zero-dependency inline SVG map tracing `Total Income → Needs / Wants / Savings & ETF → individual categories` (plus an *Unspent Surplus* or *Shortfall* node so every dollar is accounted for). When Husanjon income exists, the left column becomes two source nodes — **Hasanboi** and **Husanjon** — flowing into **Total Income**; tap either source to filter the Ledger to that owner. Hover on desktop or tap on touch to highlight a node or ribbon and read its exact amount and share of income in the active currency.
- **Smart Insights & Anomaly Engine:** A live rule-based analyst panel recomputed from the ledger, category caps, and 50/30/20 targets. Surfaces up to four concrete callouts — categories over or near their cap with the monthly saving from trimming back to cap, the largest expense driver, an anomaly flag when one charge is far above the usual amount for its category, savings rate versus the 20% benchmark, and the fixed-vs-variable flexibility lever with a 25% Wants cut scenario.
- **Safe-to-Spend Today:** A daily allowance gauge — remaining monthly budget ÷ remaining days in the current month, where the monthly budget is the tighter of the category-cap total and 80% of income (keeping the 20% savings target intact). Shows remaining budget, days left, the 20% savings target, spent %, a pace tick marking where a steady spender would be today — and mirrors the headline figure in the Dynamic Island pill.
- **Net Worth Snapshot (Assets vs. Liabilities):** Per-key `localStorage` inputs for **Cash Reserve** (synced with the Forecast card's `bt_cash_reserve`), **ETF & Investments** (`bt_nw_etf`), **Other Assets** (`bt_nw_other_asset`), **Credit Cards** (`bt_nw_card_debt`), and **Student / Personal Loans** (`bt_nw_loans`). Displays **Total Net Worth**, **Debt-to-Asset Ratio**, and an Assets vs. Debt visual bar. Saved values are never overwritten on page load.
- **Executive Monthly PDF Statement:** One-tap **Print / Save PDF** (`window.print()` with a dedicated `@media print` stylesheet, also reachable from the Dynamic Island's **PDF** quick action) and **Download Statement (.html)** (self-contained, wealth-management style report generated from a `blob:` URL via `<a download="cashflow-executive-statement.html">`). The report contains Net Cash Flow, Savings Rate, Net Worth, Safe-to-Spend, the 50/30/20 breakdown, Category Caps vs. Actuals, the Income-Shock Stress Test summary, and Top Insights.
- **Emergency Runway & Burn Rate:** Computes daily burn rate (`Monthly Expenses / 30`) and liquid cash runway (`Cash Reserve / Monthly Expenses`) with `Fragile (<3 mo)`, `Solid (3–6 mo)`, and `Strong (6+ mo)` risk tiers.
- **Compound Investment What-If Simulator:** Models future portfolio value using monthly compounding:
  $$FV = PMT \times \frac{(1 + r)^{n} - 1}{r}$$
  comparing total principal vs. compounded growth over 1–20 years.
- **Income-Shock Stress Test:** Simulates `-15%`, `-20%`, and `-30%` income shocks to evaluate **Stressed Net Flow**, **Savings Rate**, **Expense-to-Income Ratio**, and **Fixed vs. Variable Cost Split**.
- **Interactive Ledger & CSV Export:** Add (with an **Owner: Mine / Husanjon** toggle on Income entries), **edit inline** (click any row → edit Name, Category, Type, Owner (Income), and Amount with `Save` / `Cancel`, `↵` / `esc`), **duplicate**, **move to Loans & Qarz** or **delete** (with a **5-second Undo** toast) from each row's **`···` quick-action menu**; filter by type chips and **Owner: All · Mine · Husanjon** chips, adjust category monthly caps, search, export ledger data to `.csv` (with an `Owner` column), and import transactions from a 1-tap `#sync=` link (on-device URL-fragment payload).
- **Loans & Qarz (Receivables & Payables):** A Wallet-style module that keeps money you lend and borrow out of the ledger so it never distorts the 50/30/20 split or Savings Rate. It shows **Total Lent (Owed to you)**, **Total Borrowed (You owe)** and **Net Receivables** for open loans, plus the count of open and settled loans. Add an entry with person/counterparty, type (`Lent` / `Borrowed`), amount (entered in the active currency and stored in the USD base), date, optional due date and note; open loans carry a due/overdue tag and a 1-tap **Mark Repaid / Reopen** toggle plus delete. Loans are listed under the Ledger Focus mode, appear in the Executive Statement, are appended to the CSV export and are included in a **Backup JSON** export (also a valid `#sync=` payload). Saved under `bt_loan_*` keys, with `bt_delloan_*` markers hiding the demo loans once real data replaces them.

## Apple Micro-Interactions & Mobile PWA

- **Rolling numbers** — hero Net Cash Flow, Income, Expenses, Savings Rate, Emergency Runway and the Stress Test readouts tween smoothly (ease-out cubic, 560 ms) when switching personas, toggling USD/KRW, syncing, or changing stress shocks. Range-slider drags stay instant and `prefers-reduced-motion: reduce` disables the tween.
- **3D Apple Card tilt + specular sheen** — the Hero card tilts up to ±3.5° toward the pointer with a radial glass highlight in Light and Dark mode, easing back on `pointerleave`; disabled on touch-only pointers and reduced motion.
- **Staggered Bento entrance** — switching Focus modes fades and springs each visible section in sequence (42 ms stagger).
- **Mobile floating Liquid Glass tab bar** (`≤760px`) — fixed bottom pill with the **4 core tabs + ＋ Add**: **Overview · Analytics · Forecast · Ledger · ＋ Add** (Lab stays on the desktop Focus nav, in `⌘K` and on the Overview Explore strip), synced with the Focus state and `⌘K` switcher; body and footer padding clear the bar and `env(safe-area-inset-bottom)`.
- **Installable PWA + offline shell** — `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` and a network-first `sw.js` (HTML network-first, cached shell fallback offline) registered only on HTTPS/localhost. When Chrome fires `beforeinstallprompt`, an **Install App** action appears in `⌘K`; iOS Safari supports **Add to Home Screen** with standalone chrome.

## Flagship UI Polish Pass

- **Decluttered Overview** — Overview is roughly half the scroll height of the full dashboard. It shows only the Hero Cash Flow card, the Safe-to-Spend & Net Worth bento, the Activity Rings + Smart Insights bento, a **Recent Activity** preview (5 latest entries with the same row menu, plus a **Loans & Qarz** mini strip) and an **Explore** strip (*See full Analytics →*, *Open Forecast →*, *Explore Design Lab →*; *See full Ledger →* sits on the Recent Activity header). The Design Lab lives in its own **Lab** Focus tab and stays collapsed until opened (or jumped to from `⌘K`), so it no longer adds ~900px of scroll to Overview.
- **Typography & hairline borders** — Refined tracking on the large Hero balance (`-0.045em`, `tabular-nums lining-nums`), an uppercase eyebrow label, crisp tabular figures across every KPI tile, and a subtle `1px` hairline border on cards and inner modules (`rgba(15, 23, 42, 0.08)` in Light mode, `rgba(255, 255, 255, 0.09)` in Dark mode).
- **Mini sparklines in Hero KPIs** — **Income**, **Expenses** and **Invested** sub-cards each carry a minimal smooth-bezier SVG sparkline with a soft gradient fill (6-month trend plus the live current month), updating on every edit, persona, currency switch or sync.
- **Inline Row Edit** — Click a transaction row (or choose **Edit** in its menu) to edit **Name, Category, Type and Amount** in place; `Save` / `Enter` commits (recalculating hero, rings, Sankey, insights) and `Cancel` / `Esc` reverts.
- **5-second Undo toast** — Deleting a transaction or loan, or moving an expense to Loans & Qarz, shows an **Undo** button inside the Dynamic Island toast with a 5-second countdown bar (`Deleted “Coffee” · Undo`). Tapping Undo restores the exact item immediately.
- **`?` Shortcuts & Tour guide** — A subtle **?** button in the header (or `Shift + ?`, or `⌘K → Shortcuts & Tour`) opens a Liquid Glass modal with a live **Money-Flow & Formula Map** at the top: clickable nodes for **Income (Hasanboi + Husanjon) → 50/30/20 · Expenses → Monthly Net → Runway · Net Worth** with live figures; tapping a node highlights the formula cards below (Savings Rate, 50/30/20, Emergency Runway, Income-Shock Stress Test, Net Worth & Debt-to-Asset) and tapping a formula card highlights its nodes. Below sit the four key interactive features (`⌘K` Command Palette, Click-to-Filter Sankey & Chart, Live What-If Sliders, Drag-Drop CSV / JSON — each with a *Try it* jump) and the keyboard shortcuts. Copy in Smart Insights, empty states, tooltips and formulas is written in short, active-voice ASD-STE100 style.
- **`···` quick-action menus** — Every transaction row has a 44px `···` button opening a floating Liquid Glass popover: **Edit**, **Duplicate** (today's date), **Move to Loans / Qarz** (expense → Lent, income → Borrowed, removed from spending) and **Delete** (5s Undo). Click outside or press `Esc` to close.

## First Impression, Daily Friction & Zero-Data Safety (Audit Fixes #1–#4)

### #1 First impression & mobile polish

- **Header Preview / Demo pill** — the Demo Scenarios strip no longer sits above the hero, so the **Hero Cash Flow card owns the first five seconds**. A compact glass **Demo** pill in the header opens a Liquid Glass popover with **Default Demo · 🎓 Student · 💼 Tech Intern · 🚀 Side-Hustle · Restore My Data**; when a non-default persona is active, the pill shows its name beside a green live dot.
- **Maker badge** — the footer carries **Built by Hasanboi · GitHub ↗**, linking to https://github.com/hasanboii.
- **4-tab mobile bar** — at ≤760px the floating bar is **Overview · Analytics · Forecast · Ledger · ＋ Add** with comfortable 56px thumb targets at 375–390px. **Lab** stays on the desktop Focus nav, in `⌘K` and on the Overview Explore strip.
- **Faster hairline figures** — `<link rel="preconnect" href="https://esm.sh">` in the standalone head (stripped from the offline mini-app) and a 420 ms fade-up whenever a `.hl-box` hairline figure mounts.

### #2 Daily phone friction

- **1-Tap Quick-Add presets** — inside **New Entry**: **☕ Coffee** (₩4,500 / $4.50 / 15,000 so'm · Food), **🚇 Transit** (₩1,550 / $2.50 / 3,000 so'm · Transit), **🍱 Lunch** (₩10,000 / $12 / 45,000 so'm · Food) and **🛒 Groceries** (₩28,000 / $35 / 120,000 so'm · Food). Presets adapt to the active USD / KRW / UZS currency, log today's expense in one tap and offer a 5-second **Undo** toast; they are also in `⌘K → Quick Add`. The amount field is currency-aware too (KRW entries convert at ₩1,430/USD, UZS entries at 13,050 so'm/USD).
- **Last-used category** — the New Entry category select remembers the last expense category in `localStorage` (`bt_last_cat`).
- **Recurring monthly bills** — tick **Recurring monthly** on a fixed bill (stored as `recurring: true` and shown with a **↻ monthly** badge in the ledger). The 1-tap **Log Fixed Bills** button in the Transaction Ledger (also `⌘K → Log Fixed Bills`) clones every recurring template into the current month when it is not already logged, skips templates already logged that month, and confirms with a Dynamic Island toast (`Logged 1 fixed bill for December`).

### #3 Big-KRW auto-fit, 0-data safety & Formulas

- **Big-KRW / UZS mobile auto-fit** — on tight screens (≤480px) large Won and so'm figures compact on tiles (e.g. **₩15.5M**, **262.4M so'm**) while the full figure (**₩15,480,000**, **262,442,427 so'm**) stays in the `title` tooltip and is always shown on wider screens; `clamp()` responsive sizing on hero, KPI, stat, net-worth, forecast and loan tiles.
- **Zero-data safety** — with 0 income, 0 expenses or 0 transactions nothing shows `NaN`, `Infinity` or a broken SVG: Savings Rate and 50/30/20 read **0%**, Safe-to-Spend and the Stress Test read **—** with a *No data* tag, Emergency Runway reads **∞ (no burn)**, the Sankey shows a *No income entries yet* note, and sparklines stay valid. Stored records with non-numeric amounts are skipped on load.
- **Formulas & Methodology** — the **?** Shortcuts & Tour modal now carries a **Formulas & Methodology** section (mirrored below) explaining Savings Rate, the 50/30/20 rebalance, Emergency Runway and the Income-Shock Stress Test.

## Methodology & Formulas

Every figure is calculated locally from the ledger in the active currency (USD base; KRW at ₩1,430/USD, UZS at 13,050 so'm/USD):

| Metric | Formula | Notes |
| --- | --- | --- |
| **Net Cash Flow** | `Income − Expenses` | ETF / savings investments count as saving, not spending. |
| **Savings Rate %** | `(Income − Expenses) ÷ Income × 100` | Rounded to 0.1%. Shown as `0%` when income is 0. |
| **Budget Utilization** | `Expenses ÷ Σ category caps × 100` | Default caps: Housing $450, Food $280, Transit $90, Study $100, Lifestyle $220, ETF / Savings $400 (all editable). |
| **50 / 30 / 20 allocation** | Needs 50% · Wants 30% · Savings 20% of income | Housing, Food, Transit, Study → Needs; Lifestyle → Wants; ETF / Savings → Savings. With a custom savings target S, Needs = `(100 − S) × 0.625` and Wants = `(100 − S) × 0.375` (S = 20 → 50 / 30 / 20). |
| **Safe-to-Spend Today** | `max(0, ceiling − Expenses) ÷ days left in month` | `ceiling = min(Σ caps, Income × (1 − S))` when income > 0, else `Σ caps`. |
| **Emergency Runway** | `Cash Reserve ÷ Monthly Expenses` (months) · Daily burn = `Expenses ÷ 30` | Tiers: Fragile < 3 mo, Solid 3–6 mo, Strong 6+ mo. No expenses → **∞ (no burn)**. |
| **Income-Shock Stress Test** | `Stressed Net = Income × (1 − shock) − Expenses`; `Stressed Savings Rate = Stressed Net ÷ Stressed Income`; `Expense / Income = Expenses ÷ Stressed Income`; `Fixed % = Needs ÷ (Needs + Wants)` | Shocks −15% / −20% / −30%. Zero denominators show 0% or —, never NaN. |
| **Compound What-If** | `FV = PMT × ((1 + r)ⁿ − 1) ÷ r`, `r = annualRate ÷ 12`, `n = years × 12` | Principal = `PMT × n`. |
| **Net Worth** | `Assets − Liabilities`; Debt-to-Asset = `Debt ÷ Assets × 100` | Assets: cash reserve, ETFs, other. Liabilities: cards, personal loans. |

## Interactive Upgrades

### ⌘K Command Palette (Spotlight / Raycast style)

A Liquid Glass **⌘K** pill sits in the top bar. Click it or press **`⌘K` / `Ctrl+K`** anywhere to open the palette; type to filter, move with **`↑` / `↓`**, run with **`↵`**, close with **`Esc`** or a backdrop click. Every action is searchable by label and keywords, grouped into:

- **Switch Focus** — Overview, Analytics, Forecast, Ledger, Lab
- **Jump To Section** — straight to any card: Hero Summary, Safe-to-Spend & Net Worth, Activity Rings, Recent Activity, 6-Month Chart, Budget Caps, Sankey Map, Smart Insights, Forecast & Runway, Stress Test, Executive Statement, Loans & Qarz, Transaction Ledger, Design Lab
- **Help** — Shortcuts & Tour (the `?` guide)
- **Appearance** — Theme Light / Dark / Auto, Currency USD $ / KRW ₩ / UZS so'm
- **Actions** — New Transaction sheet, Add Loan / Qarz sheet, Privacy / Architecture popover, What-If Budget Caps, Import File (JSON / CSV), Jump to / Toggle Design Lab
- **Stress Test** — Base Case 0%, −15%, −20%, −30% income shocks
- **Recruiter Personas** — Default Demo (Reset Demo), 🎓 Student Part-Time, 💼 Tech Intern, 🚀 Side-Hustle, Restore My Data
- **Export** — CSV, Backup JSON, Executive Statement (PDF)

### Click-to-Filter Sankey & 6-Month Cash-Flow Chart

- **Sankey** — every node and ribbon (Total Income, Needs, Wants, Savings & ETF, and each category such as Housing, Food, Transit, Study, Lifestyle, ETF / Savings) is clickable with hover highlight and `cursor: pointer`. Clicking filters the **Transaction Ledger** to that bucket or category, pins the node/ribbon highlight, switches to Overview if the Ledger was hidden by a Focus mode and scrolls smoothly to the Ledger, and shows a clear **`Filtered by Sankey: Wants ×`** pill. Click the node/ribbon again, the pill's `×`, or empty diagram space to clear. Shortfall/Surplus nodes explain that they have no ledger entries of their own.
- **6-Month Chart** — every month bar is a keyboard-focusable button group. Clicking (or `Enter`/`Space`) highlights that month, reveals a **quick breakdown** under the chart (*Income · Expenses · Savings/ETF · Net · savings rate*), filters the Ledger to that month's entries and shows a **`Chart month: Oct 2026 ×`** pill. Historical summary months (Jul–Nov) show a clear note that no ledger entries are stored for them; the current month filters the live ledger. Clicking the bar again or `×` resets it. Type chips, Sankey filter, chart-month filter and search stack together, and **Clear all** / **Clear filters** resets them in one tap.

### Live What-If Budget Cap Sliders

The **Budget Caps** card has a **What-If** toggle that opens an inline tuner: a smooth range slider for every category cap (Housing, Food, Transit, Study, Lifestyle, ETF / Savings) plus a **Savings Rate Target %** slider (5–50%, default 20%). Dragging updates in real time:

- Category utilization bars, over/near-cap badges and the hero **Budget Utilization ring**
- **Activity Rings** and the **50/30/20 allocation** targets — the Savings target moves the rings' notches and the allocation target ticks; Needs/Wants targets rebalance to keep the 50:30 ratio of the remainder (20% savings → 50/30/20)
- **Smart Insights**, the **Safe-to-Spend daily gauge**, Dynamic Island pacing, and the statement preview

Cap changes persist to the existing per-category `bt_cap_<Category>` keys and the savings target to `bt_savings_target`; **Reset Caps** restores the defaults in one tap.

### Recruiter Personas & Drag-and-Drop JSON / CSV Import

- **Preview / Demo pill** (in the header) — 1-click personas: **Default Demo**, **🎓 Student Part-Time** (modest part-time income, tight rent/food caps, one open Qarz loan), **💼 Tech Intern** (higher salary, aggressive ETF savings rate, healthy runway), **🚀 Side-Hustle** (multi-source freelance + salary, variable cash flow). A non-default persona shows its name beside a green live dot on the pill, and switching reloads the ledger, loans, caps, savings target, net worth and currency. **Your own data is never destroyed:** before the first persona switch the live dataset is snapshotted into `localStorage` (`bt_persona_backup`) and a **Restore My Data** (or *Restore Previous* if the snapshot was the untouched demo) action stays in the popover and in ⌘K for one-tap restoration. The active persona is remembered in `bt_persona`.
- **Drag-and-drop import** — drag any `.json` (CashFlow Backup JSON, `#sync=` payload, or a raw transaction array) or `.csv` (**Date, Name, Category, Type, Amount**; the app's own CSV export header is also recognised, and KRW/₩ and UZS/so'm amounts convert at ₩1,430 and 13,050 per USD) anywhere onto the window to reveal the Liquid Glass drop overlay **“Drop JSON or CSV to import into CashFlow”**. Dropping parses and merges with duplicate detection (id or `date|name|type|amount`), routes `Loan`/`Qarz` CSV rows to the Loans tracker, applies backup extras (`caps`, `netWorth`, `savingsTarget`, `displayCurrency`), re-renders, and reports the result in a Dynamic Island toast. Mobile and click users get an **Import** button beside the Ledger search field (hidden `<input type="file">`) and the same import is in ⌘K.

## Interactive Hairline Figures

Four pointer-reactive SVG wireframe figures from [`@lucasmarkes/hairline`](https://hairline.lucasmarkes.com) (loaded lazily as an ESM module from `https://esm.sh/@lucasmarkes/hairline`) are woven into the dashboard. If the CDN is unreachable (offline, restricted webview), the import fails silently, the figure boxes hide, and everything else keeps working.

| Figure | Where | Behaviour |
| --- | --- | --- |
| **Riffle** | Transaction Ledger & Loans & Qarz empty states | 190px card tray (intensity 0.6, looping) above "No matching transactions" / "No loans here yet", with **Clear filters** / **Add entry** / **Add Loan** actions; destroyed and rebuilt on every re-render so no duplicate SVGs leak. |
| **Terrain** | Financial Ratios & Stress Test card | 190px pillar dune (looping). Its intensity follows the shock chip — Base Case `0.25`, −15% `0.50`, −20% `0.70`, −30% `0.95` — and the live `onRead` caption shows the active shock, intensity and probed pillar. |
| **Exploded** | On-Device privacy popover | 210px four-layer exploded window (intensity 0.65) whose `onRead` caption maps the figure's four layers to **LocalStorage Vault · #sync= Engine · Stress & Runway Math · Liquid Glass UI**. |
| **Phosphor** | Smart Insights header | 122px looping dot-matrix (intensity 0.6) that glows and leaves phosphor trails on pointer hover. |

All four follow CashFlow's Light / Dark / Auto theme (`data-theme` on `<html>`, falling back to `prefers-color-scheme`), updating live when the theme toggle changes.

### Design Lab showcase card

In its own **Lab** Focus tab, a collapsible **Design Lab · Interactive Hairline Figures** bento card gathers all four figures in a **2×2 grid** (1 column on mobile) so recruiters and visitors can play with them in one place. The Lab tab opens the card expanded; the body starts collapsed until then (and can be reached from `⌘K → Jump to Design Lab` or `Shift + ?` tour). Each 190px tile shows the figure, its title, a short hint and a live `onRead` caption line (card lane, raised pillar, exploded layer, phosphor loop / paint state).

- **Intensity slider** — `0.00` to `1.00`, step `0.05`, default `0.60`, with a live numeric pill; moving it calls `.update({ intensity })` on all four Design Lab figures at once.
- **Auto-Play toggle** — flips `play: true / false` on all four (pauses the tour loops, resumes them on tap).
- **Show / Hide toggle** — collapses the card to its header; hiding destroys the four figures so no loops keep running, showing re-mounts them with the current intensity, Auto-Play and theme.
- Respects `hairlineTheme()` (Light / Dark / Auto) and updates all four figures whenever the page theme changes. If `esm.sh` is blocked, the card hides through the same `hl-unavailable` fallback. The hidden state and Auto-Play choice are kept in `sessionStorage` (`bt_dl_hidden`, `bt_dl_play`).

## 1-Tap Sync Import (`#sync=`)


CashFlow can import transactions from a link whose URL fragment is a URL-safe base64 JSON payload. Nothing is uploaded: the `#sync=...` fragment never leaves the browser (URL fragments are never sent to servers).

```text
https://<your-site>/#sync=<base64url(JSON)>
```

Payload (UTF-8 JSON, base64url, padding optional):

| Field | Type | Notes |
| --- | --- | --- |
| `txns` | array | Required unless `loans` or `netWorth` is given. Each item: `{ id?: string, date: "YYYY-MM-DD", name: string, cat: string, type: "income" \| "expense", amount: number, note?: string, owner?: "me" \| "husanjon" }` |
| `loans` | array | Optional. Each item: `{ id?: string, person: string, direction: "lent" \| "borrowed", amount: number, date: "YYYY-MM-DD", dueDate?: "YYYY-MM-DD", note?: string, status?: "open" \| "repaid", repaidDate?: "YYYY-MM-DD" }`. Amounts follow `currency` just like `txns`. |
| `netWorth` | object | Optional Net Worth snapshot: `{ etf, cash, other, card, loans }` — ETF & Investments, Cash Reserve, Other Assets, Credit Cards, Student / Personal Loans. Aliases (`investments`, `cash_reserve`, `other_assets`, `credit_cards`, `personal_loans`) and string amounts (`"₩28,758,059"`) are accepted; negatives clamp to 0. Values follow `currency` too, so `currency: "KRW"` divides them by 1,430 and `currency: "UZS"` by 13,050 into the USD base. May ride along with `txns`/`loans` or be sent on its own. |
| `currency` | `"USD"` \| `"KRW"` \| `"UZS"` | Optional. The unit of the `amount`, `loans` and `netWorth` values (default `USD`) and the display currency to switch to. `KRW` amounts are divided by 1,430 and `UZS` amounts by 13,050 into the USD ledger (1 UZS ≈ 0.10958 KRW). |
| `mode` | `"merge"` \| `"replace"` | Optional, default `merge`. |

- **`merge`** appends only transactions that are not already in the ledger — deduped by `id` when given, otherwise by `date|name|type|amount|owner` (name compared case-insensitively). Re-opening the same link adds nothing.
- **Income owner in `#sync=` and backups:** an optional `owner: "husanjon"` marks income as Husanjon's earnings (default is `"me"`, Hasanboi). `cat: "Husanjon"` works as an alias for `owner: "husanjon"` + `type: "income"`; an entry with `owner: "husanjon"` and no `type` is treated as income and lands in `Income`. The `owner` field is kept in `bt_tx_*`, re-exported in Backup JSON and CSV (`Owner` column: `Mine` / `Husanjon`), and read back on CSV import.
- **`replace`** rewrites the whole ledger with the payload's transactions (the built-in sample entries are hidden with `bt_del_*` markers).
- `cat` is matched to the dashboard's categories (`Housing`, `Food`, `Transit`, `Study`, `Lifestyle`, `ETF / Savings`) or common aliases (`Transport` → `Transit`, `Groceries` → `Food`, `Savings` → `ETF / Savings`). `type: "income"` always lands in `Income`; unknown expense categories fall back to `Lifestyle`. Entries with `date` missing/invalid get today's date, and zero/invalid amounts are skipped.
- **Loans & Qarz in `#sync=`:** a transaction whose `cat` is `Loan`, `Loans`, `Debt` or `Qarz` is **not** added to the ledger — it becomes a loan instead (`type: "income"` → `borrowed`, `type: "expense"` → `lent`), so lent money never counts as spending. An optional `loans` array may ride along with `txns`, or be sent on its own (`{ "loans": [...] }`), which leaves the transaction ledger untouched. Loans dedupe by `id` or by `person|direction|amount|date`; `merge` adds only new ones, while `replace` swaps the whole loan list (and hides the built-in demo loans) when the payload carries loan data. A `replace` payload with no loan data still hides the demo loans so real figures stay clean.
- **Net Worth in `#sync=`:** the five Net Worth fields are saved under `bt_nw_etf` (ETF & Investments), `bt_cash_reserve` (Cash Reserve), `bt_nw_other_asset` (Other Assets), `bt_nw_card_debt` (Credit Cards) and `bt_nw_loans` (Student / Personal Loans), in the USD base. `merge` updates only the fields the payload sends (the rest keep their saved values); `replace` sets all five, so fields not sent become 0. A `netWorth`-only payload leaves the transaction ledger and loans untouched (and a `netWorth`-only `replace` does not hide the demo loans). Example: `{ "netWorth": { "etf": 28758059 }, "currency": "KRW", "mode": "merge" }` stores 28,758,059 ÷ 1,430 = $20,110.530769 and shows ₩28,758,059 in KRW display. A backup JSON file's `netWorth` block imports the same way.
- On load and on `hashchange`, CashFlow decodes the fragment, saves entries under `bt_tx_*` (loans under `bt_loan_*`, Net Worth under the `bt_nw_*` / `bt_cash_reserve` keys), saves `bt_currency` when `currency` is given, re-renders, shows a Liquid Glass toast (`Synced X new transaction(s) to CashFlow`, `Net worth updated — ETF & Investments`, …), and clears `#sync=...` with `history.replaceState` so a refresh never re-imports. A malformed link shows a short error toast and changes nothing.

Example payload builder (Node.js):

```js
const payload = {
  txns: [
    { date: '2026-12-26', name: 'Toss coffee', cat: 'Food', type: 'expense', amount: 4500 },
    { date: '2026-12-25', name: 'MAMADJANOV IBROKHIM ALISHER UGLI', cat: 'Qarz', type: 'expense', amount: 200000 },
    { date: '2026-12-25', name: 'Husanjon · Abdulloh aka', cat: 'Income', type: 'income', owner: 'husanjon', amount: 170000 }
  ],
  loans: [{ person: 'Friend', direction: 'lent', amount: 50000, date: '2026-12-26', dueDate: '2027-01-26', note: 'Cash' }],
  netWorth: { etf: 28758059 }, // KRW won, converted at ₩1,430 per USD
  currency: 'KRW',
  mode: 'merge'
};
const token = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
console.log('https://hasanboii.github.io/cashflowbudget-tracker/#sync=' + token);
```

## Deploy to Vercel in 60 Seconds

1. Create a new GitHub repository and push the contents of this folder (`index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`, `vercel.json`, `robots.txt`, `sitemap.xml`, `README.md`).
2. Go to [vercel.com/new](https://vercel.com/new) and import your repository.
3. Keep Framework Preset as **Other** and click **Deploy** — no build step required.
4. Once the live URL is known, update the `<loc>` in `sitemap.xml` to match it, then submit the sitemap in Google Search Console if you want it indexed.

## Tech Stack

- Vanilla HTML5, CSS3 (custom properties for semantic theming, `backdrop-filter` Liquid Glass, CSS `@property` animation, responsive Bento grid + light/dark/auto modes), and ES6 JavaScript — a single self-contained `index.html`
- Custom inline SVG data visualizations (Sankey cash-flow diagram, safe-to-spend gauge, 50/30/20 activity rings, budget utilization ring, 6-month grouped bar chart, compound growth area curve) — zero external libraries, fonts, or network calls; plus four optional `@lucasmarkes/hairline` interactive wireframe figures lazily imported from esm.sh with a silent offline fallback
- `localStorage` persistence (one key per saved item: `bt_tx_*`, `bt_del_*`, `bt_loan_*`, `bt_delloan_*`, `bt_cap_*`, `bt_nw_*`, `bt_savings_target`, `bt_persona`, `bt_persona_backup`, `bt_last_cat`, `bt_currency`, `bt_theme`, `bt_glass`) + `sessionStorage` for the Focus mode, plus Blob CSV (ledger + Loans & Qarz block), Backup JSON (now including `savingsTarget`) and self-contained HTML statement export (`@media print` for PDF)
- PWA layer: Web App Manifest with maskable PNG icons, Apple home-screen meta tags, and a network-first service worker (`sw.js`) with offline app-shell fallback
- Interactive layer: ⌘K command palette, click-to-filter Sankey and 6-month chart, live What-If cap + savings-target range sliders, 1-click recruiter personas with a 1-tap Restore backup, and drag-and-drop / file-picker JSON + CSV import (reusing the on-device `#sync=` normaliser and dedupe engine)
