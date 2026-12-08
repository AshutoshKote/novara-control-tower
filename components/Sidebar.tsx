"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Morning brief", match: (p: string) => p === "/" },
  { href: "/answer", label: "Ask a question", match: (p: string) => p === "/answer" || p === "/why" || p === "/compare" },
  { href: "/escalations", label: "Escalations", match: (p: string) => p === "/escalations" },
];

export default function Sidebar() {
  const pathname = usePathname() ?? "/";
  return (
    <nav className="sidebar" aria-label="Main">
      <div className="brand">
        <div className="logo" aria-hidden="true">NV</div>
        <div className="brand-name">NOVARA</div>
      </div>
      <div className="tagline">Intelligence that moves FreshChoice forward · powered by Calibrax Grid</div>
      {links.map((l) => {
        const active = l.match(pathname);
        return (
          <Link key={l.href} href={l.href} className={`navlink${active ? " active" : ""}`} aria-current={active ? "page" : undefined}>
            {l.label}
          </Link>
        );
      })}
      <div className="note">Synthetic demo data. Shaped like FreshChoice SAP, POS, WMS and Teams.</div>
      <div className="signed">
        Signed in as James Whitfield (CEO)
        <br />
        Audit trail on · read-only access
      </div>
    </nav>
  );
}
