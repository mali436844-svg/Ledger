export interface AiToolOption {
  id: string;
  category:
    | "AI Assistant"
    | "Coding Copilot"
    | "Workflow Automation"
    | "Meetings & Notes"
    | "Voice & Video"
    | "Design & Docs";
  standardName: string;
  standardMonthlyPerSeat: number;
  leanName: string;
  leanMonthlyPerSeat: number;
  hoursSavedPerSeatMonth: number;
}

export const AI_STACK_CATALOG: AiToolOption[] = [
  {
    id: "assistant",
    category: "AI Assistant",
    standardName: "ChatGPT Team / Claude Pro ($25/seat)",
    standardMonthlyPerSeat: 25,
    leanName: "Free Tier + Pay-as-you-go API ($6/seat)",
    leanMonthlyPerSeat: 6,
    hoursSavedPerSeatMonth: 12,
  },
  {
    id: "coding",
    category: "Coding Copilot",
    standardName: "Cursor Pro / Claude Code ($20/seat)",
    standardMonthlyPerSeat: 20,
    leanName: "GitHub Copilot / Gemini Free Tier ($10/seat)",
    leanMonthlyPerSeat: 10,
    hoursSavedPerSeatMonth: 18,
  },
  {
    id: "automation",
    category: "Workflow Automation",
    standardName: "Zapier Pro / Make Team ($49/mo)",
    standardMonthlyPerSeat: 49,
    leanName: "Self-Hosted n8n on VPS ($12/mo)",
    leanMonthlyPerSeat: 12,
    hoursSavedPerSeatMonth: 10,
  },
  {
    id: "meetings",
    category: "Meetings & Notes",
    standardName: "Otter Business / Fireflies Pro ($19/seat)",
    standardMonthlyPerSeat: 19,
    leanName: "Google Meet / Built-in Notes ($0/seat)",
    leanMonthlyPerSeat: 0,
    hoursSavedPerSeatMonth: 6,
  },
  {
    id: "media",
    category: "Voice & Video",
    standardName: "HeyGen + ElevenLabs Starter ($49/mo)",
    standardMonthlyPerSeat: 49,
    leanName: "Usage-Based Clips Only ($15/mo)",
    leanMonthlyPerSeat: 15,
    hoursSavedPerSeatMonth: 8,
  },
  {
    id: "design",
    category: "Design & Docs",
    standardName: "Figma Pro + Notion AI ($25/seat)",
    standardMonthlyPerSeat: 25,
    leanName: "Starter Free Plans ($0/seat)",
    leanMonthlyPerSeat: 0,
    hoursSavedPerSeatMonth: 7,
  },
];

export interface AiStackResult {
  standardMonthlyTotal: number;
  leanMonthlyTotal: number;
  monthlySavings: number;
  annualSavings: number;
  totalHoursSavedMonthly: number;
  estimatedValueOfTime: number;
}

export function calculateAiStackCost(params: {
  selectedIds: string[];
  teamSeats: number;
  hourlyValue: number;
  annualBillingDiscountPct: number;
}): AiStackResult {
  const seats = Math.max(1, Math.round(params.teamSeats));
  const hourly = Math.max(0, params.hourlyValue);
  const discountFactor =
    1 - Math.max(0, Math.min(40, params.annualBillingDiscountPct)) / 100;

  let standardMonthlyTotal = 0;
  let leanMonthlyTotal = 0;
  let totalHoursSavedMonthly = 0;

  for (const item of AI_STACK_CATALOG) {
    if (!params.selectedIds.includes(item.id)) continue;
    const isFlatOrgTool =
      item.id === "automation" || item.id === "media";
    const multiplier = isFlatOrgTool ? 1 : seats;
    standardMonthlyTotal += item.standardMonthlyPerSeat * multiplier * discountFactor;
    leanMonthlyTotal += item.leanMonthlyPerSeat * multiplier;
    totalHoursSavedMonthly += item.hoursSavedPerSeatMonth * seats;
  }

  const monthlySavings = Math.max(0, standardMonthlyTotal - leanMonthlyTotal);
  const annualSavings = monthlySavings * 12;
  const estimatedValueOfTime = totalHoursSavedMonthly * hourly;

  return {
    standardMonthlyTotal,
    leanMonthlyTotal,
    monthlySavings,
    annualSavings,
    totalHoursSavedMonthly,
    estimatedValueOfTime,
  };
}
