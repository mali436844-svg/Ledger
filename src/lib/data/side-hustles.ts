export interface SideHustleNiche {
  slug: string;
  name: string;
  category: "Digital & Freelance" | "Local Service" | "Ecommerce & Creator";
  startupCostLow: number;
  startupCostHigh: number;
  defaultStartupCost: number;
  defaultMonthlyFixedCost: number;
  defaultPricePerUnit: number;
  unitLabel: string;
  defaultUnitsPerMonth: number;
  defaultHoursPerWeek: number;
  grossMarginPct: number;
  earningsRangeMonthly: string;
  timeToFirstDollar: string;
  keyToolsAndCosts: string[];
  taxAndInsuranceNote: string;
  faqs: Array<{ q: string; a: string }>;
}

export const SIDE_HUSTLE_NICHES: SideHustleNiche[] = [
  {
    slug: "web-design",
    name: "Web Design Business",
    category: "Digital & Freelance",
    startupCostLow: 150,
    startupCostHigh: 1200,
    defaultStartupCost: 350,
    defaultMonthlyFixedCost: 85,
    defaultPricePerUnit: 1500,
    unitLabel: "client websites / mo",
    defaultUnitsPerMonth: 2,
    defaultHoursPerWeek: 15,
    grossMarginPct: 92,
    earningsRangeMonthly: "$2,000 – $8,500+",
    timeToFirstDollar: "2–4 weeks",
    keyToolsAndCosts: ["Domain & portfolio site ($20/yr)", "Figma / Webflow / Framer plan ($30–$45/mo)", "Business bank account & invoicing ($0)"],
    taxAndInsuranceNote: "Software subscriptions are 100% deductible on Schedule C; consider Professional Liability (E&O) insurance once retainers exceed $2,000/mo.",
    faqs: [
      { q: "What are realistic web design business startup costs?", a: "If you already own a laptop, you can launch a web design business for $150–$500 covering a portfolio domain, design tools, and basic LLC or DBA registration." },
      { q: "How much can you make with web design on the side?", a: "Most part-time freelance web designers charge $1,000–$3,000 per small-business site and earn $2,000–$6,000/month with 1–2 projects plus monthly care plans." },
    ],
  },
  {
    slug: "freelance-writing",
    name: "Freelance Writing Business",
    category: "Digital & Freelance",
    startupCostLow: 0,
    startupCostHigh: 300,
    defaultStartupCost: 100,
    defaultMonthlyFixedCost: 30,
    defaultPricePerUnit: 350,
    unitLabel: "articles / deliverables",
    defaultUnitsPerMonth: 8,
    defaultHoursPerWeek: 12,
    grossMarginPct: 96,
    earningsRangeMonthly: "$1,000 – $6,000+",
    timeToFirstDollar: "1–3 weeks",
    keyToolsAndCosts: ["Portfolio website or Notion hub ($0–$15/mo)", "Grammar / editing tools ($12/mo)", "Free invoice template ($0)"],
    taxAndInsuranceNote: "High margin means ~25%–30% of net profit should be reserved quarterly via Form 1040-ES.",
    faqs: [
      { q: "How much does it cost to start a freelance writing business?", a: "Under $100. You only need a clean portfolio page, a business email, and an invoicing workflow." },
    ],
  },
  {
    slug: "virtual-assistant",
    name: "Virtual Assistant Business",
    category: "Digital & Freelance",
    startupCostLow: 50,
    startupCostHigh: 400,
    defaultStartupCost: 150,
    defaultMonthlyFixedCost: 40,
    defaultPricePerUnit: 35,
    unitLabel: "billable hours / mo",
    defaultUnitsPerMonth: 60,
    defaultHoursPerWeek: 15,
    grossMarginPct: 95,
    earningsRangeMonthly: "$1,200 – $4,500",
    timeToFirstDollar: "1–2 weeks",
    keyToolsAndCosts: ["Time-tracking & calendar tools ($0–$15/mo)", "Video conferencing & cloud storage ($20/mo)"],
    taxAndInsuranceNote: "Track home office square footage and internet percentage used exclusively for client work.",
    faqs: [
      { q: "What do virtual assistants charge per hour?", a: "General admin VAs average $25–$40/hr, while executive or specialized ops VAs charge $45–$75/hr." },
    ],
  },
  {
    slug: "social-media-management",
    name: "Social Media Management",
    category: "Digital & Freelance",
    startupCostLow: 100,
    startupCostHigh: 600,
    defaultStartupCost: 220,
    defaultMonthlyFixedCost: 75,
    defaultPricePerUnit: 900,
    unitLabel: "monthly retainers",
    defaultUnitsPerMonth: 3,
    defaultHoursPerWeek: 14,
    grossMarginPct: 90,
    earningsRangeMonthly: "$1,500 – $7,000",
    timeToFirstDollar: "2–4 weeks",
    keyToolsAndCosts: ["Scheduling & analytics platform ($35/mo)", "Design suite ($15/mo)", "Stock media / templates ($25/mo)"],
    taxAndInsuranceNote: "Monthly retainer billing pairs well with recurring invoices and quarterly estimated tax savings.",
    faqs: [
      { q: "How much can you make managing social media?", a: "Charging $750–$1,500/month per local business client, 3 to 5 retainers can generate $2,250–$7,500/month part-time." },
    ],
  },
  {
    slug: "bookkeeping",
    name: "Bookkeeping Business",
    category: "Digital & Freelance",
    startupCostLow: 200,
    startupCostHigh: 1000,
    defaultStartupCost: 450,
    defaultMonthlyFixedCost: 90,
    defaultPricePerUnit: 450,
    unitLabel: "monthly clients",
    defaultUnitsPerMonth: 6,
    defaultHoursPerWeek: 12,
    grossMarginPct: 90,
    earningsRangeMonthly: "$1,800 – $6,500",
    timeToFirstDollar: "3–6 weeks",
    keyToolsAndCosts: ["Accounting software partner account ($0–$50/mo)", "E&O insurance ($35/mo)", "Secure document portal ($20/mo)"],
    taxAndInsuranceNote: "E&O (Errors & Omissions) insurance is strongly recommended before handling client ledgers.",
    faqs: [
      { q: "What are bookkeeping business startup costs?", a: "Expect $200–$800 for software certifications, E&O insurance, and an LLC filing." },
    ],
  },
  {
    slug: "graphic-design",
    name: "Graphic Design Business",
    category: "Digital & Freelance",
    startupCostLow: 150,
    startupCostHigh: 900,
    defaultStartupCost: 300,
    defaultMonthlyFixedCost: 65,
    defaultPricePerUnit: 650,
    unitLabel: "design packages / mo",
    defaultUnitsPerMonth: 4,
    defaultHoursPerWeek: 14,
    grossMarginPct: 92,
    earningsRangeMonthly: "$1,500 – $6,000",
    timeToFirstDollar: "2–3 weeks",
    keyToolsAndCosts: ["Creative software suite ($55/mo)", "Font & asset licenses ($100 setup)"],
    taxAndInsuranceNote: "Keep font/stock licenses clearly separated by client project to deduct 100% as COGS/supplies.",
    faqs: [
      { q: "How much can you make with graphic design?", a: "Logo/brand kits range from $500–$2,500; 3–4 packages per month yields $2,000–$5,000+." },
    ],
  },
  {
    slug: "video-editing",
    name: "Video Editing Business",
    category: "Digital & Freelance",
    startupCostLow: 200,
    startupCostHigh: 2000,
    defaultStartupCost: 600,
    defaultMonthlyFixedCost: 70,
    defaultPricePerUnit: 400,
    unitLabel: "videos / packages",
    defaultUnitsPerMonth: 7,
    defaultHoursPerWeek: 15,
    grossMarginPct: 90,
    earningsRangeMonthly: "$1,800 – $7,000",
    timeToFirstDollar: "1–3 weeks",
    keyToolsAndCosts: ["Editing NLE & plugins ($30/mo)", "Cloud file transfer & storage ($20/mo)", "External SSDs ($150–$300)"],
    taxAndInsuranceNote: "High-spec workstations and external SSDs qualify for Section 179 expensing or depreciation.",
    faqs: [
      { q: "How much do freelance video editors earn?", a: "YouTube & short-form retainers typically pay $1,000–$3,000/month per creator client." },
    ],
  },
  {
    slug: "consulting",
    name: "Solo Consulting Business",
    category: "Digital & Freelance",
    startupCostLow: 200,
    startupCostHigh: 1200,
    defaultStartupCost: 400,
    defaultMonthlyFixedCost: 80,
    defaultPricePerUnit: 175,
    unitLabel: "billable hours / mo",
    defaultUnitsPerMonth: 25,
    defaultHoursPerWeek: 10,
    grossMarginPct: 94,
    earningsRangeMonthly: "$3,000 – $12,000+",
    timeToFirstDollar: "2–6 weeks",
    keyToolsAndCosts: ["LLC formation & EIN ($100–$300)", "E&O insurance ($45/mo)", "Booking & CRM tools ($25/mo)"],
    taxAndInsuranceNote: "High-income solo consultants often evaluate S-Corp election once net profit exceeds $75,000/yr.",
    faqs: [
      { q: "Do I need an LLC for consulting?", a: "Most B2B clients prefer paying an LLC with an EIN and Certificate of Insurance rather than an individual SSN." },
    ],
  },
  {
    slug: "tutoring",
    name: "Online & Local Tutoring",
    category: "Digital & Freelance",
    startupCostLow: 50,
    startupCostHigh: 350,
    defaultStartupCost: 120,
    defaultMonthlyFixedCost: 25,
    defaultPricePerUnit: 55,
    unitLabel: "tutoring hours / mo",
    defaultUnitsPerMonth: 32,
    defaultHoursPerWeek: 10,
    grossMarginPct: 96,
    earningsRangeMonthly: "$1,000 – $3,500",
    timeToFirstDollar: "1–2 weeks",
    keyToolsAndCosts: ["Interactive whiteboard & tablet ($80)", "Scheduling & video call tools ($15/mo)"],
    taxAndInsuranceNote: "Track mileage if driving to students' homes ($0.725/mile in 2026).",
    faqs: [
      { q: "How much can a part-time tutor earn?", a: "Specialized math, coding, or test-prep tutors charge $50–$100/hr, earning $1,500–$3,000/mo on 8–10 hours a week." },
    ],
  },
  {
    slug: "cleaning",
    name: "Residential & Office Cleaning",
    category: "Local Service",
    startupCostLow: 300,
    startupCostHigh: 1800,
    defaultStartupCost: 750,
    defaultMonthlyFixedCost: 180,
    defaultPricePerUnit: 180,
    unitLabel: "cleanings / mo",
    defaultUnitsPerMonth: 18,
    defaultHoursPerWeek: 16,
    grossMarginPct: 82,
    earningsRangeMonthly: "$2,000 – $6,500",
    timeToFirstDollar: "1–2 weeks",
    keyToolsAndCosts: ["Commercial vacuum & supplies ($400)", "General liability insurance ($55/mo)", "Mileage between jobs"],
    taxAndInsuranceNote: "General liability insurance + bonding is essential before entering client homes or commercial offices.",
    faqs: [
      { q: "How much does it cost to start a cleaning business?", a: "A solo residential cleaning side hustle typically costs $400–$1,200 for commercial supplies, insurance, and local business licensing." },
    ],
  },
  {
    slug: "lawn-care",
    name: "Lawn Care & Landscaping",
    category: "Local Service",
    startupCostLow: 800,
    startupCostHigh: 4500,
    defaultStartupCost: 1800,
    defaultMonthlyFixedCost: 260,
    defaultPricePerUnit: 65,
    unitLabel: "mows / visits / mo",
    defaultUnitsPerMonth: 45,
    defaultHoursPerWeek: 16,
    grossMarginPct: 78,
    earningsRangeMonthly: "$1,800 – $6,000",
    timeToFirstDollar: "1–2 weeks",
    keyToolsAndCosts: ["Mower, trimmer, blower ($1,200–$3,000)", "Fuel & blade maintenance ($150/mo)", "Liability insurance ($60/mo)"],
    taxAndInsuranceNote: "Keep detailed vehicle mileage and equipment fuel receipts; equipment purchases can often be expensed in Year 1.",
    faqs: [
      { q: "What are lawn care startup costs?", a: "Starting with residential equipment costs ~$800–$1,500; commercial-grade mowers and trailers run $3,000–$6,000+." },
    ],
  },
  {
    slug: "pressure-washing",
    name: "Pressure Washing Business",
    category: "Local Service",
    startupCostLow: 700,
    startupCostHigh: 3500,
    defaultStartupCost: 1500,
    defaultMonthlyFixedCost: 190,
    defaultPricePerUnit: 275,
    unitLabel: "driveway / house jobs",
    defaultUnitsPerMonth: 14,
    defaultHoursPerWeek: 12,
    grossMarginPct: 84,
    earningsRangeMonthly: "$2,500 – $7,500",
    timeToFirstDollar: "1–3 weeks",
    keyToolsAndCosts: ["4 GPM pressure washer + surface cleaner ($1,100)", "Chemicals & hoses ($150)", "General liability insurance ($65/mo)"],
    taxAndInsuranceNote: "Care-custody-control liability coverage protects against siding or window damage claims.",
    faqs: [
      { q: "How much can you make pressure washing on weekends?", a: "At $200–$350 per driveway/patio job, completing 3–4 jobs per weekend generates $2,400–$4,500/month." },
    ],
  },
  {
    slug: "dog-walking",
    name: "Dog Walking Business",
    category: "Local Service",
    startupCostLow: 100,
    startupCostHigh: 500,
    defaultStartupCost: 200,
    defaultMonthlyFixedCost: 65,
    defaultPricePerUnit: 28,
    unitLabel: "walks / mo",
    defaultUnitsPerMonth: 70,
    defaultHoursPerWeek: 14,
    grossMarginPct: 90,
    earningsRangeMonthly: "$1,200 – $3,500",
    timeToFirstDollar: "1 week",
    keyToolsAndCosts: ["Pet-care liability insurance ($25/mo)", "Leashes, bags & local flyers ($100)", "Booking app ($15/mo)"],
    taxAndInsuranceNote: "Direct clients save you the 20% marketplace cut charged by pet apps.",
    faqs: [
      { q: "Do dog walkers need insurance?", a: "Yes—pet care insurance is inexpensive (~$20–$30/mo) and covers vet bills or property mishaps." },
    ],
  },
  {
    slug: "pet-sitting",
    name: "Pet Sitting & Boarding",
    category: "Local Service",
    startupCostLow: 150,
    startupCostHigh: 600,
    defaultStartupCost: 250,
    defaultMonthlyFixedCost: 70,
    defaultPricePerUnit: 75,
    unitLabel: "overnight nights / mo",
    defaultUnitsPerMonth: 22,
    defaultHoursPerWeek: 15,
    grossMarginPct: 88,
    earningsRangeMonthly: "$1,200 – $3,800",
    timeToFirstDollar: "1–2 weeks",
    keyToolsAndCosts: ["Pet care insurance & bonding ($30/mo)", "Crates, gates & cleaning supplies ($150)"],
    taxAndInsuranceNote: "Log every mile driven for drop-in visits and pet pickups.",
    faqs: [
      { q: "How much can you make pet sitting?", a: "Overnight sitting averages $65–$100/night, yielding $1,300–$2,500/month booked 15–25 nights." },
    ],
  },
  {
    slug: "photography",
    name: "Photography Business",
    category: "Local Service",
    startupCostLow: 1200,
    startupCostHigh: 5000,
    defaultStartupCost: 2200,
    defaultMonthlyFixedCost: 110,
    defaultPricePerUnit: 450,
    unitLabel: "photo sessions / mo",
    defaultUnitsPerMonth: 6,
    defaultHoursPerWeek: 12,
    grossMarginPct: 85,
    earningsRangeMonthly: "$1,800 – $6,500",
    timeToFirstDollar: "2–4 weeks",
    keyToolsAndCosts: ["Camera body & prime lens ($1,600+)", "Editing software & client gallery ($40/mo)", "Gear & liability insurance ($45/mo)"],
    taxAndInsuranceNote: "Camera bodies and lenses are major capital deductions; insure gear against theft/damage.",
    faqs: [
      { q: "What are photography business startup costs?", a: "If you already own a camera, launching costs $300–$700 for gallery hosting, insurance, and LLC registration; buying full-frame gear adds $1,500–$3,500." },
    ],
  },
  {
    slug: "dropshipping",
    name: "Dropshipping Store",
    category: "Ecommerce & Creator",
    startupCostLow: 300,
    startupCostHigh: 2000,
    defaultStartupCost: 750,
    defaultMonthlyFixedCost: 350,
    defaultPricePerUnit: 55,
    unitLabel: "orders / mo",
    defaultUnitsPerMonth: 80,
    defaultHoursPerWeek: 15,
    grossMarginPct: 32,
    earningsRangeMonthly: "$500 – $5,000+ (net after ads)",
    timeToFirstDollar: "2–6 weeks",
    keyToolsAndCosts: ["Storefront subscription ($39/mo)", "Ad testing budget ($300–$1,000)", "Sample orders & domain ($150)"],
    taxAndInsuranceNote: "Track nexus thresholds for state sales tax collection and retain supplier invoices for COGS.",
    faqs: [
      { q: "What is a realistic profit margin for dropshipping?", a: "After product cost, shipping, payment fees, and paid ads, net margins typically sit between 15% and 30%." },
    ],
  },
  {
    slug: "print-on-demand",
    name: "Print on Demand (POD)",
    category: "Ecommerce & Creator",
    startupCostLow: 100,
    startupCostHigh: 600,
    defaultStartupCost: 200,
    defaultMonthlyFixedCost: 60,
    defaultPricePerUnit: 32,
    unitLabel: "items sold / mo",
    defaultUnitsPerMonth: 65,
    defaultHoursPerWeek: 10,
    grossMarginPct: 38,
    earningsRangeMonthly: "$400 – $3,000",
    timeToFirstDollar: "2–4 weeks",
    keyToolsAndCosts: ["Design & mockup tools ($25/mo)", "Sample quality checks ($80)", "Marketplace listing fees"],
    taxAndInsuranceNote: "Zero inventory risk keeps losses low, though marketplace fees (Etsy/Amazon) reduce gross margin.",
    faqs: [
      { q: "How much does Print on Demand cost to start?", a: "Under $200 for design software, domain/store setup, and sample orders." },
    ],
  },
  {
    slug: "etsy-shop",
    name: "Etsy Shop Business",
    category: "Ecommerce & Creator",
    startupCostLow: 150,
    startupCostHigh: 1200,
    defaultStartupCost: 400,
    defaultMonthlyFixedCost: 90,
    defaultPricePerUnit: 38,
    unitLabel: "orders / mo",
    defaultUnitsPerMonth: 55,
    defaultHoursPerWeek: 12,
    grossMarginPct: 55,
    earningsRangeMonthly: "$600 – $4,000",
    timeToFirstDollar: "2–5 weeks",
    keyToolsAndCosts: ["Initial materials or digital templates ($200)", "Shipping scale & thermal label printer ($150)", "Etsy listing & transaction fees (~9.5%+)"],
    taxAndInsuranceNote: "Etsy collects/remits sales tax in most states, and sends Form 1099-K above reporting thresholds; deduct materials and shipping.",
    faqs: [
      { q: "Do I have to pay taxes on Etsy shop income?", a: "Yes. Net profit over $400/year is subject to federal self-employment tax and income tax via Schedule C." },
    ],
  },
  {
    slug: "amazon-fba",
    name: "Amazon FBA Business",
    category: "Ecommerce & Creator",
    startupCostLow: 1500,
    startupCostHigh: 6000,
    defaultStartupCost: 2800,
    defaultMonthlyFixedCost: 250,
    defaultPricePerUnit: 42,
    unitLabel: "units sold / mo",
    defaultUnitsPerMonth: 120,
    defaultHoursPerWeek: 15,
    grossMarginPct: 28,
    earningsRangeMonthly: "$1,000 – $6,000+",
    timeToFirstDollar: "4–10 weeks",
    keyToolsAndCosts: ["Initial inventory batch ($1,500–$4,000)", "Amazon Pro Seller ($39.99/mo)", "UPC barcodes & product research tool ($80/mo)"],
    taxAndInsuranceNote: "Amazon requires commercial general liability insurance once monthly gross sales exceed $10,000.",
    faqs: [
      { q: "How much capital do you need for Amazon FBA?", a: "Most sellers need $2,000–$5,000 to cover initial inventory, freight, barcodes, and PPC launch ads." },
    ],
  },
  {
    slug: "ecommerce",
    name: "Independent Ecommerce Brand",
    category: "Ecommerce & Creator",
    startupCostLow: 800,
    startupCostHigh: 4500,
    defaultStartupCost: 1600,
    defaultMonthlyFixedCost: 300,
    defaultPricePerUnit: 65,
    unitLabel: "orders / mo",
    defaultUnitsPerMonth: 60,
    defaultHoursPerWeek: 16,
    grossMarginPct: 48,
    earningsRangeMonthly: "$1,200 – $8,000+",
    timeToFirstDollar: "3–8 weeks",
    keyToolsAndCosts: ["Storefront & apps ($75/mo)", "Initial branded inventory ($1,000)", "Marketing & email platform ($100/mo)"],
    taxAndInsuranceNote: "Track ending inventory carefully at year-end for Schedule C Part III Cost of Goods Sold.",
    faqs: [
      { q: "What are ecommerce startup costs?", a: "Expect $1,000–$4,000 depending on whether you hold small-batch inventory or dropship." },
    ],
  },
  {
    slug: "reselling",
    name: "Online Reselling & Flipping",
    category: "Ecommerce & Creator",
    startupCostLow: 200,
    startupCostHigh: 1500,
    defaultStartupCost: 500,
    defaultMonthlyFixedCost: 75,
    defaultPricePerUnit: 48,
    unitLabel: "flips / mo",
    defaultUnitsPerMonth: 45,
    defaultHoursPerWeek: 12,
    grossMarginPct: 45,
    earningsRangeMonthly: "$600 – $3,500",
    timeToFirstDollar: "1–2 weeks",
    keyToolsAndCosts: ["Sourcing inventory ($300–$1,000)", "Shipping boxes, tape & label printer ($140)"],
    taxAndInsuranceNote: "Only your NET profit (sale price minus original purchase cost, shipping, and marketplace fees) is taxable—keep sourcing receipts!",
    faqs: [
      { q: "How much can you make reselling part-time?", a: "Consistent thrifters and liquidation flippers typically net $800–$2,500/month working 10–15 hours weekly." },
    ],
  },
  {
    slug: "podcast",
    name: "Podcast & Sponsorship Media",
    category: "Ecommerce & Creator",
    startupCostLow: 200,
    startupCostHigh: 1200,
    defaultStartupCost: 450,
    defaultMonthlyFixedCost: 60,
    defaultPricePerUnit: 500,
    unitLabel: "sponsor spots / mo",
    defaultUnitsPerMonth: 3,
    defaultHoursPerWeek: 10,
    grossMarginPct: 88,
    earningsRangeMonthly: "$300 – $4,000+",
    timeToFirstDollar: "3–6 months",
    keyToolsAndCosts: ["USB/XLR mic + headphones ($200–$400)", "Hosting & editing software ($45/mo)"],
    taxAndInsuranceNote: "Deduct mics, sound treatment, podcast hosting, and guest scheduling tools.",
    faqs: [
      { q: "What are podcast startup costs?", a: "A broadcast-quality solo setup costs $250–$600 including mic, boom arm, headphones, and hosting." },
    ],
  },
  {
    slug: "youtube-channel",
    name: "YouTube Channel Business",
    category: "Ecommerce & Creator",
    startupCostLow: 250,
    startupCostHigh: 1800,
    defaultStartupCost: 650,
    defaultMonthlyFixedCost: 55,
    defaultPricePerUnit: 400,
    unitLabel: "revenue streams / videos",
    defaultUnitsPerMonth: 5,
    defaultHoursPerWeek: 14,
    grossMarginPct: 90,
    earningsRangeMonthly: "$500 – $6,000+ (after monetization)",
    timeToFirstDollar: "3–9 months",
    keyToolsAndCosts: ["Mic, lighting & camera/phone rig ($450)", "Editing & thumbnail software ($40/mo)"],
    taxAndInsuranceNote: "Track AdSense, affiliate commissions, and brand sponsorships under one Schedule C business.",
    faqs: [
      { q: "When do YouTube creators need to pay taxes?", a: "Once net creator earnings exceed $400/year, Google issues a 1099-NEC and self-employment tax applies." },
    ],
  },
  {
    slug: "airbnb",
    name: "Airbnb / Short-Term Rental Host",
    category: "Ecommerce & Creator",
    startupCostLow: 1500,
    startupCostHigh: 8000,
    defaultStartupCost: 3500,
    defaultMonthlyFixedCost: 1100,
    defaultPricePerUnit: 175,
    unitLabel: "booked nights / mo",
    defaultUnitsPerMonth: 16,
    defaultHoursPerWeek: 8,
    grossMarginPct: 55,
    earningsRangeMonthly: "$1,200 – $5,000+ (net cashflow)",
    timeToFirstDollar: "2–4 weeks",
    keyToolsAndCosts: ["Furnishings, linens & smart locks ($2,500+)", "Short-term rental insurance ($150/mo)", "Turnover cleaning & utilities"],
    taxAndInsuranceNote: "Short-term rental tax reporting (Schedule E vs Schedule C) depends on average stay length and substantial services provided.",
    faqs: [
      { q: "Do standard homeowner policies cover Airbnb?", a: "Usually not—hosts typically carry dedicated short-term rental landlord insurance." },
    ],
  },
];

export interface HustleProfitResult {
  monthlyGrossRevenue: number;
  monthlyGrossProfit: number;
  monthlyNetBeforeTax: number;
  estimatedMonthlyTaxReserve: number;
  monthlyNetTakeHome: number;
  effectiveHourlyNet: number;
  breakEvenMonths: number | null;
  year1NetProfit: number;
}

export function calculateSideHustleProfit(params: {
  startupCost: number;
  monthlyFixedCost: number;
  pricePerUnit: number;
  unitsPerMonth: number;
  grossMarginPct: number;
  hoursPerWeek: number;
  taxReservePct?: number;
}): HustleProfitResult {
  const startup = Math.max(0, params.startupCost);
  const fixed = Math.max(0, params.monthlyFixedCost);
  const price = Math.max(0, params.pricePerUnit);
  const units = Math.max(0, params.unitsPerMonth);
  const margin = Math.max(0, Math.min(100, params.grossMarginPct)) / 100;
  const hoursPerMonth = Math.max(1, params.hoursPerWeek) * 4.33;
  const taxRate = Math.max(0, Math.min(50, params.taxReservePct ?? 25)) / 100;

  const monthlyGrossRevenue = price * units;
  const monthlyGrossProfit = monthlyGrossRevenue * margin;
  const monthlyNetBeforeTax = monthlyGrossProfit - fixed;
  const estimatedMonthlyTaxReserve =
    monthlyNetBeforeTax > 0 ? monthlyNetBeforeTax * taxRate : 0;
  const monthlyNetTakeHome = monthlyNetBeforeTax - estimatedMonthlyTaxReserve;
  const effectiveHourlyNet = monthlyNetTakeHome / hoursPerMonth;

  const breakEvenMonths =
    monthlyNetTakeHome > 0
      ? Math.ceil(startup / monthlyNetTakeHome)
      : null;

  const year1NetProfit = monthlyNetTakeHome * 12 - startup;

  return {
    monthlyGrossRevenue,
    monthlyGrossProfit,
    monthlyNetBeforeTax,
    estimatedMonthlyTaxReserve,
    monthlyNetTakeHome,
    effectiveHourlyNet,
    breakEvenMonths,
    year1NetProfit,
  };
}
