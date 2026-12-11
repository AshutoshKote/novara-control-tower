"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { routeQuestion } from "@/lib/data";

type Chip = { label: string; href?: string; primary?: boolean };

export default function AskBar({
  label = "Ask anything about your business",
  placeholder = "e.g. How did fresh produce margins in NZ do last month?",
  chips = [],
  chipsLabel,
}: {
  label?: string;
  placeholder?: string;
  chips?: Chip[];
  chipsLabel?: string;
}) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [miss, setMiss] = useState<string | null>(null);

  function ask(text: string) {
    const t = text.trim();
    if (!t) return;
    const dest = routeQuestion(t);
    if (dest) {
      setMiss(null);
      router.push(`${dest}?q=${encodeURIComponent(t)}`);
    } else {
      setMiss(t);
    }
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        ask(q);
      }}
      style={{ display: "flex", flexDirection: "column", gap: 12 }}
    >
      <label htmlFor="ask" style={{ fontSize: 13, fontWeight: 600, color: "var(--soft)" }}>
        {label}
      </label>
      <div className="ask-row">
        <input id="ask" className="ask-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} autoComplete="off" />
        <button type="submit" className="btn">Ask</button>
      </div>
      {miss && (
        <div className="inline-msg" role="status">
          I don&apos;t have that data yet. In the proof of concept, on your SAP and POS data, I could.
          The closest I can answer now is NZ Fresh Produce margin, its drivers, and the Auckland cold-chain incident.
        </div>
      )}
      {chips.length > 0 && (
        <>
          {chipsLabel && <div style={{ fontSize: 12, fontWeight: 600, color: "var(--soft)" }}>{chipsLabel}</div>}
          <div className="chips">
            {chips.map((c) => (
              <button
                key={c.label}
                type="button"
                className={`chip${c.primary ? " primary" : ""}`}
                onClick={() => (c.href ? router.push(`${c.href}?q=${encodeURIComponent(c.label)}`) : ask(c.label))}
              >
                {c.label}
              </button>
            ))}
          </div>
        </>
      )}
    </form>
  );
}
