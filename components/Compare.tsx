import { markets } from "@/lib/data";

// Fresh Produce margin by market, October vs Q3. Bar = October; the tick marks the Q3 average.
export default function Compare() {
  const { lo, hi, rows, caption } = markets;
  const pct = (v: number) => `${((v - lo) / (hi - lo)) * 100}%`;
  const fill = (tone: string) => (tone === "down" ? "var(--down)" : tone === "up" ? "var(--up)" : "#9fb8a6");
  const toneColor = (tone: string) => (tone === "down" ? "var(--down)" : tone === "up" ? "var(--up)" : "var(--muted)");

  return (
    <figure style={{ margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
      {rows.map((r) => {
        const delta = Math.round((r.oct - r.q3) * 10) / 10;
        const deltaText = `${delta > 0 ? "+" : delta < 0 ? "−" : ""}${Math.abs(delta).toFixed(1)}`;
        return (
          <div key={r.market} style={{ display: "grid", gridTemplateColumns: "140px 1fr 180px", gap: 14, alignItems: "center" }}>
            <div style={{ fontSize: 14, fontWeight: 600, minWidth: 0 }}>{r.market}</div>
            <div style={{ position: "relative", height: 28, background: "var(--chart-track)", borderRadius: 6 }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: pct(r.oct), background: fill(r.tone), borderRadius: 6 }} />
              <div style={{ position: "absolute", left: pct(r.q3), top: -4, bottom: -4, width: 2, background: "var(--muted)" }} title={`Q3 avg ${r.q3}%`} aria-hidden="true" />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, minWidth: 0 }}>
              <span style={{ fontSize: 15, fontWeight: 700, color: "var(--ink)", fontVariantNumeric: "tabular-nums" }}>{r.oct.toFixed(1)}%</span>
              <span className={`badge ${r.tone === "down" ? "high" : r.tone === "up" ? "positive" : "watch"}`}>{r.verdict}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: toneColor(r.tone), fontVariantNumeric: "tabular-nums" }}>{deltaText}</span>
            </div>
          </div>
        );
      })}
      <figcaption className="muted">{caption} · vertical tick marks the Q3 average · Novara Finance</figcaption>
    </figure>
  );
}
