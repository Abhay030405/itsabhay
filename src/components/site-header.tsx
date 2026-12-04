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
    <header className="site-header" style={{ position: "sticky", top: 0, zIndex: 30, background: "#FFFCF2", borderBottom: "3px solid #121212" }}>
      <div className="sec flex items-center gap-[22px] h-[76px] lg:h-[74px]">
        <Link
          href="/"
          className="mono"
          style={{
            textDecoration: "none",
            fontWeight: 700,
            fontSize: 19,
            background: "#FFD23F",
            border: "3px solid #121212",
            borderRadius: 12,
            padding: "5px 14px",
            boxShadow: "3px 3px 0 #121212",
            transform: "rotate(-2deg)",
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span aria-hidden="true" style={{ width: 12, height: 12, background: "#121212", borderRadius: 3, display: "inline-block" }} />
          {profile.handle}
        </Link>

        <nav aria-label="Primary" className="hidden lg:flex" style={{ gap: 4, flexWrap: "wrap" }}>
          {navLinks.map((l) => (
            <Link key={l.href} className="navlink" href={l.href} aria-current={isActive(pathname, l.href) ? "page" : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>

        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
          <span
            className="mono hidden xl:inline-flex"
            style={{ alignItems: "center", gap: 8, fontSize: 12, fontWeight: 700, background: "#7CE0B3", border: "2px solid #121212", borderRadius: 999, padding: "6px 12px" }}
          >
            <span className="pulse" style={{ width: 9, height: 9, borderRadius: "50%", background: "#121212", display: "inline-block" }} />
            {profile.status}
          </span>
          <span className="mono hidden sm:inline" style={{ fontSize: 12, fontWeight: 700, border: "2px solid #121212", borderRadius: 999, padding: "6px 12px", background: "#fff" }}>
            {profile.cityCode}
          </span>
          <span
            className="mono"
            suppressHydrationWarning
            style={{ fontSize: 13, fontWeight: 700, background: "#2F47D9", color: "#fff", border: "2px solid #121212", borderRadius: 999, padding: "6px 14px", boxShadow: "2px 2px 0 #121212" }}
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
            style={{ width: 50, height: 50, placeItems: "center", background: "#121212", color: "#FFD23F", border: "3px solid #121212", borderRadius: 14, boxShadow: "3px 3px 0 #FF7AB6" }}
          >
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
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
              inset: 10,
              maxWidth: 480,
              zIndex: 50,
              background: "#FFD23F",
              border: "3px solid #121212",
              borderRadius: 24,
              boxShadow: "8px 8px 0 #121212",
              padding: "22px 24px 28px",
              display: "flex",
              flexDirection: "column",
              overflowY: "auto",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span className="mono" style={{ fontSize: 13, fontWeight: 700, background: "#121212", color: "#FFD23F", borderRadius: 8, padding: "5px 10px" }}>
                $ ls ~/abhay
              </span>
              <button
                ref={closeRef}
                className="btn"
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                style={{ width: 50, height: 50, display: "grid", placeItems: "center", background: "#fff", border: "3px solid #121212", borderRadius: 14, boxShadow: "3px 3px 0 #121212" }}
              >
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                  <path d="M5 5l14 14M19 5L5 19" />
                </svg>
              </button>
            </div>
            <nav aria-label="Mobile" style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 36 }}>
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
                    fontSize: 44,
                    letterSpacing: "-.04em",
                    lineHeight: 1.15,
                    padding: "6px 0",
                    borderBottom: "3px solid #121212",
                  }}
                >
                  {l.label}
                  <span className="mono" style={{ fontSize: 13, letterSpacing: 0 }}>
                    {l.n}
                  </span>
                </Link>
              ))}
            </nav>
            <div style={{ marginTop: "auto", paddingTop: 28, display: "flex", flexDirection: "column", gap: 12 }}>
              <a
                className="btn"
                href={profile.resume.href}
                download
                style={{ textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, fontWeight: 700, fontSize: 18, background: "#121212", color: "#FFFCF2", border: "3px solid #121212", borderRadius: 14, padding: 14, boxShadow: "4px 4px 0 #FF7AB6" }}
              >
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
                </svg>
                Résumé (PDF)
              </a>
              <span
                className="mono"
                style={{ display: "inline-flex", alignSelf: "flex-start", alignItems: "center", gap: 8, fontSize: 12, fontWeight: 700, background: "#7CE0B3", border: "2px solid #121212", borderRadius: 999, padding: "6px 12px" }}
              >
                <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#121212" }} />
                {profile.status}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
