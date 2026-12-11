import AskBar from "@/components/AskBar";
import Narrative from "@/components/Narrative";
import TrendChart from "@/components/TrendChart";
import SpeedStamp from "@/components/SpeedStamp";
import { answer, demoQuestion } from "@/lib/data";

export default async function AnswerPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const question = q && q.trim() ? q : demoQuestion;
  const facts = `NZ Fresh Produce gross margin was 24.3% in October 2026. The Q3 2026 average was 26.4%. Change: down 2.1 percentage points. This is the lowest in 18 months. The drop began in the week of 14 October. Spoilage is the largest driver.`;

  return (
    <div className="split" style={{ alignItems: "flex-start" }}>
      <div style={{ flex: "3 1 560px", minWidth: 0, display: "flex", flexDirection: "column", gap: 20 }}>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 600 }}>NZ Fresh Produce margin</h1>
        <div className="bubble">{question}</div>
        <SpeedStamp />
        <article className="card" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", gap: 32, flexWrap: "wrap", alignItems: "flex-end" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div className="muted">{answer.metricLabel}</div>
              <div className="bignum">{answer.value.toFixed(1)}%</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div className="muted">{answer.compareLabel}</div>
              <div className="display" style={{ fontSize: 28, fontWeight: 600, color: "var(--soft)" }}>{answer.compareValue.toFixed(1)}%</div>
            </div>
            <div className="delta">▼ {Math.abs(answer.deltaPts).toFixed(1)} pts</div>
          </div>
          <Narrative topic="answer" fallback={answer.narrative} facts={facts} />
          <TrendChart />
          <AskBar
            label="Ask a follow-up"
            placeholder="Ask a follow-up…"
            chipsLabel="Ask next"
            chips={[
              { label: "Why?", href: "/why", primary: true },
              { label: "What are my NZ managers saying?", href: "/escalations" },
              { label: "Compare with Australia", href: "/compare" },
            ]}
          />
        </article>
      </div>
      <aside className="card" aria-labelledby="how-h" style={{ flex: "1 1 300px", minWidth: 0, padding: 20 }}>
        <h2 id="how-h" className="h2" style={{ marginBottom: 4 }}>How this was calculated</h2>
        <div className="muted" style={{ paddingBottom: 12 }}>So you and finance see the same number</div>
        {answer.details.map((d) => (
          <div className="kv" key={d.k}>
            <div className="k">{d.k}</div>
            <div className="v">{d.v}</div>
          </div>
        ))}
        <details style={{ borderTop: "1px solid var(--line)", paddingTop: 12 }}>
          <summary style={{ fontSize: 13, fontWeight: 600, cursor: "pointer", minHeight: 24 }}>Show generated query</summary>
          <pre className="query">{answer.query}</pre>
        </details>
      </aside>
    </div>
  );
}
