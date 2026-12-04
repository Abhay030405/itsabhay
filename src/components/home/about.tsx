import type { CSSProperties } from "react";
import { Win } from "@/components/win";
import { Reveal } from "@/components/reveal";
import { tree, type TreeItem } from "@/data/home";
import { SecHead, tilt } from "./ui";

const num = (bg: string, size: number): CSSProperties => ({ width: size, height: size, flex: "none", borderRadius: "50%", background: bg, border: "3px solid #121212", display: "grid", placeItems: "center", fontWeight: 700 });
const stkStyle = (s: TreeItem, mobile: boolean): CSSProperties => ({
  fontWeight: 700,
  fontSize: mobile ? 14 : 18,
  padding: mobile ? "5px 10px" : "8px 15px",
  border: `${mobile ? 2.5 : 3}px solid #121212`,
  borderRadius: mobile ? 10 : 12,
  boxShadow: `${mobile ? 2 : 3}px ${mobile ? 2 : 3}px 0 #121212`,
  background: s.bg,
  color: s.fg,
  transform: `rotate(${s.rot}deg)`,
  display: "inline-block",
});

const principles = [
  { bg: "#FFD23F", t: "Start from the data model, not the mockup.", m: "Start from the data model." },
  { bg: "#FF7AB6", t: "Measure p95s before touching anything.", m: "Measure p95s before touching anything." },
  { bg: "#7CE0B3", t: "Ship small, ship often, write it down.", m: "Ship small, ship often." },
];

export function About() {
  return (
    <div id="about">
      <section aria-labelledby="about-h" className="sec hidden lg:block" style={{ paddingTop: 190 }}>
        <Reveal>
          <div style={{ marginBottom: 72 }}>
            <SecHead tag="// 02 — about + stack" id="about-h" us="#7CE0B3">
              ~/about
            </SecHead>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(540px,100%),1fr))", gap: 56, alignItems: "start" }}>
          <Win title="cat about.md" bar="#2F47D9" barText="#fff" dots={["#FF7AB6", "#FFD23F", "#7CE0B3"]} className="lift" style={tilt(-0.6)} bodyStyle={{ padding: "48px 50px 50px" }}>
            <p style={{ margin: "0 0 22px", fontSize: "clamp(28px,2.4vw,36px)", lineHeight: 1.15, fontWeight: 700, letterSpacing: "-.03em" }}>
              Schema to pixel,{" "}
              <span style={{ background: "#7CE0B3", border: "3px solid #121212", borderRadius: 12, padding: "0 .14em", display: "inline-block", transform: "rotate(1.5deg)" }}>one person.</span>
            </p>
            <p style={{ margin: "0 0 16px", fontSize: 19, lineHeight: 1.6 }}>
              I&apos;m Abhay — a full-stack engineer in Bengaluru who likes owning the whole thing: Postgres schemas, tRPC routers, edge caches and the hover state on the last button.
            </p>
            <p style={{ margin: "0 0 30px", fontSize: 19, lineHeight: 1.6 }}>
              Today I&apos;m a Software Engineer II at Northwind Labs, where I led our move to edge rendering. Before that I built payments reconciliation at Brightline Fintech, and I maintain Patchwork in the open.
            </p>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 14 }}>
              {principles.map((p, i) => (
                <li key={i} style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 18, fontWeight: 500 }}>
                  <span style={num(p.bg, 40)}>{i + 1}</span>
                  {p.t}
                </li>
              ))}
            </ol>
            <p className="mono" style={{ margin: "30px 0 0", fontSize: 13 }}>
              <b style={{ color: "#2F47D9" }}>$</b> education → B.Tech CS, Delhi Technological University · 8.9 CGPA
            </p>
          </Win>
          <Win title="tree ~/stack" bar="#7CE0B3" dots={["#FF7AB6", "#FFD23F", "#fff"]} className="lift" style={tilt(0.8)} bodyStyle={{ padding: "44px 46px 46px" }}>
            <div className="mono" style={{ fontWeight: 700, fontSize: 16, marginBottom: 12 }}>
              <span style={{ background: "#FFD23F", padding: "2px 8px", borderRadius: 4 }}>~/stack</span>
            </div>
            {tree.map((d) => (
              <div key={d.dir} style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", padding: "12px 0" }}>
                <span className="mono" style={{ fontSize: 15, fontWeight: 700, width: "12ch", flex: "none" }}>
                  {d.last ? "└──" : "├──"} {d.dir}
                </span>
                {d.items.map((s) => (
                  <span key={s.name} style={stkStyle(s, false)}>
                    {s.name}
                  </span>
                ))}
              </div>
            ))}
            <div className="mono" style={{ marginTop: 14, fontSize: 13 }}>
              5 directories, 13 tools · last modified Dec 2026
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 30 }}>
              <div style={{ background: "#FFD23F", border: "3px solid #121212", borderRadius: 16, boxShadow: "4px 4px 0 #121212", padding: "18px 20px", transform: "rotate(-1deg)" }}>
                <span className="mono" style={{ fontSize: 11, fontWeight: 700 }}>
                  BASED IN
                </span>
                <b style={{ display: "block", fontSize: 24, marginTop: 4, letterSpacing: "-.02em" }}>Bengaluru, India</b>
                <span style={{ fontSize: 15 }}>IST · UTC+5:30</span>
              </div>
              <div style={{ background: "#2F47D9", color: "#fff", border: "3px solid #121212", borderRadius: 16, boxShadow: "4px 4px 0 #121212", padding: "18px 20px", transform: "rotate(1deg)" }}>
                <span className="mono" style={{ fontSize: 11, fontWeight: 700 }}>
                  STATUS
                </span>
                <b style={{ display: "block", fontSize: 24, marginTop: 4, letterSpacing: "-.02em" }}>Available</b>
                <span style={{ fontSize: 15 }}>Full-time roles from Jan 2027</span>
              </div>
            </div>
          </Win>
        </div>
      </section>

      <section aria-labelledby="m-about-h" className="m mx-auto w-full max-w-[720px] lg:hidden" style={{ padding: "96px 16px 0" }}>
        <SecHead tag="// 02 — about + stack" id="m-about-h" us="#7CE0B3">
          ~/about
        </SecHead>
        <Win title="cat about.md" bar="#2F47D9" barText="#fff" dots={["#FF7AB6", "#FFD23F", "#7CE0B3"]} bodyStyle={{ padding: "26px 18px 26px" }}>
          <p style={{ margin: "0 0 16px", fontSize: 27, lineHeight: 1.15, fontWeight: 700, letterSpacing: "-.03em" }}>
            Schema to pixel,{" "}
            <span style={{ background: "#7CE0B3", border: "3px solid #121212", borderRadius: 10, padding: "0 6px", display: "inline-block", transform: "rotate(1.5deg)" }}>one person.</span>
          </p>
          <p style={{ margin: "0 0 20px", fontSize: 16, lineHeight: 1.55 }}>
            A full-stack engineer in Bengaluru. Software Engineer II at Northwind Labs, where I led our move to edge rendering. Before that: payments reconciliation at Brightline Fintech. In the open: Patchwork.
          </p>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 12 }}>
            {principles.map((p, i) => (
              <li key={i} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 16, fontWeight: 500 }}>
                <span style={num(p.bg, 34)}>{i + 1}</span>
                {p.m}
              </li>
            ))}
          </ol>
        </Win>
        <Win title="tree ~/stack" bar="#7CE0B3" dots={["#FF7AB6", "#FFD23F", "#fff"]} style={{ marginTop: 28, transform: "rotate(.6deg)" }} bodyStyle={{ padding: "22px 16px 22px" }}>
          <div className="mono" style={{ fontWeight: 700, fontSize: 13, marginBottom: 6 }}>
            <span style={{ background: "#FFD23F", padding: "1px 6px", borderRadius: 4 }}>~/stack</span>
          </div>
          {tree.map((d) => (
            <div key={d.dir} style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", padding: "8px 0" }}>
              <span className="mono" style={{ fontSize: 12, fontWeight: 700, width: "10ch", flex: "none" }}>
                {d.last ? "└─" : "├─"} {d.dir}
              </span>
              {d.items.map((s) => (
                <span key={s.name} style={stkStyle(s, true)}>
                  {s.name}
                </span>
              ))}
            </div>
          ))}
          <div className="mono" style={{ marginTop: 8, fontSize: 11 }}>
            5 directories, 13 tools
          </div>
        </Win>
      </section>
    </div>
  );
}
