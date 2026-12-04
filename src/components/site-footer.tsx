import Link from "next/link";
import { navLinks, profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="sec" style={{ paddingBottom: "3.5rem" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap", borderTop: "0.1875rem solid #121212", paddingTop: "1.75rem" }}>
        <Link
          href="/"
          className="mono"
          style={{ textDecoration: "none", fontWeight: 700, fontSize: "1.0625rem", background: "#FFD23F", border: "0.1875rem solid #121212", borderRadius: "0.75rem", padding: "0.25rem 0.75rem", transform: "rotate(-2deg)", display: "inline-block" }}
        >
          {profile.handle}
        </Link>
        <span className="mono" style={{ fontSize: "0.8125rem" }}>
          v6.0 · © 2026 {profile.name} · built in {profile.city}, IST
        </span>
        <nav aria-label="Footer" style={{ marginLeft: "auto", display: "flex", gap: "0.25rem", flexWrap: "wrap" }}>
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
