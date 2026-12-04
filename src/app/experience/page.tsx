import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { profile } from "@/data/profile";
import { stats } from "@/data/experience";
import { Reveal } from "@/components/reveal";
import { CareerExplorer } from "@/components/experience/career-explorer";
import "@/styles/experience.css";

export const metadata: Metadata = {
  title: "Experience",
  alternates: { canonical: "/experience" },
  description:
    "What Abhay actually did at each stop: the systems owned, the numbers that moved, what shipped and what it taught him.",
};

function DownloadIcon() {
  return (
    <svg aria-hidden="true" width="1.25rem" height="1.25rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </svg>
  );
}

const ctaBtn: CSSProperties = {
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: "0.625rem",
  fontWeight: 700,
  fontSize: "1.1875rem",
  color: "#121212",
  border: "0.1875rem solid #121212",
  borderRadius: "0.875rem",
  padding: "1rem 1.5rem",
  boxShadow: "0.3125rem 0.3125rem 0 #121212",
};

export default function ExperiencePage() {
  return (
    <div style={{ background: "#FFFCF2", color: "#121212", overflowX: "clip" }}>
      {/* ── intro ── */}
      <section aria-labelledby="exp-h" className="sec" style={{ paddingTop: "4.5rem", paddingBottom: "7.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
          <Link
            className="btn mono"
            href="/#experience"
            style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.625rem", minHeight: "3rem", padding: "0 1.125rem", background: "#fff", border: "0.1875rem solid #121212", borderRadius: "0.75rem", fontWeight: 700, fontSize: "0.9375rem", boxShadow: "0.25rem 0.25rem 0 #121212" }}
          >
            <svg aria-hidden="true" width="1.125rem" height="1.125rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
            cd ..
          </Link>
          <span className="mono" style={{ fontSize: "0.8125rem", color: "#4A4A4A" }}>
            ~/abhay/career · 4 commits · branch main
          </span>
        </div>

        <Reveal>
          <div className="exp-intro-row" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "2.5rem", flexWrap: "wrap" }}>
            <div>
              <span className="tag">{"// experience — the long version"}</span>
              <h1 id="exp-h" className="h2">
                git log
                <span className="us" style={{ background: "#FF7AB6" }}>
                  --all
                </span>
              </h1>
            </div>
            <p style={{ margin: 0, maxWidth: "29.375rem", fontSize: "1.25rem", lineHeight: 1.55 }}>
              What I actually did at each stop: the systems I owned, the numbers that moved, what shipped and what it taught me. Check out any
              commit on the graph to read its full diff.
            </p>
          </div>
        </Reveal>

        <Reveal stagger>
          <div className="exp-stats" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(15.625rem,100%),1fr))", gap: "2.5rem" }}>
            {stats.map((s) => (
              <div key={s.k} data-reveal>
                <div
                  className="lift"
                  style={
                    {
                      "--r": `${s.r}deg`,
                      background: s.bg,
                      color: s.fg,
                      border: "0.1875rem solid #121212",
                      borderRadius: "1.375rem",
                      boxShadow: "0.375rem 0.375rem 0 #121212",
                      padding: "1.75rem 1.875rem 1.875rem",
                      height: "100%",
                    } as CSSProperties
                  }
                >
                  <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700, letterSpacing: ".04em" }}>
                    {s.k}
                  </span>
                  <b style={{ display: "block", fontSize: "clamp(3.5rem,5vw,4.75rem)", letterSpacing: "-.05em", lineHeight: 1, margin: "0.75rem 0 0.625rem" }}>{s.v}</b>
                  <span style={{ fontSize: "1rem", lineHeight: 1.4 }}>{s.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div
          style={{ display: "flex", alignItems: "center", gap: "1.25rem", flexWrap: "wrap", marginTop: "3.5rem", padding: "1.625rem 1.875rem", background: "#fff", border: "0.1875rem solid #121212", borderRadius: "1.125rem", boxShadow: "0.375rem 0.375rem 0 #121212" }}
        >
          <span className="mono" style={{ fontSize: "0.875rem", fontWeight: 700 }}>
            <span style={{ color: "#2F47D9" }}>$</span> curl -O abhay.si/resume.pdf
          </span>
          <span style={{ fontSize: "1.0625rem", color: "#2E2E2E" }}>Same story, one page, recruiter-friendly. Updated Dec 2026.</span>
          <a
            className="btn"
            href={profile.resume.href}
            download
            style={{ marginLeft: "auto", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.625rem", fontWeight: 700, fontSize: "1.125rem", background: "#7CE0B3", border: "0.1875rem solid #121212", borderRadius: "0.875rem", padding: "0.875rem 1.375rem", boxShadow: "0.25rem 0.25rem 0 #121212" }}
          >
            <DownloadIcon />
            {profile.resume.label}
          </a>
        </div>
      </section>

      <CareerExplorer />

      {/* ── closing CTA ── */}
      <section id="resume" aria-labelledby="cta-h" className="sec exp-cta-sec" style={{ paddingBottom: "6.875rem" }}>
        <Reveal>
          <div className="win" style={{ boxShadow: "0.625rem 0.625rem 0 #121212" }}>
            <div className="bar" style={{ background: "#FFD23F" }}>
              <span className="dot" style={{ background: "#FF7AB6" }} />
              <span className="dot" style={{ background: "#fff" }} />
              <span className="dot" style={{ background: "#7CE0B3" }} />
              <span style={{ flex: 1, textAlign: "center" }}>~/resume — zsh</span>
            </div>
            <div className="exp-cta-body" style={{ background: "#2F47D9", color: "#fff", display: "flex", gap: "3.5rem", flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ flex: "2 1 32.5rem", minWidth: 0 }}>
                <span className="mono" style={{ display: "inline-block", fontSize: "0.875rem", fontWeight: 700, background: "#FFD23F", color: "#121212", border: "0.125rem solid #121212", borderRadius: "0.5rem", padding: "0.3125rem 0.75rem" }}>
                  {"// git push origin next-role"}
                </span>
                <h2 id="cta-h" style={{ margin: "1.625rem 0 0", fontSize: "clamp(2.75rem,5.4vw,5.5rem)", lineHeight: 0.95, letterSpacing: "-.045em", maxWidth: "15ch" }}>
                  Next commit could be on your main branch.
                </h2>
                <p style={{ margin: "1.625rem 0 0", fontSize: "1.25rem", lineHeight: 1.55, maxWidth: "52ch" }}>
                  Available for full-time roles from Jan 2027 — Bengaluru or remote, IST friendly. I reply within 24 hours.
                </p>
              </div>
              <div style={{ flex: "1 1 20rem", minWidth: 0, display: "flex", flexDirection: "column", gap: "1.125rem", alignItems: "flex-start" }}>
                <a className="btn" href={profile.resume.href} download style={{ ...ctaBtn, background: "#7CE0B3" }}>
                  <DownloadIcon />
                  {profile.resume.label}
                </a>
                <a className="btn" href={`mailto:${profile.email}`} style={{ ...ctaBtn, background: "#FFD23F" }}>
                  $ mail {profile.email}
                </a>
                <Link className="btn" href="/#work" style={{ ...ctaBtn, background: "#fff" }}>
                  See the work →
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
