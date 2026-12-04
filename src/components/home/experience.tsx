import Link from "next/link";
import type { CSSProperties } from "react";
import { Win } from "@/components/win";
import { Reveal } from "@/components/reveal";
import { experience, prs, prsMobile } from "@/data/home";
import { Barcode, SecHead, tilt } from "./ui";

const statChip = (bg: string, rot: number, color?: string): CSSProperties => ({
  display: "inline-flex",
  alignItems: "baseline",
  gap: 8,
  background: bg,
  color,
  border: "3px solid #121212",
  borderRadius: 14,
  padding: "10px 16px",
  boxShadow: "4px 4px 0 #121212",
  transform: `rotate(${rot}deg)`,
});
const statChipM = (bg: string, rot: number, color?: string): CSSProperties => ({ ...statChip(bg, rot, color), gap: 6, borderRadius: 12, padding: "7px 11px", boxShadow: "3px 3px 0 #121212" });
const badge = (merged: boolean): CSSProperties => ({
  border: "2px solid #121212",
  borderRadius: 999,
  boxShadow: "2px 2px 0 #121212",
  display: "inline-block",
  transform: `rotate(${merged ? -3 : 2}deg)`,
  background: merged ? "#7CE0B3" : "#FFD23F",
});
const bigBtn = (bg: string, color: string, rot: number): CSSProperties => ({
  marginTop: 28,
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: 10,
  fontWeight: 700,
  fontSize: 18,
  background: bg,
  color,
  border: "3px solid #121212",
  borderRadius: 14,
  padding: "14px 22px",
  boxShadow: "5px 5px 0 #121212",
  transform: `rotate(${rot}deg)`,
});
const bigBtnM = (bg: string, color: string): CSSProperties => ({
  marginTop: 20,
  textDecoration: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: 10,
  minHeight: 52,
  fontWeight: 700,
  fontSize: 17,
  background: bg,
  color,
  border: "3px solid #121212",
  borderRadius: 14,
  padding: "12px 16px",
  boxShadow: "4px 4px 0 #121212",
});
const stat = (n: string, label: string, size: number, fs: number) => (
  <>
    <b style={{ fontSize: size, letterSpacing: "-.04em", lineHeight: 1 }}>{n}</b>
    <span className="mono" style={{ fontSize: fs, fontWeight: 700 }}>
      {label}
    </span>
  </>
);

export function Experience() {
  return (
    <div id="experience">
      <section aria-labelledby="exp-h" className="sec hidden lg:block" style={{ paddingTop: 190 }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 32, flexWrap: "wrap", marginBottom: 72 }}>
            <div>
              <SecHead
                tag="// 03 — experience"
                id="exp-h"
                us="#FF7AB6"
                after={<span style={{ fontSize: ".42em", letterSpacing: "-.04em", marginLeft: ".3em", verticalAlign: ".35em", whiteSpace: "nowrap" }}>+ upstream</span>}
              >
                git log
              </SecHead>
            </div>
            <p style={{ margin: 0, maxWidth: 420, fontSize: 19, lineHeight: 1.5 }}>
              Every role, newest first, printed like ticket stubs — and next to it, the work I&apos;ve pushed upstream to the tools you already use.
            </p>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(600px,100%),1fr))", gap: 56, alignItems: "start" }}>
          <Win title="git log --oneline --graph career" bar="#FFD23F" dots={["#FF7AB6", "#fff", "#7CE0B3"]} bodyStyle={{ padding: "48px 44px 44px", background: "#FFFCF2" }}>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 40 }}>
              {experience.map((e, i) => (
                <li key={e.hash} className="ticket lift" style={tilt(e.tilt, { ["--stub" as string]: "200px", display: "flex", background: "#fff", border: "3px solid #121212", borderRadius: 18, boxShadow: "6px 6px 0 #121212" })}>
                  <div style={{ width: 200, flex: "none", display: "flex", flexDirection: "column", justifyContent: "center", gap: 8, padding: "24px 22px", background: e.c, color: e.tc, borderRight: "3px dashed #121212", borderRadius: "15px 0 0 15px" }}>
                    <span className="mono" style={{ fontSize: 12, fontWeight: 700 }}>
                      commit {e.hash}
                    </span>
                    <b style={{ fontSize: 26, letterSpacing: "-.03em", lineHeight: 1.05 }}>{e.when}</b>
                    <span className="mono" style={{ fontSize: 11, fontWeight: 700 }}>
                      {e.kind}
                    </span>
                  </div>
                  <div style={{ flex: 1, minWidth: 0, padding: "28px 30px", display: "flex", alignItems: "center", gap: "20px 28px", flexWrap: "wrap" }}>
                    <div style={{ flex: 1, minWidth: 240 }}>
                      <h3 style={{ margin: 0, fontSize: 30, letterSpacing: "-.03em", lineHeight: 1.08 }}>
                        {e.org}{" "}
                        {e.tag && (
                          <span
                            style={{
                              fontFamily: "var(--font-mono)",
                              fontSize: 12,
                              fontWeight: 700,
                              verticalAlign: "middle",
                              padding: "3px 10px",
                              border: "2px solid #121212",
                              borderRadius: 999,
                              letterSpacing: 0,
                              background: i === 0 ? "#121212" : "#fff",
                              color: i === 0 ? "#FFD23F" : "#121212",
                            }}
                          >
                            {e.tag}
                          </span>
                        )}
                      </h3>
                      <p className="mono" style={{ margin: "8px 0 12px", fontSize: 13, fontWeight: 700 }}>
                        {e.role}
                      </p>
                      <p style={{ margin: 0, fontSize: 18, lineHeight: 1.45 }}>{e.note}</p>
                    </div>
                    <Barcode />
                  </div>
                </li>
              ))}
            </ol>
            <p className="mono" style={{ margin: "40px 0 0", fontSize: 13 }}>
              (END) · 4 commits on branch career · HEAD → Northwind Labs
            </p>
            <Link className="btn" href="/experience" style={bigBtn("#FFD23F", "#121212", -1)}>
              Read the full story →
            </Link>
          </Win>

          <Win title="git log --author=abhay upstream" bar="#FF7AB6" dots={["#FFD23F", "#fff", "#7CE0B3"]} bodyStyle={{ padding: "48px 44px 44px", background: "#FFFCF2" }}>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 40 }}>
              <span style={statChip("#7CE0B3", -1.5)}>{stat("34", "merged PRs", 32, 12)}</span>
              <span style={statChip("#FFD23F", 1)}>{stat("7", "repos", 32, 12)}</span>
              <span style={statChip("#2F47D9", -0.8, "#fff")}>{stat("52", "issues triaged", 32, 12)}</span>
            </div>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 24 }}>
              {prs.map((q) => (
                <li key={q.num} className="lift" style={tilt(q.t, { background: "#fff", border: "3px solid #121212", borderRadius: 16, boxShadow: "5px 5px 0 #121212", padding: "20px 22px" })}>
                  <div className="mono" style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", fontSize: 13, fontWeight: 700 }}>
                    <span>{q.repo}</span>
                    <span style={{ color: "#2F47D9" }}>#{q.num}</span>
                    <span style={{ ...badge(q.status === "merged"), fontSize: 11, padding: "2px 10px" }}>{q.status}</span>
                    <span style={{ marginLeft: "auto", fontSize: 12 }}>{q.month}</span>
                  </div>
                  <p style={{ margin: "10px 0 12px", fontSize: 18, fontWeight: 700, lineHeight: 1.35, letterSpacing: "-.01em" }}>{q.title}</p>
                  <div className="mono" style={{ display: "flex", gap: 8, fontSize: 12, fontWeight: 700 }}>
                    <span style={{ background: "#7CE0B3", border: "2px solid #121212", borderRadius: 6, padding: "1px 8px" }}>+{q.add}</span>
                    <span style={{ background: "#FF7AB6", border: "2px solid #121212", borderRadius: 6, padding: "1px 8px" }}>−{q.del}</span>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mono" style={{ margin: "40px 0 0", fontSize: 13 }}>
              34 merged PRs · 7 repos · 52 issues triaged · maintainer of Patchwork
            </p>
            <Link className="btn" href="/open-source" style={bigBtn("#2F47D9", "#fff", 1)}>
              See all contributions →
            </Link>
          </Win>
        </div>
      </section>

      <section aria-labelledby="m-exp-h" className="m mx-auto w-full max-w-[720px] lg:hidden" style={{ padding: "96px 16px 0" }}>
        <SecHead tag="// 03 — experience" id="m-exp-h" us="#FF7AB6">
          git log
        </SecHead>
        <Win title="git log --oneline career" bar="#FFD23F" dots={["#FF7AB6", "#fff", "#7CE0B3"]} bodyStyle={{ padding: "30px 18px 22px", background: "#FFFCF2" }}>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 28 }}>
            {experience.map((e) => (
              <li
                key={e.hash}
                className="ticket"
                style={{ ["--stub" as string]: "60px", background: "#fff", border: "3px solid #121212", borderRadius: 16, boxShadow: "5px 5px 0 #121212", transform: `rotate(${e.mTilt}deg)` } as CSSProperties}
              >
                <div style={{ height: 60, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, padding: "0 18px", background: e.c, color: e.tc, borderBottom: "3px dashed #121212", borderRadius: "13px 13px 0 0" }}>
                  <span className="mono" style={{ fontSize: 11, fontWeight: 700 }}>
                    {e.hash}
                  </span>
                  <b style={{ fontSize: 20, letterSpacing: "-.03em" }}>{e.when}</b>
                </div>
                <div style={{ padding: "18px 18px 20px" }}>
                  <h3 style={{ margin: 0, fontSize: 24, letterSpacing: "-.03em", lineHeight: 1.1 }}>{e.org}</h3>
                  <p className="mono" style={{ margin: "6px 0 8px", fontSize: 11.5, fontWeight: 700 }}>
                    {e.role}
                  </p>
                  <p style={{ margin: 0, fontSize: 15, lineHeight: 1.45 }}>{e.note}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mono" style={{ margin: "24px 0 0", fontSize: 11 }}>
            (END) · 4 commits on branch career
          </p>
          <Link className="btn" href="/experience" style={bigBtnM("#FFD23F", "#121212")}>
            Read the full story →
          </Link>
        </Win>
        <Win title="git log --author=abhay upstream" bar="#FF7AB6" dots={["#FFD23F", "#fff", "#7CE0B3"]} style={{ marginTop: 32 }} bodyStyle={{ padding: "26px 16px 24px", background: "#FFFCF2" }}>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 26 }}>
            <span style={statChipM("#7CE0B3", -1.5)}>{stat("34", "merged PRs", 24, 10.5)}</span>
            <span style={statChipM("#FFD23F", 1)}>{stat("7", "repos", 24, 10.5)}</span>
            <span style={statChipM("#2F47D9", -0.8, "#fff")}>{stat("52", "issues triaged", 24, 10.5)}</span>
          </div>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 20 }}>
            {prsMobile.map((q) => (
              <li key={q.num} style={{ background: "#fff", border: "3px solid #121212", borderRadius: 14, boxShadow: "4px 4px 0 #121212", padding: "16px 16px 18px", transform: `rotate(${q.mt}deg)` }}>
                <div className="mono" style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", fontSize: 11.5, fontWeight: 700 }}>
                  <span>{q.repo}</span>
                  <span style={{ color: "#2F47D9" }}>#{q.num}</span>
                  <span style={{ marginLeft: "auto", fontSize: 10.5 }}>{q.month}</span>
                </div>
                <p style={{ margin: "8px 0 12px", fontSize: 16, fontWeight: 700, lineHeight: 1.35 }}>{q.title}</p>
                <div className="mono" style={{ display: "flex", alignItems: "center", gap: 7, flexWrap: "wrap", fontSize: 11, fontWeight: 700 }}>
                  <span style={{ ...badge(q.status === "merged"), padding: "1px 9px" }}>{q.status}</span>
                  <span style={{ background: "#7CE0B3", border: "2px solid #121212", borderRadius: 6, padding: "1px 7px" }}>+{q.add}</span>
                  <span style={{ background: "#FF7AB6", border: "2px solid #121212", borderRadius: 6, padding: "1px 7px" }}>−{q.del}</span>
                </div>
              </li>
            ))}
          </ol>
          <p className="mono" style={{ margin: "24px 0 0", fontSize: 11, lineHeight: 1.5 }}>
            34 merged PRs · 7 repos · 52 issues triaged
          </p>
          <Link className="btn" href="/open-source" style={bigBtnM("#2F47D9", "#fff")}>
            See all contributions →
          </Link>
        </Win>
      </section>
    </div>
  );
}
