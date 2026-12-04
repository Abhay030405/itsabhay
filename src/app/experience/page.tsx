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
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
    </svg>
  );
}

const ctaBtn: CSSProperties = {
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: 10,
  fontWeight: 700,
  fontSize: 19,
  color: "#121212",
  border: "3px solid #121212",
  borderRadius: 14,
  padding: "16px 24px",
  boxShadow: "5px 5px 0 #121212",
};

export default function ExperiencePage() {
  return (
    <div style={{ background: "#FFFCF2", color: "#121212", overflowX: "clip" }}>
      {/* ── intro ── */}
      <section aria-labelledby="exp-h" className="sec" style={{ paddingTop: 72, paddingBottom: 120 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, flexWrap: "wrap" }}>
          <Link
            className="btn mono"
            href="/#experience"
            style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, minHeight: 48, padding: "0 18px", background: "#fff", border: "3px solid #121212", borderRadius: 12, fontWeight: 700, fontSize: 15, boxShadow: "4px 4px 0 #121212" }}
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
            cd ..
          </Link>
          <span className="mono" style={{ fontSize: 13, color: "#4A4A4A" }}>
            ~/abhay/career · 4 commits · branch main
          </span>
        </div>

        <Reveal>
          <div className="exp-intro-row" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 40, flexWrap: "wrap" }}>
            <div>
              <span className="tag">{"// experience — the long version"}</span>
              <h1 id="exp-h" className="h2">
                git log
                <span className="us" style={{ background: "#FF7AB6" }}>
                  --all
                </span>
              </h1>
            </div>
            <p style={{ margin: 0, maxWidth: 470, fontSize: 20, lineHeight: 1.55 }}>
              What I actually did at each stop: the systems I owned, the numbers that moved, what shipped and what it taught me. Check out any
              commit on the graph to read its full diff.
            </p>
          </div>
        </Reveal>

        <Reveal stagger>
          <div className="exp-stats" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(250px,100%),1fr))", gap: 40 }}>
            {stats.map((s) => (
              <div key={s.k} data-reveal>
                <div
                  className="lift"
                  style={
                    {
                      "--r": `${s.r}deg`,
                      background: s.bg,
                      color: s.fg,
                      border: "3px solid #121212",
                      borderRadius: 22,
                      boxShadow: "6px 6px 0 #121212",
                      padding: "28px 30px 30px",
                      height: "100%",
                    } as CSSProperties
                  }
                >
                  <span className="mono" style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".04em" }}>
                    {s.k}
                  </span>
                  <b style={{ display: "block", fontSize: "clamp(56px,5vw,76px)", letterSpacing: "-.05em", lineHeight: 1, margin: "12px 0 10px" }}>{s.v}</b>
                  <span style={{ fontSize: 16, lineHeight: 1.4 }}>{s.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </Reveal>

        <div
          style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap", marginTop: 56, padding: "26px 30px", background: "#fff", border: "3px solid #121212", borderRadius: 18, boxShadow: "6px 6px 0 #121212" }}
        >
          <span className="mono" style={{ fontSize: 14, fontWeight: 700 }}>
            <span style={{ color: "#2F47D9" }}>$</span> curl -O abhay.si/resume.pdf
          </span>
          <span style={{ fontSize: 17, color: "#2E2E2E" }}>Same story, one page, recruiter-friendly. Updated Dec 2026.</span>
          <a
            className="btn"
            href={profile.resume.href}
            download
            style={{ marginLeft: "auto", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 700, fontSize: 18, background: "#7CE0B3", border: "3px solid #121212", borderRadius: 14, padding: "14px 22px", boxShadow: "4px 4px 0 #121212" }}
          >
            <DownloadIcon />
            {profile.resume.label}
          </a>
        </div>
      </section>

      <CareerExplorer />

      {/* ── closing CTA ── */}
      <section id="resume" aria-labelledby="cta-h" className="sec exp-cta-sec" style={{ paddingBottom: 110 }}>
        <Reveal>
          <div className="win" style={{ boxShadow: "10px 10px 0 #121212" }}>
            <div className="bar" style={{ background: "#FFD23F" }}>
              <span className="dot" style={{ background: "#FF7AB6" }} />
              <span className="dot" style={{ background: "#fff" }} />
              <span className="dot" style={{ background: "#7CE0B3" }} />
              <span style={{ flex: 1, textAlign: "center" }}>~/resume — zsh</span>
            </div>
            <div className="exp-cta-body" style={{ background: "#2F47D9", color: "#fff", display: "flex", gap: 56, flexWrap: "wrap", alignItems: "center" }}>
              <div style={{ flex: "2 1 520px", minWidth: 0 }}>
                <span className="mono" style={{ display: "inline-block", fontSize: 14, fontWeight: 700, background: "#FFD23F", color: "#121212", border: "2px solid #121212", borderRadius: 8, padding: "5px 12px" }}>
                  {"// git push origin next-role"}
                </span>
                <h2 id="cta-h" style={{ margin: "26px 0 0", fontSize: "clamp(44px,5.4vw,88px)", lineHeight: 0.95, letterSpacing: "-.045em", maxWidth: "15ch" }}>
                  Next commit could be on your main branch.
                </h2>
                <p style={{ margin: "26px 0 0", fontSize: 20, lineHeight: 1.55, maxWidth: "52ch" }}>
                  Available for full-time roles from Jan 2027 — Bengaluru or remote, IST friendly. I reply within 24 hours.
                </p>
              </div>
              <div style={{ flex: "1 1 320px", minWidth: 0, display: "flex", flexDirection: "column", gap: 18, alignItems: "flex-start" }}>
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
