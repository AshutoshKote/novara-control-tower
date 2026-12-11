"use client";

import { useEffect, useState } from "react";

// Dramatizes the speed story: counts up to the answer time on load, then freezes.
// Purely presentational — the answer itself already rendered from verified data.
const TARGET = 2.3;

export default function SpeedStamp() {
  const [t, setT] = useState(TARGET);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const dur = 850;
    setT(0);
    const tick = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      setT(Math.round(TARGET * p * 10) / 10);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          padding: "6px 12px",
          borderRadius: 999,
          background: "var(--accent-tint)",
          color: "var(--accent)",
          fontSize: 13,
          fontWeight: 600,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        ⚡ Answered in {t.toFixed(1)}s
      </span>
      <span className="muted">vs 1–2 business days today</span>
    </div>
  );
}
