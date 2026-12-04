import Link from "next/link";
import { navLinks, profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="sec" style={{ paddingBottom: 56 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap", borderTop: "3px solid #121212", paddingTop: 28 }}>
        <Link
          href="/"
          className="mono"
          style={{ textDecoration: "none", fontWeight: 700, fontSize: 17, background: "#FFD23F", border: "3px solid #121212", borderRadius: 12, padding: "4px 12px", transform: "rotate(-2deg)", display: "inline-block" }}
        >
          {profile.handle}
        </Link>
        <span className="mono" style={{ fontSize: 13 }}>
          v6.0 · © 2026 {profile.name} · built in {profile.city}, IST
        </span>
        <nav aria-label="Footer" style={{ marginLeft: "auto", display: "flex", gap: 4, flexWrap: "wrap" }}>
          {navLinks.map((l) => (
            <Link key={l.href} className="navlink" href={l.href}>
              {l.label}
            </Link>
          ))}
          <a className="navlink" href="#top">
            cd ~
          </a>
        </nav>
      </div>
    </footer>
  );
}
