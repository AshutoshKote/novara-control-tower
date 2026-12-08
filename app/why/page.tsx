import AskBar from "@/components/AskBar";
import Narrative from "@/components/Narrative";
import Waterfall from "@/components/Waterfall";
import { drivers, linkedEvent, whyHeadline } from "@/lib/data";

export default async function WhyPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const question = q && q.trim() ? q : "Why?";
  const facts = `NZ Fresh Produce margin fell 2.1 points from 26.4% (Q3 average) to 24.3% (October 2026). Drivers: spoilage -1.4 points, linked to a cold-chain failure at the Auckland DC in the week of 14 October; supplier cost -0.5 points, the main berry supplier raised unit cost 8% from 1 October; promotion mix -0.2 points. Spoilage is two-thirds of the drop.`;

  return (
    <>
      <h1 style={{ margin: 0, fontSize: 22, fontWeight: 600 }}>NZ Fresh Produce margin</h1>
      <div className="bubble">{question}</div>
      <article className="card" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <Narrative topic="why" fallback={whyHeadline} facts={facts} />
        <div className="split" style={{ gap: 24 }}>
          <Waterfall />
          <div style={{ flex: "2 1 280px", minWidth: 0, border: "1px solid var(--warn-line)", background: "#fff8f2", borderRadius: 12, padding: 18, display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "var(--warn)" }}>Linked operational event</div>
            <div style={{ fontSize: 16, fontWeight: 600 }}>{linkedEvent.title}</div>
            <div style={{ fontSize: 13, lineHeight: 1.55, color: "var(--soft)" }}>{linkedEvent.body}</div>
            <div className="muted">{linkedEvent.source}</div>
          </div>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table className="drivers">
            <thead>
              <tr><th scope="col">Driver</th><th scope="col">Impact</th><th scope="col">Evidence</th><th scope="col">Source</th></tr>
            </thead>
            <tbody>
              {drivers.map((d) => (
                <tr key={d.name}>
                  <td style={{ fontWeight: 600 }}>{d.name}</td>
                  <td style={{ color: "var(--warn)", fontWeight: 600 }}>{d.impact.toFixed(1).replace("-", "−")} pts</td>
                  <td>{d.evidence}</td>
                  <td>{d.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <AskBar
          label="Ask a follow-up"
          placeholder="Ask a follow-up…"
          chipsLabel="Ask next"
          chips={[
            { label: "What are my NZ managers saying?", href: "/escalations", primary: true },
            { label: "Which Auckland stores lost the most?", href: "/escalations" },
            { label: "Is the DC back to normal?", href: "/escalations" },
          ]}
        />
      </article>
    </>
  );
}
