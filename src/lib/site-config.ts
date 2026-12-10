export type ToolCategory =
  | "Taxes & Compliance"
  | "Invoicing & Docs"
  | "Expenses & Cashflow"
  | "Startup & Runway"
  | "LLC & Formation"
  | "AI & Pricing";

export type ToolCadence = "Daily" | "Weekly" | "Quarterly";

export type ToolIconKind =
  | "tax"
  | "invoice"
  | "expense"
  | "rate"
  | "llc"
  | "hustle"
  | "loan"
  | "runway"
  | "margin"
  | "quote"
  | "ai-stack"
  | "quarterly";

export type ToolAccentColor =
  | "indigo"
  | "violet"
  | "teal"
  | "cyan"
  | "emerald"
  | "amber"
  | "rose"
  | "sky";

export const SITE_CONFIG = {
  name: "DailyLedger",
  tagline: "Free Daily Business, 1099 Tax, Invoice PDF & Margin Tools",
  description:
    "Free browser-private daily calculators and document builders for freelancers, small businesses, and side hustles: PDF invoice & quote makers, daily expense tracker, 1099 tax estimator, profit margin & Stripe fee math, startup runway, and 20-state LLC fee guides.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://dailyledger.tools",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "support@dailyledger.tools",
  contactEndpoint: process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "",
  adsenseClientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID || "",
  adsenseSlotHorizontal: process.env.NEXT_PUBLIC_ADSENSE_SLOT_HORIZONTAL || "",
  adsenseSlotRectangle: process.env.NEXT_PUBLIC_ADSENSE_SLOT_RECTANGLE || "",
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
  cfAnalyticsToken: process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN || "",
  gscVerification: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  bingVerification: process.env.NEXT_PUBLIC_BING_VERIFICATION || "",
  twitterHandle: "@dailyledgertools",
  foundedYear: 2026,
  taxYear: 2026,
} as const;

export interface NavToolLink {
  title: string;
  shortTitle: string;
  href: string;
  description: string;
  badge: string;
  cadence: ToolCadence;
  category: ToolCategory;
  icon: ToolIconKind;
  color: ToolAccentColor;
  keywords: string[];
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  "Taxes & Compliance",
  "Invoicing & Docs",
  "Expenses & Cashflow",
  "Startup & Runway",
  "LLC & Formation",
  "AI & Pricing",
];

export const CORE_TOOLS: NavToolLink[] = [
  {
    title: "Free Invoice Generator & PDF Builder",
    shortTitle: "Invoice Generator",
    href: "/tools/free-invoice-generator",
    description:
      "Create itemized client invoices daily with automatic tax, discounts, saved local drafts, and instant print-to-PDF export.",
    badge: "Daily · PDF",
    cadence: "Daily",
    category: "Invoicing & Docs",
    icon: "invoice",
    color: "violet",
    keywords: [
      "free invoice generator",
      "free invoice template pdf",
      "invoicing software for freelancers",
      "daily invoice maker no sign up",
      "free invoicing software",
    ],
  },
  {
    title: "Daily Expense & Tax Deduction Tracker",
    shortTitle: "Expense Tracker",
    href: "/tools/expense-deduction-tracker",
    description:
      "Log daily Schedule C deductions, calculate IRS mileage ($0.725/mi) and home office write-offs, and export clean CSVs.",
    badge: "Daily Log",
    cadence: "Daily",
    category: "Expenses & Cashflow",
    icon: "expense",
    color: "teal",
    keywords: [
      "daily expense tracker",
      "free expense tracker for freelancers",
      "business expense tracker csv",
      "mileage deduction calculator 2026",
      "home office tax deduction",
    ],
  },
  {
    title: "Profit Margin, Markup & Stripe Fee Calculator",
    shortTitle: "Margin & Stripe Fees",
    href: "/tools/profit-margin-markup-calculator",
    description:
      "Calculate gross margin vs markup, exact Stripe/PayPal fees (2.9% + $0.30), unit net profit, and daily break-even volume.",
    badge: "Daily · Margins",
    cadence: "Daily",
    category: "AI & Pricing",
    icon: "margin",
    color: "cyan",
    keywords: [
      "profit margin calculator",
      "markup vs margin calculator",
      "stripe fee calculator",
      "paypal fee calculator",
      "unit economics calculator",
    ],
  },
  {
    title: "Project Quote & Estimate PDF Builder",
    shortTitle: "Quote & Estimate PDF",
    href: "/tools/quote-estimate-generator",
    description:
      "Send clean client project quotes and estimates with milestone scope, deposit %, validity dates, and one-click PDF export.",
    badge: "Daily · Quotes",
    cadence: "Daily",
    category: "Invoicing & Docs",
    icon: "quote",
    color: "violet",
    keywords: [
      "free quote generator",
      "project estimate template pdf",
      "freelance proposal pdf builder",
      "client estimate maker",
    ],
  },
  {
    title: "1099 & Self-Employment Tax Calculator",
    shortTitle: "1099 Tax Calculator",
    href: "/tools/self-employment-tax-calculator",
    description:
      "Calculate 2026 SE tax (15.3%), federal brackets, QBI 20% deduction, 1099 vs W-2 parity, and quarterly tax reserves.",
    badge: "2026 Tax",
    cadence: "Quarterly",
    category: "Taxes & Compliance",
    icon: "tax",
    color: "indigo",
    keywords: [
      "self employment tax calculator",
      "1099 tax calculator 2026",
      "quarterly estimated taxes",
      "how much tax on side hustle income",
      "1099 vs w2 calculator",
    ],
  },
  {
    title: "Freelance Rate & Platform Fee Calculator",
    shortTitle: "Freelance Rate",
    href: "/tools/freelance-rate-calculator",
    description:
      "Price hourly and project rates accurately and compare Upwork (10%) vs Fiverr (20%) vs direct client take-home pay.",
    badge: "Weekly · Pricing",
    cadence: "Weekly",
    category: "AI & Pricing",
    icon: "rate",
    color: "cyan",
    keywords: [
      "freelance hourly rate calculator",
      "how to price freelance work",
      "upwork vs fiverr fee calculator",
      "consulting rate calculator",
    ],
  },
  {
    title: "2026 Quarterly Tax & Safe Harbor Planner",
    shortTitle: "Quarterly Tax Planner",
    href: "/tools/quarterly-tax-reminder-planner",
    description:
      "Compute IRS Form 1040-ES Safe Harbor minimums (90% vs 100%/110% rule) and download .ics calendar deadline reminders.",
    badge: "1040-ES · .ics",
    cadence: "Quarterly",
    category: "Taxes & Compliance",
    icon: "quarterly",
    color: "indigo",
    keywords: [
      "quarterly estimated tax calculator",
      "irs safe harbor rule 2026",
      "1040 es due dates 2026",
      "quarterly tax reminder calendar",
    ],
  },
  {
    title: "Startup Burn Rate & Runway Calculator",
    shortTitle: "Burn & Runway",
    href: "/tools/startup-runway-calculator",
    description:
      "Model cash balance, monthly net burn, MRR growth rate, and exact zero-cash date with a 12-month forecast.",
    badge: "Weekly · Runway",
    cadence: "Weekly",
    category: "Startup & Runway",
    icon: "runway",
    color: "amber",
    keywords: [
      "startup runway calculator",
      "burn rate calculator",
      "cash runway estimator",
      "saas burn rate model",
    ],
  },
  {
    title: "LLC Filing Fee & S-Corp Tax Calculator",
    shortTitle: "LLC Cost & S-Corp",
    href: "/tools/llc-cost-calculator",
    description:
      "Compare exact Year-1 filing fees and annual reports across 20 US states plus Sole Prop vs LLC vs S-Corp savings.",
    badge: "20 States",
    cadence: "Quarterly",
    category: "LLC & Formation",
    icon: "llc",
    color: "emerald",
    keywords: [
      "llc filing fee by state",
      "llc vs sole proprietorship",
      "llc vs s corp calculator",
      "texas llc filing fee",
      "california llc cost",
    ],
  },
  {
    title: "Startup AI & SaaS Stack Cost Optimizer",
    shortTitle: "AI Stack Optimizer",
    href: "/tools/ai-stack-cost-calculator",
    description:
      "Compare AI assistants, coding copilots, and automation tools (Zapier vs n8n) per seat to cut monthly SaaS bloat.",
    badge: "AI Stack",
    cadence: "Weekly",
    category: "AI & Pricing",
    icon: "ai-stack",
    color: "sky",
    keywords: [
      "ai tool cost calculator",
      "n8n vs zapier pricing",
      "cursor vs copilot cost",
      "saas stack cost optimizer",
    ],
  },
  {
    title: "Side-Hustle Startup Cost & Profit Estimator",
    shortTitle: "Startup & Profit",
    href: "/tools/side-hustle-profit-calculator",
    description:
      "Model startup budgets, break-even months, and 12-month net profit across 24 side-hustle business models.",
    badge: "24 Niches",
    cadence: "Weekly",
    category: "Startup & Runway",
    icon: "hustle",
    color: "amber",
    keywords: [
      "side hustle profit calculator",
      "web design business startup costs",
      "etsy shop business startup costs",
      "cleaning business startup costs",
    ],
  },
  {
    title: "Business Loan & Debt Payoff Calculator",
    shortTitle: "Loan & Debt Payoff",
    href: "/tools/business-loan-debt-calculator",
    description:
      "Estimate SBA/term business loan payments, compare Debt Snowball vs Avalanche, and size your emergency cash reserve.",
    badge: "Cashflow",
    cadence: "Weekly",
    category: "Expenses & Cashflow",
    icon: "loan",
    color: "rose",
    keywords: [
      "business loan payment calculator",
      "debt payoff calculator",
      "debt snowball vs avalanche",
      "business emergency fund calculator",
    ],
  },
];

export const ECOSYSTEM_SUITES = [
  {
    name: "DailyDocs",
    subtitle: "PDF invoices, quotes & expense CSVs",
    href: "/tools/free-invoice-generator",
    icon: "invoice" as ToolIconKind,
    color: "violet" as ToolAccentColor,
  },
  {
    name: "DailyTax",
    subtitle: "1099, S-Corp & quarterly 1040-ES math",
    href: "/tools/self-employment-tax-calculator",
    icon: "tax" as ToolIconKind,
    color: "indigo" as ToolAccentColor,
  },
  {
    name: "DailyLaunch",
    subtitle: "Margins, LLC fees, runway & AI stack",
    href: "/tools/profit-margin-markup-calculator",
    icon: "margin" as ToolIconKind,
    color: "emerald" as ToolAccentColor,
  },
];
