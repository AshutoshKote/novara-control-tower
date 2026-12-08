"use client";

import { useEffect, useState } from "react";

// Shows the pre-written narrative at once, then swaps in a Claude-written one if the
// API route answers within the timeout. The numbers are passed in, never generated.
export default function Narrative({ topic, fallback, facts }: { topic: string; fallback: string; facts: string }) {
  const [text, setText] = useState(fallback);
  const [byClaude, setByClaude] = useState(false);

  useEffect(() => {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 6000);
    fetch("/api/narrative", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic, facts }),
      signal: ctrl.signal,
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d && typeof d.text === "string" && d.text.length > 40) {
          setText(d.text);
          setByClaude(true);
        }
      })
      .catch(() => {})
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      ctrl.abort();
    };
  }, [topic, facts]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <p className="narr">{text}</p>
      <div className="muted">{byClaude ? "Narrative written by Claude from verified figures" : "Narrative · figures from the Business Context Protocol"}</div>
    </div>
  );
}
