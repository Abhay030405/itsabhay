"use client";

import type { CSSProperties } from "react";
import { useCopy } from "@/hooks/use-copy";
import { profile } from "@/data/profile";
import { Bar, CodeIcon, CopyIcon, DownloadIcon, Grin } from "./ui";

const bigBtn = (bg: string): CSSProperties => ({
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: 10,
  fontWeight: 700,
  fontSize: 18,
  background: bg,
  color: "#121212",
  border: "3px solid #121212",
  borderRadius: 14,
  padding: "14px 22px",
  boxShadow: "5px 5px 0 #121212",
});
const social = (bg: string): CSSProperties => ({
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  minHeight: 48,
  fontWeight: 700,
  background: bg,
  color: "#121212",
  border: "3px solid #121212",
  borderRadius: 999,
  padding: "0 18px",
  boxShadow: "4px 4px 0 #121212",
});
const round = (bg: string): CSSProperties => ({ width: 52, height: 52, display: "grid", placeItems: "center", background: bg, color: "#121212", border: "3px solid #121212", borderRadius: "50%", boxShadow: "3px 3px 0 #121212" });

export function Contact() {
  const { copied, copy } = useCopy();
  const { email, links, resume } = profile;

  return (
    <div id="contact">
      <section aria-labelledby="contact-h" className="sec hidden lg:block" style={{ paddingTop: 190, paddingBottom: 96 }}>
        <div style={{ position: "relative" }}>
          <div className="win" style={{ boxShadow: "10px 10px 0 #121212" }}>
            <Bar bg="#FFD23F" dots={["#FF7AB6", "#fff", "#7CE0B3"]} title="~/contact — zsh" />
            <div style={{ background: "#2F47D9", color: "#fff", padding: "80px 72px 72px" }}>
              <span className="mono" style={{ display: "inline-block", fontSize: 14, fontWeight: 700, background: "#FFD23F", color: "#121212", border: "2px solid #121212", borderRadius: 8, padding: "5px 12px" }}>
                {"// 06 — say hello"}
              </span>
              <h2 id="contact-h" style={{ margin: "26px 0 0", fontSize: "clamp(52px,6vw,96px)", lineHeight: 0.95, letterSpacing: "-.045em", maxWidth: "14ch" }}>
                Got something that needs to ship?
              </h2>
              <div className="mono" style={{ marginTop: 44, fontSize: 16 }}>
                <b style={{ color: "#FFD23F" }}>abhay@os</b> ~ % mailto
              </div>
              <a
                href={`mailto:${email}`}
                style={{ display: "inline-block", marginTop: 6, color: "#fff", fontSize: "clamp(44px,6vw,96px)", fontWeight: 700, letterSpacing: "-.05em", lineHeight: 1.05, textUnderlineOffset: 10, textDecorationThickness: 5 }}
              >
                {email}
              </a>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 40, position: "relative", alignItems: "center" }}>
                <a className="btn" href={`mailto:${email}`} style={bigBtn("#FFD23F")}>
                  $ open mail
                </a>
                <button className="btn" type="button" onClick={() => copy("contact")} style={{ ...bigBtn("#fff"), font: "700 18px var(--font-sans)" }}>
                  <CopyIcon size={20} />
                  Copy email
                </button>
                {copied === "contact" && (
                  <span className="toast" role="status" style={{ left: 250, top: -50 }}>
                    Copied!
                  </span>
                )}
                <a id="resume" className="btn" href={resume.href} download style={bigBtn("#7CE0B3")}>
                  <DownloadIcon />
                  {resume.label}
                </a>
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 30 }}>
                <a className="btn" href={links.github} style={social("#fff")}>
                  <span className="mono" style={{ fontSize: 12 }}>
                    github
                  </span>
                  github.com/abhay-dev
                </a>
                <a className="btn" href={links.linkedin} style={social("#FF7AB6")}>
                  <span className="mono" style={{ fontSize: 12 }}>
                    linkedin
                  </span>
                  linkedin.com/in/abhay-dev
                </a>
                <a className="btn" href={links.x} style={social("#FFD23F")}>
                  <span className="mono" style={{ fontSize: 12 }}>
                    x
                  </span>
                  x.com/abhaydev
                </a>
              </div>
            </div>
          </div>
          <Grin size={150} style={{ position: "absolute", right: 64, top: -60, transform: "rotate(12deg)", zIndex: 3 }} />
          <span className="mono" style={{ position: "absolute", right: 56, bottom: 56, background: "#fff", color: "#121212", border: "3px solid #121212", borderRadius: 12, padding: "8px 14px", fontWeight: 700, fontSize: 14, transform: "rotate(-5deg)", boxShadow: "4px 4px 0 #121212", zIndex: 3 }}>
            IST · UTC+5:30
          </span>
        </div>
      </section>

      <section aria-labelledby="m-contact-h" className="m mx-auto w-full max-w-[720px] lg:hidden" style={{ padding: "110px 16px 56px" }}>
        <div style={{ position: "relative" }}>
          <div className="win" style={{ boxShadow: "7px 7px 0 #121212" }}>
            <Bar bg="#FFD23F" dots={["#FF7AB6", "#fff", "#7CE0B3"]} title="~/contact — zsh" />
            <div style={{ background: "#2F47D9", color: "#fff", padding: "32px 18px 28px" }}>
              <span className="mono" style={{ display: "inline-block", fontSize: 12, fontWeight: 700, background: "#FFD23F", color: "#121212", border: "2px solid #121212", borderRadius: 8, padding: "4px 10px" }}>
                {"// 06 — say hello"}
              </span>
              <h2 id="m-contact-h" style={{ margin: "18px 0 0", fontSize: 42, lineHeight: 0.95, letterSpacing: "-.045em" }}>
                Got something that needs to ship?
              </h2>
              <div className="mono" style={{ marginTop: 24, fontSize: 12 }}>
                <b style={{ color: "#FFD23F" }}>abhay@os</b> ~ % mailto
              </div>
              <a href={`mailto:${email}`} style={{ display: "inline-block", marginTop: 4, color: "#fff", fontSize: 32, fontWeight: 700, letterSpacing: "-.04em", textUnderlineOffset: 6, textDecorationThickness: 3 }}>
                {email}
              </a>
              <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 24, position: "relative" }}>
                <button
                  className="btn"
                  type="button"
                  onClick={() => copy("contact")}
                  style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, minHeight: 52, font: "700 17px var(--font-sans)", background: "#FFD23F", border: "3px solid #121212", borderRadius: 14, boxShadow: "4px 4px 0 #121212" }}
                >
                  <CopyIcon size={18} />
                  Copy email
                </button>
                {copied === "contact" && (
                  <span className="toast" role="status" style={{ right: 4, top: -34 }}>
                    Copied!
                  </span>
                )}
                <a
                  id="m-resume"
                  className="btn"
                  href={resume.href}
                  download
                  style={{ textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, minHeight: 52, fontWeight: 700, fontSize: 16, background: "#7CE0B3", color: "#121212", border: "3px solid #121212", borderRadius: 14, boxShadow: "4px 4px 0 #121212" }}
                >
                  <DownloadIcon size={18} />
                  {resume.label}
                </a>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                <a className="btn" href={links.github} aria-label="GitHub: github.com/abhay-dev" style={round("#fff")}>
                  <CodeIcon />
                </a>
                <a className="btn" href={links.linkedin} aria-label="LinkedIn: linkedin.com/in/abhay-dev" style={round("#FF7AB6")}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="3" />
                    <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
                  </svg>
                </a>
                <a className="btn" href={links.x} aria-label="X: x.com/abhaydev" style={round("#FFD23F")}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4l16 16M20 4L4 20" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <Grin size={88} style={{ position: "absolute", right: 10, top: -44, transform: "rotate(12deg)", zIndex: 3 }} />
        </div>
      </section>
    </div>
  );
}
