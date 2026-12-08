import Link from "next/link";
import AskBar from "@/components/AskBar";
import { asOfLabel, kpis, flags, brief, demoQuestion } from "@/lib/data";

export const dynamic = "force-dynamic";

export default function MorningBrief() {
  const asOf = asOfLabel();
  return (
    <>
      <header style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div className="muted" style={{ fontSize: 13 }}>{asOf}</div>
        <h1 style={{ margin: 0, fontSize: 34, fontWeight: 600, letterSpacing: "-0.01em" }}>Good morning, James</h1>
      </header>

      <AskBar
        chips={[
          { label: demoQuestion, href: "/answer" },
          { label: "Which market is behind plan this month?", href: "/compare" },
          { label: "Top issues my regional managers raised this week", href: "/escalations" },
        ]}
      />

      <section aria-labelledby="kpi-h" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <h2 id="kpi-h" className="h2">Group performance · October 2026</h2>
        <div className="kpis">
          {kpis.map((k) => (
            <div className="tile" key={k.label}>
              <div className="muted">{k.label}</div>
              <div className="tile-value">{k.value}</div>
              <div className={`tone-${k.tone}`}>{k.delta}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="split">
        <section aria-labelledby="flag-h" style={{ flex: "3 1 520px", minWidth: 0, display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <h2 id="flag-h" className="h2">Flagged for you</h2>
            <div className="muted">Novara Insights · ranked by margin impact</div>
          </div>
          {flags.map((f) => {
            const inner = (
              <>
                <div className={`badge ${f.tone}`}>{f.badge}</div>
                <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 4 }}>
                  <div style={{ fontSize: 16, fontWeight: 600 }}>{f.title}</div>
                  <div style={{ fontSize: 13, color: "var(--soft)", lineHeight: 1.5 }}>{f.body}</div>
                </div>
              </>
            );
            return "href" in f ? (
              <Link key={f.title} href={`${f.href}?q=${encodeURIComponent(demoQuestion)}`} className={`flag ${f.tone}`}>
                {inner}
                <div style={{ flex: "none", fontSize: 13, fontWeight: 600, color: "var(--brand)" }}>Investigate →</div>
              </Link>
            ) : (
              <div key={f.title} className={`flag ${f.tone}`}>{inner}</div>
            );
          })}
        </section>

        <section aria-labelledby="brief-h" className="brief" style={{ flex: "2 1 320px", minWidth: 0 }}>
          <h2 id="brief-h" className="h2">Your brief</h2>
          <p>{brief}</p>
          <div style={{ fontSize: 12, color: "#b9cfc0" }}>Novara Insights · figures from the Business Context Protocol</div>
          <Link
            href={`/answer?q=${encodeURIComponent(demoQuestion)}`}
            style={{ alignSelf: "flex-start", padding: "12px 16px", borderRadius: 10, background: "#fff", color: "var(--brand)", fontSize: 13, fontWeight: 600, textDecoration: "none" }}
          >
            Ask about NZ margin
          </Link>
        </section>
      </div>
    </>
  );
}
