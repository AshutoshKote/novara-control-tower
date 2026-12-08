import { markets } from "@/lib/data";

// Fresh Produce margin by market, October vs Q3. Bar = October; the tick marks the Q3 average.
export default function Compare() {
  const { lo, hi, rows, caption } = markets;
  const pct = (v: number) => `${((v - lo) / (hi - lo)) * 100}%`;
  const fill = (tone: string) => (tone === "down" ? "var(--down)" : tone === "up" ? "var(--up)" : "#9fb8a6");

  return (
    <figure style={{ margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
      {rows.map((r) => {
        const delta = Math.round((r.oct - r.q3) * 10) / 10;
        return (
          <div key={r.market} style={{ display: "grid", gridTemplateColumns: "140px 1fr 120px", gap: 14, alignItems: "center" }}>
            <div style={{ fontSize: 14, fontWeight: 600, minWidth: 0 }}>{r.market}</div>
            <div style={{ position: "relative", height: 28, background: "#eef0ec", borderRadius: 6 }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: pct(r.oct), background: fill(r.tone), borderRadius: 6 }} />
              <div style={{ position: "absolute", left: pct(r.q3), top: -4, bottom: -4, width: 2, background: "#5b6370" }} title={`Q3 avg ${r.q3}%`} aria-hidden="true" />
              <div style={{ position: "absolute", right: 8, top: 0, bottom: 0, display: "flex", alignItems: "center", fontSize: 13, fontWeight: 700, color: "#fff" }}>{r.oct.toFixed(1)}%</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span className={`badge ${r.tone === "down" ? "high" : r.tone === "up" ? "positive" : "watch"}`}>{r.verdict}</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: r.tone === "down" ? "var(--down)" : r.tone === "up" ? "var(--up)" : "var(--muted)" }}>
                {delta > 0 ? "+" : ""}{delta.toFixed(1)}
              </span>
            </div>
          </div>
        );
      })}
      <figcaption className="muted">{caption} · vertical tick marks the Q3 average · Novara Finance</figcaption>
    </figure>
  );
}
