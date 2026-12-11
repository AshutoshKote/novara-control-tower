import AskBar from "@/components/AskBar";
import Narrative from "@/components/Narrative";
import Compare from "@/components/Compare";
import { markets } from "@/lib/data";

export default async function ComparePage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams;
  const question = q && q.trim() ? q : "Which market was behind plan last month?";
  const facts = `Fresh Produce gross margin, October 2026 vs Q3 2026 average. New Zealand: 24.3% vs 26.4%, down 2.1 points, behind. Australia: 25.6% vs 25.7%, flat, on track. Singapore: 27.1% vs 26.8%, up 0.3 points, ahead. New Zealand is the only market behind in October.`;

  return (
    <>
      <h1 style={{ margin: 0, fontSize: 22, fontWeight: 600 }}>Fresh Produce margin by market</h1>
      <div className="bubble">{question}</div>
      <article className="card" style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <Narrative topic="compare" fallback={markets.headline} facts={facts} />
        <Compare />
        <AskBar
          label="Ask a follow-up"
          placeholder="Ask a follow-up…"
          chipsLabel="Ask next"
          chips={[
            { label: "Why is NZ down?", href: "/why", primary: true },
            { label: "What are my NZ managers saying?", href: "/escalations" },
            { label: "Open the NZ margin detail", href: "/answer" },
          ]}
        />
      </article>
    </>
  );
}
