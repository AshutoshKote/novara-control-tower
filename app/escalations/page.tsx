import Link from "next/link";
import AskBar from "@/components/AskBar";
import { escalationsSummary, themes } from "@/lib/data";

export default async function EscalationsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const question = q && q.trim() ? q : "What are my NZ managers saying?";
  return (
    <>
      <h1 style={{ margin: 0, fontSize: 22, fontWeight: 600 }}>NZ Fresh Produce margin</h1>
      <div className="bubble">{question}</div>
      <div className="card" style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <p className="narr" style={{ fontSize: 16 }}>
          <strong>Your NZ teams flagged this before it reached the numbers.</strong> {escalationsSummary}
        </p>
        <div className="muted">Novara Operations · NZ Outlook and Teams channels · 14 Oct – 2 Nov 2026 · themes only, no individuals named</div>
      </div>
      <div className="themes">
        {themes.map((t) => (
          <section key={t.rank} className="card" aria-labelledby={`t${t.rank}`} style={{ padding: 20, display: "flex", flexDirection: "column", gap: 12, borderColor: t.matchesDriver ? "var(--warn-line)" : undefined }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              <div className={`badge ${t.matchesDriver ? "high" : "watch"}`}>#{t.rank} · {t.count} messages</div>
              {t.matchesDriver && <div style={{ fontSize: 12, color: "var(--warn)", fontWeight: 600 }}>Matches spoilage driver</div>}
            </div>
            <h2 id={`t${t.rank}`} style={{ margin: 0, fontSize: 17, fontWeight: 600, fontFamily: "Inter, sans-serif" }}>{t.title}</h2>
            {t.quotes.map((qt) => (
              <blockquote key={qt.meta} className="quote">
                “{qt.text}”<cite>{qt.meta}</cite>
              </blockquote>
            ))}
          </section>
        ))}
      </div>
      <div className="card">
        <AskBar
          label="Ask anything else about your business"
          chipsLabel="Ask next"
          chips={[
            { label: "Compare margin across markets", href: "/compare", primary: true },
            { label: "Show the NZ margin number", href: "/answer" },
            { label: "Why did margin fall?", href: "/why" },
          ]}
        />
      </div>
      <div className="close">
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div className="display" style={{ fontSize: 22, fontWeight: 600 }}>Number, cause and front-line view in 90 seconds</div>
          <div style={{ fontSize: 14, color: "#d3e2d8" }}>Today the same answer takes 1–2 business days and three people.</div>
        </div>
        <Link href="/" style={{ padding: "12px 18px", borderRadius: 10, background: "#fff", color: "var(--brand)", fontSize: 14, fontWeight: 600, textDecoration: "none" }}>
          Back to morning brief
        </Link>
      </div>
    </>
  );
}
