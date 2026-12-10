export interface StateLlcInfo {
  slug: string;
  name: string;
  abbr: string;
  filingFee: number;
  annualReportFee: number;
  annualFrequency: "Annual" | "Biennial" | "None (under threshold)";
  agency: string;
  processingDays: string;
  personalIncomeTaxNote: string;
  highlights: string[];
  faqs: Array<{ q: string; a: string }>;
}

export const STATE_LLC_DATA: StateLlcInfo[] = [
  {
    slug: "california",
    name: "California",
    abbr: "CA",
    filingFee: 70,
    annualReportFee: 800,
    annualFrequency: "Annual",
    agency: "California Secretary of State & Franchise Tax Board",
    processingDays: "3–5 business days online",
    personalIncomeTaxNote: "Progressive state income tax (1%–13.3%) + $800 annual minimum franchise tax (Form 3522).",
    highlights: [
      "Articles of Organization (Form LLC-1) filing fee is $70.",
      "Statement of Information ($20) is due within 90 days and every 2 years thereafter.",
      "Every California LLC owes an $800 minimum annual Franchise Tax regardless of profit.",
    ],
    faqs: [
      {
        q: "How much does it cost to start an LLC in California?",
        a: "Your upfront state filing fee is $70 for Form LLC-1 plus $20 for the initial Statement of Information, followed by the $800 annual minimum franchise tax due by the 15th day of the 4th month.",
      },
      {
        q: "Do I need an LLC for a side hustle in California?",
        a: "Because California charges an $800 annual minimum franchise tax even if your side hustle earns $0, many early-stage freelancers start as a sole proprietorship with general liability insurance until revenue justifies the $800 fixed cost.",
      },
    ],
  },
  {
    slug: "texas",
    name: "Texas",
    abbr: "TX",
    filingFee: 300,
    annualReportFee: 0,
    annualFrequency: "None (under threshold)",
    agency: "Texas Secretary of State (SOSDirect)",
    processingDays: "2–4 business days online",
    personalIncomeTaxNote: "0% state personal income tax; $0 franchise tax for businesses under the no-tax-due revenue threshold.",
    highlights: [
      "Certificate of Formation (Form 205) filing fee is $300.",
      "Zero state personal income tax makes Texas popular for 1099 consultants and solo founders.",
      "Annual Public Information Report is required, with $0 franchise tax below the statutory threshold.",
    ],
    faqs: [
      {
        q: "What is the Texas LLC filing fee?",
        a: "The Texas Secretary of State charges a one-time $300 fee to file Form 205 (Certificate of Formation) online via SOSDirect.",
      },
      {
        q: "Are there annual LLC fees in Texas?",
        a: "Most small Texas LLCs owe $0 in annual franchise tax if their annualized total revenue stays below the no-tax-due threshold, though an annual Public Information Report still must be filed.",
      },
    ],
  },
  {
    slug: "florida",
    name: "Florida",
    abbr: "FL",
    filingFee: 125,
    annualReportFee: 138.75,
    annualFrequency: "Annual",
    agency: "Florida Division of Corporations (Sunbiz)",
    processingDays: "1–3 business days online",
    personalIncomeTaxNote: "0% state personal income tax for single-member and pass-through LLC owners.",
    highlights: [
      "Articles of Organization filing fee is $100 plus $25 registered agent designation ($125 total).",
      "Annual Report fee is $138.75 due between Jan 1 and May 1 each year ($400 late penalty after May 1).",
      "Florida has no state personal income tax on pass-through LLC profits.",
    ],
    faqs: [
      {
        q: "How much is the Florida LLC filing fee?",
        a: "Forming an LLC on Sunbiz.org costs $125 total ($100 filing fee + $25 registered agent fee).",
      },
      {
        q: "When is the Florida LLC Annual Report due?",
        a: "Every year by May 1 ($138.75). Filing after May 1 triggers an automatic $400 late fee.",
      },
    ],
  },
  {
    slug: "new-york",
    name: "New York",
    abbr: "NY",
    filingFee: 200,
    annualReportFee: 9,
    annualFrequency: "Biennial",
    agency: "New York Department of State",
    processingDays: "Instant online / 1–2 weeks mail",
    personalIncomeTaxNote: "State income tax (4%–10.9%) plus NYC local tax if applicable; mandatory newspaper publication requirement.",
    highlights: [
      "Articles of Organization fee is $200, plus a $9 Biennial Statement every 2 years.",
      "Unique rule: New York requires publishing formation notices in two county newspapers within 120 days ($300–$1,500+ depending on county) plus a $50 Certificate of Publication.",
      "Written Operating Agreement is legally required in New York within 90 days of formation.",
    ],
    faqs: [
      {
        q: "Why is forming a New York LLC more expensive than $200?",
        a: "While the Articles of Organization fee is $200, Section 206 of NY LLC Law requires publishing notices in two newspapers for six weeks, which can add $300 in upstate counties or $1,000+ in NYC.",
      },
    ],
  },
  {
    slug: "delaware",
    name: "Delaware",
    abbr: "DE",
    filingFee: 110,
    annualReportFee: 300,
    annualFrequency: "Annual",
    agency: "Delaware Division of Corporations",
    processingDays: "1–3 business days (expedited available)",
    personalIncomeTaxNote: "Out-of-state owners with no DE operations do not owe DE personal income tax, only the $300 flat annual LLC tax.",
    highlights: [
      "Certificate of Formation fee is $110.",
      "Flat $300 annual LLC franchise tax due every June 1.",
      "Preferred by venture-backed startups, though local side hustles usually save money registering in their home state.",
    ],
    faqs: [
      {
        q: "Should a freelancer form an LLC in Delaware if they live elsewhere?",
        a: "Usually no. If you live and work in another state, registering in Delaware forces you to pay Delaware's $300 annual tax plus registered agent fees AND register as a foreign LLC in your home state.",
      },
    ],
  },
  {
    slug: "wyoming",
    name: "Wyoming",
    abbr: "WY",
    filingFee: 100,
    annualReportFee: 60,
    annualFrequency: "Annual",
    agency: "Wyoming Secretary of State",
    processingDays: "Instant online",
    personalIncomeTaxNote: "0% state personal or corporate income tax; strong member privacy protections.",
    highlights: [
      "Articles of Organization fee is $100 ($102–$103.75 with online convenience fee).",
      "Annual Report minimum fee is $60 (or 0.0002 of Wyoming assets, whichever is greater).",
      "Members and managers are not listed publicly on initial state filings.",
    ],
    faqs: [
      {
        q: "Why do online entrepreneurs choose Wyoming LLCs?",
        a: "Wyoming combines low fees ($100 setup, $60 annual), zero state income tax, and strong charging-order and privacy protections.",
      },
    ],
  },
  {
    slug: "nevada",
    name: "Nevada",
    abbr: "NV",
    filingFee: 425,
    annualReportFee: 350,
    annualFrequency: "Annual",
    agency: "Nevada Secretary of State (SilverFlume)",
    processingDays: "1–3 business days online",
    personalIncomeTaxNote: "0% state personal income tax, but higher upfront and annual state licensing fees.",
    highlights: [
      "Initial Year-1 total is $425 ($75 Articles + $150 Initial List + $200 State Business License).",
      "Ongoing annual renewal is $350 ($150 Annual List + $200 Business License).",
      "No state personal income tax.",
    ],
    faqs: [
      {
        q: "What is the real cost of a Nevada LLC in Year 1?",
        a: "Although Articles of Organization cost $75, mandatory Initial List ($150) and State Business License ($200) bring the minimum Year-1 state total to $425.",
      },
    ],
  },
  {
    slug: "georgia",
    name: "Georgia",
    abbr: "GA",
    filingFee: 100,
    annualReportFee: 50,
    annualFrequency: "Annual",
    agency: "Georgia Secretary of State (eCorp)",
    processingDays: "5–7 business days",
    personalIncomeTaxNote: "Flat state income tax rate applies to pass-through net profit.",
    highlights: [
      "Online Articles of Organization filing fee is $100 ($110 by mail).",
      "Annual Registration fee is $50 due between Jan 1 and Apr 1.",
      "Straightforward online portal with no publication requirement.",
    ],
    faqs: [
      {
        q: "How much is a Georgia LLC annual registration?",
        a: "Georgia charges $50 per year due by April 1.",
      },
    ],
  },
  {
    slug: "north-carolina",
    name: "North Carolina",
    abbr: "NC",
    filingFee: 125,
    annualReportFee: 200,
    annualFrequency: "Annual",
    agency: "North Carolina Secretary of State",
    processingDays: "3–5 business days",
    personalIncomeTaxNote: "Flat state individual income tax on pass-through earnings.",
    highlights: [
      "Articles of Organization (Form L-01) costs $125.",
      "Annual Report fee is $200 online ($202–$203 with portal fee).",
      "No state publication requirement.",
    ],
    faqs: [
      {
        q: "How much does an LLC cost per year in North Carolina?",
        a: "After the $125 formation fee, North Carolina LLCs pay a $200 annual report fee each year.",
      },
    ],
  },
  {
    slug: "ohio",
    name: "Ohio",
    abbr: "OH",
    filingFee: 99,
    annualReportFee: 0,
    annualFrequency: "None (under threshold)",
    agency: "Ohio Secretary of State",
    processingDays: "1–2 business days online",
    personalIncomeTaxNote: "Ohio offers a generous Business Income Deduction on the first $250,000 of pass-through business income.",
    highlights: [
      "Articles of Organization (Form 610) costs $99.",
      "$0 annual report fee for Ohio LLCs.",
      "Pass-through business income deduction can significantly lower state tax.",
    ],
    faqs: [
      {
        q: "Does Ohio have an LLC annual report fee?",
        a: "No! Standard Ohio LLCs pay a one-time $99 formation fee with $0 annual report fee.",
      },
    ],
  },
  {
    slug: "illinois",
    name: "Illinois",
    abbr: "IL",
    filingFee: 150,
    annualReportFee: 75,
    annualFrequency: "Annual",
    agency: "Illinois Secretary of State",
    processingDays: "3–10 business days",
    personalIncomeTaxNote: "Flat 4.95% state income tax plus 1.5% Personal Property Replacement Tax on LLCs.",
    highlights: [
      "Articles of Organization filing fee is $150.",
      "Annual Report fee is $75.",
      "Note that Illinois assesses a 1.5% Personal Property Replacement Tax on LLC net income.",
    ],
    faqs: [
      {
        q: "What is the Illinois LLC filing and annual fee?",
        a: "Illinois charges $150 to form an LLC and $75 each year for the Annual Report.",
      },
    ],
  },
  {
    slug: "pennsylvania",
    name: "Pennsylvania",
    abbr: "PA",
    filingFee: 125,
    annualReportFee: 7,
    annualFrequency: "Annual",
    agency: "Pennsylvania Department of State",
    processingDays: "3–7 business days",
    personalIncomeTaxNote: "Flat 3.07% state personal income tax plus local Earned Income Tax where applicable.",
    highlights: [
      "Certificate of Organization costs $125.",
      "Starting in 2025+, Pennsylvania replaced its decennial report with a $7 annual report for LLCs.",
      "Low 3.07% flat state income tax rate.",
    ],
    faqs: [
      {
        q: "Does Pennsylvania require an annual report for LLCs?",
        a: "Yes. Pennsylvania introduced an annual report requirement with a $7 fee for LLCs.",
      },
    ],
  },
  {
    slug: "arizona",
    name: "Arizona",
    abbr: "AZ",
    filingFee: 50,
    annualReportFee: 0,
    annualFrequency: "None (under threshold)",
    agency: "Arizona Corporation Commission (eCorp)",
    processingDays: "3–7 business days ($85 expedited)",
    personalIncomeTaxNote: "Flat 2.5% state individual income tax.",
    highlights: [
      "One of the cheapest states: $50 Articles of Organization filing fee.",
      "$0 annual report fee for Arizona LLCs.",
      "Maricopa & Pima county LLCs are exempt from newspaper publication (rural counties still publish).",
    ],
    faqs: [
      {
        q: "Is Arizona really only $50 with no annual fee?",
        a: "Yes, standard processing is $50 ($85 expedited) and Arizona LLCs do not file annual reports.",
      },
    ],
  },
  {
    slug: "washington",
    name: "Washington",
    abbr: "WA",
    filingFee: 200,
    annualReportFee: 71,
    annualFrequency: "Annual",
    agency: "Washington Secretary of State (CCFS)",
    processingDays: "2–4 business days online",
    personalIncomeTaxNote: "0% state personal income tax; state B&O (Business & Occupation) gross receipts tax applies above thresholds.",
    highlights: [
      "Online Certificate of Formation costs $200.",
      "Initial Report ($10) + Annual Report ($71) each year.",
      "No state personal income tax, though high-revenue businesses monitor B&O gross receipts tax.",
    ],
    faqs: [
      {
        q: "How much is a Washington State LLC per year?",
        a: "Formation is $200 online, and the Annual Report renewal is $71.",
      },
    ],
  },
  {
    slug: "colorado",
    name: "Colorado",
    abbr: "CO",
    filingFee: 50,
    annualReportFee: 25,
    annualFrequency: "Annual",
    agency: "Colorado Secretary of State",
    processingDays: "Instant online",
    personalIncomeTaxNote: "Flat 4.4% state income tax on pass-through profits.",
    highlights: [
      "Articles of Organization costs just $50 online.",
      "Periodic Report is only $25 per year.",
      "Instant online approval makes Colorado one of the fastest and lowest-cost states.",
    ],
    faqs: [
      {
        q: "How fast and cheap is a Colorado LLC?",
        a: "Colorado charges $50 to form online with instant approval and $25 per year for its Periodic Report.",
      },
    ],
  },
  {
    slug: "virginia",
    name: "Virginia",
    abbr: "VA",
    filingFee: 100,
    annualReportFee: 50,
    annualFrequency: "Annual",
    agency: "Virginia State Corporation Commission (CIS)",
    processingDays: "Instant online",
    personalIncomeTaxNote: "Progressive state income tax (2%–5.75%).",
    highlights: [
      "Articles of Organization filing fee is $100.",
      "Annual Registration fee is $50 (no formal annual report paperwork—just the $50 fee).",
      "Instant approval via the Virginia SCC CIS portal.",
    ],
    faqs: [
      {
        q: "What is Virginia's annual LLC fee?",
        a: "Virginia charges a simple $50 annual registration fee after the $100 initial formation.",
      },
    ],
  },
  {
    slug: "new-jersey",
    name: "New Jersey",
    abbr: "NJ",
    filingFee: 125,
    annualReportFee: 75,
    annualFrequency: "Annual",
    agency: "NJ Division of Revenue and Enterprise Services",
    processingDays: "Instant online",
    personalIncomeTaxNote: "Progressive state income tax plus mandatory NJ Business Registration.",
    highlights: [
      "Certificate of Formation costs $125 online.",
      "Annual Report costs $75 per year.",
      "Also requires free NJ-REG tax registration before hiring or collecting sales tax.",
    ],
    faqs: [
      {
        q: "How much does a New Jersey LLC cost?",
        a: "$125 to file the Certificate of Formation and $75 annually for the Annual Report.",
      },
    ],
  },
  {
    slug: "michigan",
    name: "Michigan",
    abbr: "MI",
    filingFee: 50,
    annualReportFee: 25,
    annualFrequency: "Annual",
    agency: "Michigan LARA (Corporations Online Filing System)",
    processingDays: "3–5 business days",
    personalIncomeTaxNote: "Flat 4.25% state personal income tax.",
    highlights: [
      "Articles of Organization filing fee is $50.",
      "Annual Statement fee is $25 due by Feb 15 each year.",
      "Very affordable for solo consultants and local service side hustles.",
    ],
    faqs: [
      {
        q: "What is the Michigan LLC filing fee?",
        a: "Michigan charges $50 to form an LLC and $25 per year for the Annual Statement.",
      },
    ],
  },
  {
    slug: "tennessee",
    name: "Tennessee",
    abbr: "TN",
    filingFee: 300,
    annualReportFee: 300,
    annualFrequency: "Annual",
    agency: "Tennessee Secretary of State (TNSOS)",
    processingDays: "Instant online",
    personalIncomeTaxNote: "0% state personal income tax, but high minimum $300 annual report and state franchise/excise taxes.",
    highlights: [
      "Minimum filing fee is $300 ($50 per member, minimum $300).",
      "Minimum Annual Report fee is also $300.",
      "LLCs in Tennessee are subject to state Franchise & Excise taxes unless qualifying for FONCE exemptions.",
    ],
    faqs: [
      {
        q: "Why is a Tennessee LLC $300 minimum?",
        a: "Tennessee charges $50 per LLC member with a statutory minimum of $300 for both formation and the annual report.",
      },
    ],
  },
  {
    slug: "massachusetts",
    name: "Massachusetts",
    abbr: "MA",
    filingFee: 500,
    annualReportFee: 500,
    annualFrequency: "Annual",
    agency: "Massachusetts Secretary of the Commonwealth",
    processingDays: "1–2 business days online",
    personalIncomeTaxNote: "Flat 5% state income tax (+ 4% surtax above $1M).",
    highlights: [
      "Highest standard LLC fees in the US: $500 Certificate of Organization ($520 online).",
      "$500 Annual Report fee every year ($520 online).",
      "Early-stage solo side hustles often wait until liability risk or revenue justifies the $500/yr fixed fee.",
    ],
    faqs: [
      {
        q: "How much does an LLC cost in Massachusetts?",
        a: "Massachusetts charges $500 ($520 online) to form an LLC and $500 every year for the Annual Report.",
      },
    ],
  },
];

export interface SCorpComparisonResult {
  netProfit: number;
  llcSelfEmploymentTax: number;
  sCorpReasonableSalary: number;
  sCorpDistributions: number;
  sCorpPayrollTax: number;
  estimatedSCorpComplianceCost: number;
  netAnnualSavingsWithSCorp: number;
  recommendSCorp: boolean;
}

export function calculateSCorpVsLlcSavings(
  annualNetProfit: number,
  reasonableSalaryPct = 50,
  annualSCorpOverhead = 2200
): SCorpComparisonResult {
  const profit = Math.max(0, annualNetProfit);
  // Single-member LLC pays 15.3% on 92.35% of net profit (capped simplified model at SS cap)
  const seBase = profit * 0.9235;
  const ssTax = Math.min(seBase, 184_500) * 0.124;
  const medTax = seBase * 0.029;
  const llcSelfEmploymentTax = ssTax + medTax;

  const pct = Math.max(30, Math.min(80, reasonableSalaryPct)) / 100;
  const sCorpReasonableSalary = Math.min(profit, profit * pct);
  const sCorpDistributions = Math.max(0, profit - sCorpReasonableSalary);

  // S-Corp pays 15.3% FICA (employer + employee) ONLY on the W-2 reasonable salary
  const sCorpSsTax = Math.min(sCorpReasonableSalary, 184_500) * 0.124;
  const sCorpMedTax = sCorpReasonableSalary * 0.029;
  const sCorpPayrollTax = sCorpSsTax + sCorpMedTax;

  const grossTaxSavings = Math.max(0, llcSelfEmploymentTax - sCorpPayrollTax);
  const netAnnualSavingsWithSCorp = grossTaxSavings - annualSCorpOverhead;

  return {
    netProfit: profit,
    llcSelfEmploymentTax,
    sCorpReasonableSalary,
    sCorpDistributions,
    sCorpPayrollTax,
    estimatedSCorpComplianceCost: annualSCorpOverhead,
    netAnnualSavingsWithSCorp,
    recommendSCorp: netAnnualSavingsWithSCorp > 1500 && profit >= 65000,
  };
}
