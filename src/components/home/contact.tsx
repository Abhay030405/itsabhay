"use client";

import type { CSSProperties } from "react";
import { useCopy } from "@/hooks/use-copy";
import { profile } from "@/data/profile";
import { Bar, CodeIcon, CopyIcon, DownloadIcon, Grin } from "./ui";

const bigBtn = (bg: string): CSSProperties => ({
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: "0.625rem",
  fontWeight: 700,
  fontSize: "1.125rem",
  background: bg,
  color: "#121212",
  border: "0.1875rem solid #121212",
  borderRadius: "0.875rem",
  padding: "0.875rem 1.375rem",
  boxShadow: "0.3125rem 0.3125rem 0 #121212",
});
const social = (bg: string): CSSProperties => ({
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: "0.5rem",
  minHeight: "3rem",
  fontWeight: 700,
  background: bg,
  color: "#121212",
  border: "0.1875rem solid #121212",
  borderRadius: "62.4375rem",
  padding: "0 1.125rem",
  boxShadow: "0.25rem 0.25rem 0 #121212",
});
const round = (bg: string): CSSProperties => ({ width: "3.25rem", height: "3.25rem", display: "grid", placeItems: "center", background: bg, color: "#121212", border: "0.1875rem solid #121212", borderRadius: "50%", boxShadow: "0.1875rem 0.1875rem 0 #121212" });

export function Contact() {
  const { copied, copy } = useCopy();
  const { email, links, resume } = profile;

  return (
    <div id="contact">
      <section aria-labelledby="contact-h" className="sec hidden lg:block" style={{ paddingTop: "11.875rem", paddingBottom: "6rem" }}>
        <div style={{ position: "relative" }}>
          <div className="win" style={{ boxShadow: "0.625rem 0.625rem 0 #121212" }}>
            <Bar bg="#FFD23F" dots={["#FF7AB6", "#fff", "#7CE0B3"]} title="~/contact — zsh" />
            <div style={{ background: "#2F47D9", color: "#fff", padding: "5rem 4.5rem 4.5rem" }}>
              <span className="mono" style={{ display: "inline-block", fontSize: "0.875rem", fontWeight: 700, background: "#FFD23F", color: "#121212", border: "0.125rem solid #121212", borderRadius: "0.5rem", padding: "0.3125rem 0.75rem" }}>
                {"// 06 — say hello"}
              </span>
              <h2 id="contact-h" style={{ margin: "1.625rem 0 0", fontSize: "clamp(3.25rem,6vw,6rem)", lineHeight: 0.95, letterSpacing: "-.045em", maxWidth: "14ch" }}>
                Got something that needs to ship?
              </h2>
              <div className="mono" style={{ marginTop: "2.75rem", fontSize: "1rem" }}>
                <b style={{ color: "#FFD23F" }}>abhay@os</b> ~ % mailto
              </div>
              <a
                href={`mailto:${email}`}
                style={{ display: "inline-block", marginTop: "0.375rem", color: "#fff", fontSize: "clamp(2.75rem,6vw,6rem)", fontWeight: 700, letterSpacing: "-.05em", lineHeight: 1.05, textUnderlineOffset: "0.625rem", textDecorationThickness: "0.3125rem" }}
              >
                {email}
              </a>
              <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "2.5rem", position: "relative", alignItems: "center" }}>
                <a className="btn" href={`mailto:${email}`} style={bigBtn("#FFD23F")}>
                  $ open mail
                </a>
                <button className="btn" type="button" onClick={() => copy("contact")} style={{ ...bigBtn("#fff"), font: "700 1.125rem var(--font-sans)" }}>
                  <CopyIcon size={20} />
                  Copy email
                </button>
                {copied === "contact" && (
                  <span className="toast" role="status" style={{ left: "15.625rem", top: "-3.125rem" }}>
                    Copied!
                  </span>
                )}
                <a id="resume" className="btn" href={resume.href} download style={bigBtn("#7CE0B3")}>
                  <DownloadIcon />
                  {resume.label}
                </a>
              </div>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.875rem" }}>
                <a className="btn" href={links.github} style={social("#fff")}>
                  <span className="mono" style={{ fontSize: "0.75rem" }}>
                    github
                  </span>
                  github.com/Abhay030405
                </a>
                <a className="btn" href={links.linkedin} style={social("#FF7AB6")}>
                  <span className="mono" style={{ fontSize: "0.75rem" }}>
                    linkedin
                  </span>
                  linkedin.com/in/abhay-agarwal-mnnit
                </a>
              </div>
            </div>
          </div>
          <Grin size={150} style={{ position: "absolute", right: "4rem", top: "-3.75rem", transform: "rotate(12deg)", zIndex: 3 }} />
          <span className="mono" style={{ position: "absolute", right: "3.5rem", bottom: "3.5rem", background: "#fff", color: "#121212", border: "0.1875rem solid #121212", borderRadius: "0.75rem", padding: "0.5rem 0.875rem", fontWeight: 700, fontSize: "0.875rem", transform: "rotate(-5deg)", boxShadow: "0.25rem 0.25rem 0 #121212", zIndex: 3 }}>
            IST · UTC+5:30
          </span>
        </div>
      </section>

      <section aria-labelledby="m-contact-h" className="m mx-auto w-full max-w-[45rem] lg:hidden" style={{ padding: "6.875rem 1rem 3.5rem" }}>
        <div style={{ position: "relative" }}>
          <div className="win" style={{ boxShadow: "0.4375rem 0.4375rem 0 #121212" }}>
            <Bar bg="#FFD23F" dots={["#FF7AB6", "#fff", "#7CE0B3"]} title="~/contact — zsh" />
            <div style={{ background: "#2F47D9", color: "#fff", padding: "2rem 1.125rem 1.75rem" }}>
              <span className="mono" style={{ display: "inline-block", fontSize: "0.75rem", fontWeight: 700, background: "#FFD23F", color: "#121212", border: "0.125rem solid #121212", borderRadius: "0.5rem", padding: "0.25rem 0.625rem" }}>
                {"// 06 — say hello"}
              </span>
              <h2 id="m-contact-h" style={{ margin: "1.125rem 0 0", fontSize: "2.625rem", lineHeight: 0.95, letterSpacing: "-.045em" }}>
                Got something that needs to ship?
              </h2>
              <div className="mono" style={{ marginTop: "1.5rem", fontSize: "0.75rem" }}>
                <b style={{ color: "#FFD23F" }}>abhay@os</b> ~ % mailto
              </div>
              <a href={`mailto:${email}`} style={{ display: "inline-block", marginTop: "0.25rem", color: "#fff", fontSize: "2rem", fontWeight: 700, letterSpacing: "-.04em", textUnderlineOffset: "0.375rem", textDecorationThickness: "0.1875rem" }}>
                {email}
              </a>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginTop: "1.5rem", position: "relative" }}>
                <button
                  className="btn"
                  type="button"
                  onClick={() => copy("contact")}
                  style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.625rem", minHeight: "3.25rem", font: "700 1.0625rem var(--font-sans)", background: "#FFD23F", border: "0.1875rem solid #121212", borderRadius: "0.875rem", boxShadow: "0.25rem 0.25rem 0 #121212" }}
                >
                  <CopyIcon size={18} />
                  Copy email
                </button>
                {copied === "contact" && (
                  <span className="toast" role="status" style={{ right: "0.25rem", top: "-2.125rem" }}>
                    Copied!
                  </span>
                )}
                <a
                  id="m-resume"
                  className="btn"
                  href={resume.href}
                  download
                  style={{ textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.625rem", minHeight: "3.25rem", fontWeight: 700, fontSize: "1rem", background: "#7CE0B3", color: "#121212", border: "0.1875rem solid #121212", borderRadius: "0.875rem", boxShadow: "0.25rem 0.25rem 0 #121212" }}
                >
                  <DownloadIcon size={18} />
                  {resume.label}
                </a>
              </div>
              <div style={{ display: "flex", gap: "0.625rem", marginTop: "1.25rem" }}>
                <a className="btn" href={links.github} aria-label="GitHub: github.com/Abhay030405" style={round("#fff")}>
                  <CodeIcon />
                </a>
                <a className="btn" href={links.linkedin} aria-label="LinkedIn: linkedin.com/in/abhay-agarwal-mnnit" style={round("#FF7AB6")}>
                  <svg aria-hidden="true" width="1.25rem" height="1.25rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="3" width="18" height="18" rx="3" />
                    <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
          <Grin size={88} style={{ position: "absolute", right: "0.625rem", top: "-2.75rem", transform: "rotate(12deg)", zIndex: 3 }} />
        </div>
      </section>
    </div>
  );
}
