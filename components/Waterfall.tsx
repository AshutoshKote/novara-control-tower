import { answer, drivers } from "@/lib/data";

// Waterfall from the Q3 average to October, built from the driver rows so the bars always add up.
// A residual bar is always shown: it is what the named drivers do not explain (0.0 here).
export default function Waterfall() {
  const base = 22, top = 54, bottom = 230, pxPerPt = 40;
  const Y = (v: number) => bottom - (v - base) * pxPerPt;
  const bars: { label: string; from: number; to: number; kind: "total" | "neg" | "residual" | "end"; text: string }[] = [];
  let level = answer.compareValue;
  bars.push({ label: "Q3 average", from: base, to: level, kind: "total", text: `${level.toFixed(1)}%` });
  for (const d of drivers) {
    bars.push({ label: d.name, from: level + d.impact, to: level, kind: "neg", text: d.impact.toFixed(1).replace("-", "−") });
    level = Math.round((level + d.impact) * 10) / 10;
  }
  const residual = Math.round((answer.value - level) * 10) / 10;
  bars.push({ label: "Residual", from: level, to: level, kind: "residual", text: residual.toFixed(1).replace("-", "−") });
  bars.push({ label: "October", from: base, to: answer.value, kind: "end", text: `${answer.value.toFixed(1)}%` });
  const negFills = ["#c2550f", "#e08a4f", "#edb48a"];
  let n = 0;
  return (
    <figure style={{ margin: 0, flex: "3 1 480px", minWidth: 0, display: "flex", flexDirection: "column", gap: 8 }}>
      <svg viewBox="0 0 760 282" role="img" aria-label={`Waterfall: Q3 average ${answer.compareValue} percent, ${drivers.map((d) => `${d.name} ${d.impact} points`).join(", ")}, residual ${residual} points, October ${answer.value} percent`} style={{ width: "100%", height: "auto" }}>
        {bars.map((b, i) => {
          const x = 40 + i * 124;
          const y = Y(b.to);
          const h = Math.max(Y(b.from) - y, 3);
          const fill = b.kind === "total" ? "#9fb8a6" : b.kind === "end" ? "var(--chart-line)" : b.kind === "residual" ? "var(--chart-residual)" : negFills[n++ % 3];
          const next = bars[i + 1];
          return (
            <g key={b.label}>
              <rect x={x} y={y} width="84" height={h} rx="4" fill={fill} />
              {next && <line x1={x + 84} y1={b.kind === "neg" ? Y(b.from) : y} x2={x + 124} y2={b.kind === "neg" ? Y(b.from) : y} stroke="#9aa39a" strokeDasharray="3 3" />}
              <text x={x + 42} y={y - 10} textAnchor="middle" fontSize="14" fontWeight="700" fill={b.kind === "neg" ? "var(--warn)" : "var(--ink)"}>{b.text}</text>
              <text x={x + 42} y="250" textAnchor="middle" fontSize="12" fill="var(--soft)">{b.label}</text>
            </g>
          );
        })}
        <line x1="30" y1={bottom} x2="750" y2={bottom} stroke="var(--chart-axis)" />
        <text x="30" y="274" fontSize="11.5" fill="var(--muted)">Gross margin %, axis starts at 22%</text>
      </svg>
      <figcaption className="muted">Named drivers fully explain the −2.1 pts change — residual {residual.toFixed(1).replace("-", "−")} · Novara Supply</figcaption>
    </figure>
  );
}
