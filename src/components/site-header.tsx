"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Lenis from "lenis";
import { navLinks, profile } from "@/data/profile";
import { useIstClock } from "@/hooks/use-ist-clock";
import { ScrollProgress } from "@/components/scroll-progress";

function isActive(pathname: string, href: string) {
  if (href.startsWith("/#") || href.endsWith(".pdf")) return false;
  return pathname === href || pathname.startsWith(href + "/");
}

export function SiteHeader() {
  const pathname = usePathname();
  const clock = useIstClock();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const openRef = useRef<HTMLButtonElement>(null);

  // Every menu link closes the menu on click; here: lock scroll, focus, Escape while open.
  useEffect(() => {
    if (!open) return;
    const opener = openRef.current;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const lenis = Lenis.get(document.documentElement);
    lenis?.stop();
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      lenis?.start();
      window.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [open]);

  return (
    <header className="site-header" style={{ position: "sticky", top: 0, zIndex: 30, background: "#FFFCF2", borderBottom: "0.1875rem solid #121212" }}>
      <div className="sec flex items-center gap-[1.375rem] h-[4.75rem] lg:h-[4.625rem]">
        <Link
          href="/"
          className="mono"
          style={{
            textDecoration: "none",
            fontWeight: 700,
            fontSize: "1.1875rem",
            background: "#FFD23F",
            border: "0.1875rem solid #121212",
            borderRadius: "0.75rem",
            padding: "0.3125rem 0.875rem",
            boxShadow: "0.1875rem 0.1875rem 0 #121212",
            transform: "rotate(-2deg)",
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
          }}
        >
          <span aria-hidden="true" style={{ width: "0.75rem", height: "0.75rem", background: "#121212", borderRadius: "0.1875rem", display: "inline-block" }} />
          {profile.handle}
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex" style={{ gap: "0.25rem", flexWrap: "wrap" }}>
          {navLinks.map((l) => (
            <Link key={l.href} className="navlink" href={l.href} aria-current={isActive(pathname, l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "0.75rem" }}>
          <span
            className="mono hidden xl:inline-flex"
            style={{ alignItems: "center", gap: "0.5rem", fontSize: "0.75rem", fontWeight: 700, background: "#7CE0B3", border: "0.125rem solid #121212", borderRadius: "62.4375rem", padding: "0.375rem 0.75rem" }}
          >
            <span className="pulse" style={{ width: "0.5625rem", height: "0.5625rem", borderRadius: "50%", background: "#121212", display: "inline-block" }} />
            {profile.status}
          </span>
          <span className="mono hidden sm:inline" style={{ fontSize: "0.75rem", fontWeight: 700, border: "0.125rem solid #121212", borderRadius: "62.4375rem", padding: "0.375rem 0.75rem", background: "#fff" }}>
            {profile.cityCode}
          </span>
          <span
            className="mono"
            suppressHydrationWarning
            style={{ fontSize: "0.8125rem", fontWeight: 700, background: "#2F47D9", color: "#fff", border: "0.125rem solid #121212", borderRadius: "62.4375rem", padding: "0.375rem 0.875rem", boxShadow: "0.125rem 0.125rem 0 #121212" }}
          >
            {clock}
          </span>
          <button
            ref={openRef}
            className="btn grid lg:hidden"
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
            style={{ width: "3.125rem", height: "3.125rem", placeItems: "center", background: "#121212", color: "#FFD23F", border: "0.1875rem solid #121212", borderRadius: "0.875rem", boxShadow: "0.1875rem 0.1875rem 0 #FF7AB6" }}
          >
            <svg aria-hidden="true" width="1.5rem" height="1.5rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h10" />
            </svg>
          </button>
        </div>
      </div>

      <ScrollProgress />
      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -24, rotate: -2, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16, rotate: 1.5, scale: 0.97 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            className="lg:hidden"
            style={{
              position: "fixed",
              inset: "0.625rem",
              maxWidth: "30rem",
              zIndex: 50,
              background: "#FFD23F",
              border: "0.1875rem solid #121212",
              borderRadius: "1.5rem",
              boxShadow: "0.5rem 0.5rem 0 #121212",
              padding: "1.375rem 1.5rem 1.75rem",
              display: "flex",
              flexDirection: "column",
              overflowY: "auto",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="mono" style={{ fontSize: "0.8125rem", fontWeight: 700, background: "#121212", color: "#FFD23F", borderRadius: "0.5rem", padding: "0.3125rem 0.625rem" }}>
                $ ls ~/abhay
              </span>
              <button
                ref={closeRef}
                className="btn"
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                style={{ width: "3.125rem", height: "3.125rem", display: "grid", placeItems: "center", background: "#fff", border: "0.1875rem solid #121212", borderRadius: "0.875rem", boxShadow: "0.1875rem 0.1875rem 0 #121212" }}
              >
                <svg aria-hidden="true" width="1.375rem" height="1.375rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                  <path d="M5 5l14 14M19 5L5 19" />
                </svg>
              </button>
            </div>
            <nav aria-label="Mobile" style={{ display: "flex", flexDirection: "column", gap: "0.25rem", marginTop: "2.25rem" }}>
              {[{ label: "Home", href: "/", n: "00" }, ...navLinks.filter((l) => !l.href.endsWith(".pdf"))].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(pathname, l.href) ? "page" : undefined}
                  style={{
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontWeight: 700,
                    fontSize: "2.75rem",
                    letterSpacing: "-.04em",
                    lineHeight: 1.15,
                    padding: "0.375rem 0",
                    borderBottom: "0.1875rem solid #121212",
                  }}
                >
                  {l.label}
                  <span className="mono" style={{ fontSize: "0.8125rem", letterSpacing: 0 }}>
                    {l.n}
                  </span>
                </Link>
              ))}
            </nav>
            <div style={{ marginTop: "auto", paddingTop: "1.75rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <a
                className="btn"
                href={profile.resume.href}
                download
                style={{ textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.625rem", fontWeight: 700, fontSize: "1.125rem", background: "#121212", color: "#FFFCF2", border: "0.1875rem solid #121212", borderRadius: "0.875rem", padding: "0.875rem", boxShadow: "0.25rem 0.25rem 0 #FF7AB6" }}
              >
                <svg aria-hidden="true" width="1.125rem" height="1.125rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                </svg>
                Résumé (PDF)
              </a>
              <span
                className="mono"
                style={{ display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: "0.5rem", fontSize: "0.75rem", fontWeight: 700, background: "#7CE0B3", border: "0.125rem solid #121212", borderRadius: "62.4375rem", padding: "0.375rem 0.75rem" }}
              >
                <span style={{ width: "0.625rem", height: "0.625rem", borderRadius: "50%", background: "#121212" }} />
                {profile.status}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
