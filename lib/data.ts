// Synthetic demo data for the NOVARA pitch prototype.
// Every figure here is planted to match the PRD-lite (D2). Nothing is real FreshChoice data.

// Fixed to the morning after the October close, so "last month" always means October
// and the escalations window (14 Oct – 2 Nov) stays coherent.
export const asOf = "Monday 2 November 2026 · data as of 06:00 AEDT";

export const kpis = [
  { label: "Net sales", value: "US$201.4M", delta: "▲ 1.8% vs Sep", tone: "up" },
  { label: "Gross margin", value: "25.1%", delta: "▼ 0.4 pts vs Q3", tone: "down" },
  { label: "Spoilage", value: "2.9%", delta: "▲ 0.3 pts vs Q3", tone: "down" },
  { label: "DC fill rate", value: "96.2%", delta: "● steady", tone: "flat" },
  { label: "Online share", value: "9.4%", delta: "▲ 0.3 pts vs Sep", tone: "up" },
] as const;

export const flags = [
  {
    badge: "High impact",
    tone: "high",
    title: "NZ Fresh Produce margin down 2.1 pts vs Q3",
    body: "24.3% in October against a 26.4% Q3 average. Largest drop in 18 months.",
    href: "/answer",
  },
  {
    badge: "Positive",
    tone: "positive",
    title: "SG convenience sales up 6% vs September",
    body: "Strongest month for the format this year.",
  },
  {
    badge: "Watch",
    tone: "watch",
    title: "AU DC fill rate holding at 96%",
    body: "Within target; no action needed.",
  },
] as const;

export const brief =
  "Group sales grew 1.8% in October, led by Singapore convenience. Margin slipped 0.4 pts, almost all of it from NZ Fresh Produce, where spoilage rose sharply in the second half of the month. Online keeps climbing.";

export const demoQuestion =
  "How did our fresh produce margins perform in New Zealand last month versus the quarter before?";

// Monthly gross margin %, NZ Fresh Produce, May 2025 – Oct 2026 (18 months). Q3 2026 (Jul–Sep) averages 26.4.
export const marginTrend = [
  26.3, 26.5, 26.4, 26.2, 26.6, 26.4, 26.5, 26.3, 26.4, 26.6, 26.5, 26.3, 26.4, 26.5, 26.4, 26.3, 26.5, 24.3,
];

export const answer = {
  metricLabel: "Gross margin · Fresh Produce · NZ · Oct 2026",
  value: 24.3,
  compareLabel: "Q3 2026 average",
  compareValue: 26.4,
  deltaPts: -2.1,
  narrative:
    "Fresh Produce margin in New Zealand fell to 24.3% in October, 2.1 points below the Q3 average and the lowest in 18 months. The drop began in the week of 14 October. Spoilage is the largest driver.",
  details: [
    { k: "Metric", v: "Gross margin % · finance-approved definition, Business Context Protocol v1.2" },
    { k: "Definition", v: "(Revenue − COGS − shrink + supplier rebates) ÷ revenue" },
    { k: "Filters", v: "Market = NZ · Category = Fresh Produce · Oct 2026 vs average of Jul–Sep 2026" },
    { k: "Source", v: "SAP FI/CO margin extract · refreshed 06:00 AEDT" },
    { k: "Answered by", v: "Novara Finance (Data Synthesis agent) · audit ID 7F2-0931" },
  ],
  query: `SELECT period, gross_margin_pct
FROM bcp.metric_gross_margin
WHERE market = 'NZ'
  AND category = 'Fresh Produce'
  AND period IN ('2026-10', '2026-Q3');`,
};

// Cross-market comparison — Fresh Produce gross margin, October vs Q3 average.
// NZ is the only market behind; this is the destination for "which market is behind plan?".
export const markets = {
  caption: "Gross margin · Fresh Produce · October 2026 vs Q3 2026 average",
  lo: 23,
  hi: 28,
  rows: [
    { market: "New Zealand", oct: 24.3, q3: 26.4, verdict: "Behind", tone: "down" },
    { market: "Australia", oct: 25.6, q3: 25.7, verdict: "On track", tone: "flat" },
    { market: "Singapore", oct: 27.1, q3: 26.8, verdict: "Ahead", tone: "up" },
  ],
  headline:
    "New Zealand is the only market behind this month. Fresh Produce margin fell 2.1 points to 24.3%, while Australia held flat at 25.6% and Singapore improved to 27.1%. The group dip traces almost entirely to NZ.",
} as const;

export const drivers = [
  {
    name: "Spoilage",
    impact: -1.4,
    evidence: "Write-offs up after the Auckland DC cold-chain failure",
    source: "SAP write-offs · WMS",
  },
  {
    name: "Supplier cost",
    impact: -0.5,
    evidence: "Main berry supplier raised unit cost 8% from 1 October",
    source: "SAP MM · Salesforce",
  },
  { name: "Promo mix", impact: -0.2, evidence: "More sales on promotion than in Q3", source: "POS" },
];

export const whyHeadline =
  "Spoilage explains two-thirds of the drop. A cold-chain failure at the Auckland DC in the week of 14 October pushed write-offs up. A berry supplier price rise and a heavier promotion mix account for the rest.";

export const linkedEvent = {
  title: "Auckland DC cold-chain failure",
  body: "Week of 14 October · chillers offline about 9 hours · produce write-offs 2.1× normal for the next 3 weeks",
  source: "Source: warehouse system incident log",
};

export const escalationsSummary =
  "29 messages from NZ managers since 14 October fall into three themes. The top one matches the spoilage driver.";

export const themes = [
  {
    rank: 1,
    count: 14,
    title: "Produce quality and wastage, Auckland stores",
    matchesDriver: true,
    quotes: [
      {
        text: "Third delivery this week with soft berries and wilted greens. We're binning far more than usual.",
        meta: "Store manager, Auckland Central · Teams · 16 Oct",
      },
      {
        text: "Cold-chain alarm at the Auckland DC on the 14th. Chillers were down most of the night.",
        meta: "Regional ops lead, NZ North · Email · 15 Oct",
      },
    ],
  },
  {
    rank: 2,
    count: 9,
    title: "Late deliveries from the Auckland DC",
    matchesDriver: false,
    quotes: [
      {
        text: "Morning produce drop arrived after 10am again. Shelves were half-empty for the breakfast trade.",
        meta: "Store manager, North Shore · Teams · 21 Oct",
      },
      {
        text: "DC is re-routing chilled loads while units are repaired. Expect delays this week.",
        meta: "Logistics coordinator, NZ · Email · 17 Oct",
      },
    ],
  },
  {
    rank: 3,
    count: 6,
    title: "Weekend staffing gaps in fresh departments",
    matchesDriver: false,
    quotes: [
      {
        text: "Two produce staff short on Saturdays. Rotation and markdowns are slipping.",
        meta: "Store manager, Hamilton · Teams · 25 Oct",
      },
      {
        text: "Weekend cover in fresh is still a gap. We're relying on overtime to keep the department stocked.",
        meta: "Regional ops lead, NZ North · Email · 28 Oct",
      },
    ],
  },
];

// Routes a free-text question to a demo screen. Deterministic on purpose:
// the numbers always come from the data above, never from the LLM.
// Categories the demo has no data for. If a question names one, decline outright —
// the only category we hold is Fresh Produce, so answering anything else would invent a number.
const offCategory = /(dairy|milk|cheese|yogurt|yoghurt|meat|beef|pork|lamb|poultry|chicken|seafood|fish|bakery|bread|baked|deli|frozen|grocery|liquor|alcohol|wine|beer|beverage|household|pantry|pharmacy|cosmetic)/;

export function routeQuestion(q: string): "/answer" | "/why" | "/escalations" | "/compare" | null {
  const s = q.toLowerCase();
  if (offCategory.test(s)) return null;
  if (/(saying|escalat|manager|issue|complain|teams|email)/.test(s)) return "/escalations";
  if (/\bwhy\b|driver|cause|hit hardest|stores/.test(s)) return "/why";
  if (/(compare|comparison|behind plan|which market|across markets|cross.market|by market|australia|singapore)/.test(s)) return "/compare";
  if (/(margin|fresh produce|produce|new zealand|\bnz\b)/.test(s)) return "/answer";
  return null;
}
