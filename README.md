# DailyLedger — Free Daily Business, 1099 Tax, Invoice PDF & Margin Tools

DailyLedger is a fast, browser-private suite of 12 daily financial tools, 20 state LLC cost guides, 24 side-hustle startup models, and editorial playbooks built with Next.js App Router, Tailwind CSS v4, and static export (`output: "export"`) for Cloudflare Pages.

## Core Tools (12)

- **Daily Essentials:** Free Invoice Generator (PDF), Daily Expense & Mileage Tracker (CSV), Profit Margin & Stripe Fee Calculator, Project Quote & Estimate Builder (PDF)
- **Taxes & Compliance:** 1099 & Self-Employment Tax Calculator (2026 IRS Schedule SE), Quarterly Tax & Safe Harbor Planner (1040-ES + `.ics` calendar export)
- **Pricing, Startup & LLC:** Freelance Rate & Upwork/Fiverr Fee Calculator, Startup Burn Rate & Runway Calculator, LLC Filing Fee & S-Corp Tax Calculator (20 states), Startup AI & SaaS Stack Optimizer, Side-Hustle Startup Cost & Profit Estimator (24 niches), Business Loan & Debt Payoff Calculator (Snowball vs Avalanche)

## Local Development & Verification

```bash
npm install
npm run lint
npm test
npm run build
```

Production static output is emitted to `out/`. You can preview it locally with:

```bash
npx wrangler pages dev out
# or
npx serve out
```

## Environment Variables & Cloudflare Pages Deployment

Copy `.env.example` to `.env.local` for local testing, and see [DEPLOY_CLOUDFLARE.md](./DEPLOY_CLOUDFLARE.md) for complete Cloudflare Pages deployment, Google Analytics 4, Cloudflare Web Analytics, Google Search Console, and Google AdSense setup instructions.
