import { marginTrend } from "@/lib/data";

// Monthly gross margin %, May 2025 – Oct 2026. Scale 23–27% so the drop reads clearly.
export default function TrendChart() {
  const x0 = 20, x1 = 590, top = 20, bottom = 180, lo = 23, hi = 27;
  const X = (i: number) => x0 + (i * (x1 - x0)) / (marginTrend.length - 1);
  const Y = (v: number) => bottom - ((v - lo) / (hi - lo)) * (bottom - top);
  const q3 = 26.4;
  const pts = marginTrend.map((v, i) => `${X(i)},${Y(v)}`).join(" ");
  const last = marginTrend.length - 1;
  return (
    <figure style={{ margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
      <svg viewBox="0 0 620 214" role="img" aria-label="Monthly gross margin, May 2025 to October 2026: steady near 26.4 percent, then a fall to 24.3 percent in October 2026" style={{ width: "100%", height: "auto" }}>
        <line x1={x0} y1={Y(q3)} x2="600" y2={Y(q3)} stroke="#9aa39a" strokeDasharray="4 4" />
        <text x="600" y={Y(q3) - 8} textAnchor="end" fontSize="12" fill="var(--muted)">Q3 avg 26.4%</text>
        <polyline fill="none" stroke="var(--chart-line)" strokeWidth="2.5" points={pts} />
        <circle cx={X(last)} cy={Y(marginTrend[last])} r="6" fill="var(--down)" />
        <text x={X(last) - 12} y={Y(marginTrend[last]) + 24} textAnchor="end" fontSize="13" fontWeight="600" fill="var(--warn)">24.3%</text>
        <line x1={x0} y1="192" x2="600" y2="192" stroke="var(--chart-axis)" />
        <text x={x0} y="210" fontSize="12" fill="var(--muted)">May 2025</text>
        <text x="600" y="210" textAnchor="end" fontSize="12" fill="var(--muted)">Oct 2026</text>
      </svg>
      <figcaption className="muted">Monthly gross margin %, NZ Fresh Produce</figcaption>
    </figure>
  );
}
