import { profile } from "@/data/profile";
import type { CSSProperties } from "react";
import { Win } from "@/components/win";
import { Reveal } from "@/components/reveal";
import { tree, type TreeItem } from "@/data/home";
import { SecHead, tilt } from "./ui";
import { rem } from "@/lib/rem";

const num = (bg: string, size: number): CSSProperties => ({ width: rem(size), height: rem(size), flex: "none", borderRadius: "50%", background: bg, border: "0.1875rem solid #121212", display: "grid", placeItems: "center", fontWeight: 700 });
const stkStyle = (s: TreeItem, mobile: boolean): CSSProperties => ({
  fontWeight: 700,
  fontSize: mobile ? "0.875rem" : "1.125rem",
  padding: mobile ? "0.3125rem 0.625rem" : "0.5rem 0.9375rem",
  border: `${(mobile ? 2.5 : 3) / 16}rem solid #121212`,
  borderRadius: mobile ? "0.625rem" : "0.75rem",
  boxShadow: `${(mobile ? 2 : 3) / 16}rem ${(mobile ? 2 : 3) / 16}rem 0 #121212`,
  background: s.bg,
  color: s.fg,
  transform: `rotate(${s.rot}deg)`,
  display: "inline-block",
});

const principles = [
  { bg: "#FFD23F", t: "An agent acts once, checks, then claims.", m: "Act once, check, then claim." },
  { bg: "#FF7AB6", t: "Evals before opinions.", m: "Evals before opinions." },
  { bg: "#7CE0B3", t: "Ask a human before anything final.", m: "Ask before anything final." },
];

export function About() {
  return (
    <div id="about">
      <section aria-labelledby="about-h" className="sec hidden lg:block" style={{ paddingTop: "11.875rem" }}>
        <Reveal>
          <div style={{ marginBottom: "4.5rem" }}>
            <SecHead tag="// 02 — about + stack" id="about-h" us="#7CE0B3">
              ~/about
            </SecHead>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(33.75rem,100%),1fr))", gap: "3.5rem", alignItems: "start" }}>
          <Win title="cat about.md" bar="#2F47D9" barText="#fff" dots={["#FF7AB6", "#FFD23F", "#7CE0B3"]} className="lift" style={tilt(-0.6)} bodyStyle={{ padding: "3rem 3.125rem 3.125rem" }}>
            <p style={{ margin: "0 0 1.375rem", fontSize: "clamp(1.75rem,2.4vw,2.25rem)", lineHeight: 1.15, fontWeight: 700, letterSpacing: "-.03em" }}>
              Agents that act,{" "}
              <span style={{ background: "#7CE0B3", border: "0.1875rem solid #121212", borderRadius: "0.75rem", padding: "0 .14em", display: "inline-block", transform: "rotate(1.5deg)" }}>and can be trusted.</span>
            </p>
            <p style={{ margin: "0 0 1rem", fontSize: "1.1875rem", lineHeight: 1.6 }}>
              I&apos;m Abhay Agarwal — a software engineer who builds agents that do real work: voice agents that run a PC and a phone, coding agents that edit in a hidden copy, browser agents that test live apps.
            </p>
            <p style={{ margin: "0 0 1.875rem", fontSize: "1.1875rem", lineHeight: 1.6 }}>
              What I care about is the part demos skip: exactly-once actions, failover between models, retrieval that checks itself, safety rules in plain code, and evals for every change. Most of it was built at hackathons, the rest on my own.
            </p>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "0.875rem" }}>
              {principles.map((p, i) => (
                <li key={i} style={{ display: "flex", alignItems: "center", gap: "0.875rem", fontSize: "1.125rem", fontWeight: 500 }}>
                  <span style={num(p.bg, 40)}>{i + 1}</span>
                  {p.t}
                </li>
              ))}
            </ol>
            <p className="mono" style={{ margin: "1.875rem 0 0", fontSize: "0.8125rem" }}>
              <b style={{ color: "#2F47D9" }}>$</b> education → MNNIT Allahabad
            </p>
          </Win>
          <Win title="tree ~/stack" bar="#7CE0B3" dots={["#FF7AB6", "#FFD23F", "#fff"]} className="lift" style={tilt(0.8)} bodyStyle={{ padding: "2.75rem 2.875rem 2.875rem" }}>
            <div className="mono" style={{ fontWeight: 700, fontSize: "1rem", marginBottom: "0.75rem" }}>
              <span style={{ background: "#FFD23F", padding: "0.125rem 0.5rem", borderRadius: "0.25rem" }}>~/stack</span>
            </div>
            {tree.map((d) => (
              <div key={d.dir} style={{ display: "flex", alignItems: "center", gap: "0.875rem", flexWrap: "wrap", padding: "0.75rem 0" }}>
                <span className="mono" style={{ fontSize: "0.9375rem", fontWeight: 700, width: "12ch", flex: "none" }}>
                  {d.last ? "└──" : "├──"} {d.dir}
                </span>
                {d.items.map((s) => (
                  <span key={s.name} style={stkStyle(s, false)}>
                    {s.name}
                  </span>
                ))}
              </div>
            ))}
            <div className="mono" style={{ marginTop: "0.875rem", fontSize: "0.8125rem" }}>
              5 directories, 13 tools · last modified Dec 2026
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem", marginTop: "1.875rem" }}>
              <div style={{ background: "#FFD23F", border: "0.1875rem solid #121212", borderRadius: "1rem", boxShadow: "0.25rem 0.25rem 0 #121212", padding: "1.125rem 1.25rem", transform: "rotate(-1deg)" }}>
                <span className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700 }}>
                  LOCATION
                </span>
                <b style={{ display: "block", fontSize: "1.5rem", marginTop: "0.25rem", letterSpacing: "-.02em" }}>{profile.location}</b>
                <span style={{ fontSize: "0.9375rem" }}>IST · UTC+5:30</span>
              </div>
              <div style={{ background: "#2F47D9", color: "#fff", border: "0.1875rem solid #121212", borderRadius: "1rem", boxShadow: "0.25rem 0.25rem 0 #121212", padding: "1.125rem 1.25rem", transform: "rotate(1deg)" }}>
                <span className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700 }}>
                  STATUS
                </span>
                <b style={{ display: "block", fontSize: "1.5rem", marginTop: "0.25rem", letterSpacing: "-.02em" }}>Available</b>
                <span style={{ fontSize: "0.9375rem" }}>Internships and full-time roles</span>
              </div>
            </div>
          </Win>
        </div>
      </section>

      <section aria-labelledby="m-about-h" className="m mx-auto w-full max-w-[45rem] lg:hidden" style={{ padding: "6rem 1rem 0" }}>
        <SecHead tag="// 02 — about + stack" id="m-about-h" us="#7CE0B3">
          ~/about
        </SecHead>
        <Win title="cat about.md" bar="#2F47D9" barText="#fff" dots={["#FF7AB6", "#FFD23F", "#7CE0B3"]} bodyStyle={{ padding: "1.625rem 1.125rem 1.625rem" }}>
          <p style={{ margin: "0 0 1rem", fontSize: "1.6875rem", lineHeight: 1.15, fontWeight: 700, letterSpacing: "-.03em" }}>
            Agents that act,{" "}
            <span style={{ background: "#7CE0B3", border: "0.1875rem solid #121212", borderRadius: "0.625rem", padding: "0 0.375rem", display: "inline-block", transform: "rotate(1.5deg)" }}>and can be trusted.</span>
          </p>
          <p style={{ margin: "0 0 1.25rem", fontSize: "1rem", lineHeight: 1.55 }}>
            A software engineer who builds agents that do real work — voice, coding, browser and RAG — and makes them safe to trust: exactly-once actions, model failover, evals for every change.
          </p>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "0.75rem" }}>
            {principles.map((p, i) => (
              <li key={i} style={{ display: "flex", alignItems: "center", gap: "0.75rem", fontSize: "1rem", fontWeight: 500 }}>
                <span style={num(p.bg, 34)}>{i + 1}</span>
                {p.m}
              </li>
            ))}
          </ol>
        </Win>
        <Win title="tree ~/stack" bar="#7CE0B3" dots={["#FF7AB6", "#FFD23F", "#fff"]} style={{ marginTop: "1.75rem", transform: "rotate(.6deg)" }} bodyStyle={{ padding: "1.375rem 1rem 1.375rem" }}>
          <div className="mono" style={{ fontWeight: 700, fontSize: "0.8125rem", marginBottom: "0.375rem" }}>
            <span style={{ background: "#FFD23F", padding: "0.0625rem 0.375rem", borderRadius: "0.25rem" }}>~/stack</span>
          </div>
          {tree.map((d) => (
            <div key={d.dir} style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap", padding: "0.5rem 0" }}>
              <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700, width: "10ch", flex: "none" }}>
                {d.last ? "└─" : "├─"} {d.dir}
              </span>
              {d.items.map((s) => (
                <span key={s.name} style={stkStyle(s, true)}>
                  {s.name}
                </span>
              ))}
            </div>
          ))}
          <div className="mono" style={{ marginTop: "0.5rem", fontSize: "0.6875rem" }}>
            5 directories, 13 tools
          </div>
        </Win>
      </section>
    </div>
  );
}
