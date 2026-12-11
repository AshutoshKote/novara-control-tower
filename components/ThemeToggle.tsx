"use client";

import { useEffect, useState } from "react";

// Light/dark toggle, fixed top-right. The pre-paint script in layout sets data-theme
// from localStorage before hydration, so this only needs to read the current state.
export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    let t: "light" | "dark" = "light";
    try {
      const saved = localStorage.getItem("novara-theme");
      if (saved === "dark" || saved === "light") t = saved;
      else if (document.documentElement.getAttribute("data-theme") === "dark") t = "dark";
    } catch {}
    setTheme(t);
  }, []);

  function toggle() {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("novara-theme", next);
    } catch {}
  }

  return (
    <button type="button" onClick={toggle} className="theme-toggle" aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}>
      {theme === "dark" ? "☀ Light" : "☾ Dark"}
    </button>
  );
}
