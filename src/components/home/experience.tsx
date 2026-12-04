import Link from "next/link";
import type { CSSProperties } from "react";
import { Win } from "@/components/win";
import { Reveal } from "@/components/reveal";
import { experience, prs, prsMobile } from "@/data/home";
import { Barcode, SecHead, tilt } from "./ui";
import { rem } from "@/lib/rem";

const statChip = (bg: string, rot: number, color?: string): CSSProperties => ({
  display: "inline-flex",
  alignItems: "baseline",
  gap: "0.5rem",
  background: bg,
  color,
  border: "0.1875rem solid #121212",
  borderRadius: "0.875rem",
  padding: "0.625rem 1rem",
  boxShadow: "0.25rem 0.25rem 0 #121212",
  transform: `rotate(${rot}deg)`,
});
const statChipM = (bg: string, rot: number, color?: string): CSSProperties => ({ ...statChip(bg, rot, color), gap: "0.375rem", borderRadius: "0.75rem", padding: "0.4375rem 0.6875rem", boxShadow: "0.1875rem 0.1875rem 0 #121212" });
const badge = (merged: boolean): CSSProperties => ({
  border: "0.125rem solid #121212",
  borderRadius: "62.4375rem",
  boxShadow: "0.125rem 0.125rem 0 #121212",
  display: "inline-block",
  transform: `rotate(${merged ? -3 : 2}deg)`,
  background: merged ? "#7CE0B3" : "#FFD23F",
});
const bigBtn = (bg: string, color: string, rot: number): CSSProperties => ({
  marginTop: "1.75rem",
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: "0.625rem",
  fontWeight: 700,
  fontSize: "1.125rem",
  background: bg,
  color,
  border: "0.1875rem solid #121212",
  borderRadius: "0.875rem",
  padding: "0.875rem 1.375rem",
  boxShadow: "0.3125rem 0.3125rem 0 #121212",
  transform: `rotate(${rot}deg)`,
});
const bigBtnM = (bg: string, color: string): CSSProperties => ({
  marginTop: "1.25rem",
  textDecoration: "none",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "0.625rem",
  minHeight: "3.25rem",
  fontWeight: 700,
  fontSize: "1.0625rem",
  background: bg,
  color,
  border: "0.1875rem solid #121212",
  borderRadius: "0.875rem",
  padding: "0.75rem 1rem",
  boxShadow: "0.25rem 0.25rem 0 #121212",
});
const stat = (n: string, label: string, size: number, fs: number) => (
  <>
    <b style={{ fontSize: rem(size), letterSpacing: "-.04em", lineHeight: 1 }}>{n}</b>
    <span className="mono" style={{ fontSize: rem(fs), fontWeight: 700 }}>
      {label}
    </span>
  </>
);

export function Experience() {
  return (
    <div id="experience">
      <section aria-labelledby="exp-h" className="sec hidden lg:block" style={{ paddingTop: "11.875rem" }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "2rem", flexWrap: "wrap", marginBottom: "4.5rem" }}>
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
            <p style={{ margin: 0, maxWidth: "26.25rem", fontSize: "1.1875rem", lineHeight: 1.5 }}>
              Every role, newest first, printed like ticket stubs — and next to it, the work I&apos;ve pushed upstream to the tools you already use.
            </p>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(37.5rem,100%),1fr))", gap: "3.5rem", alignItems: "start" }}>
          <Win title="git log --oneline --graph career" bar="#FFD23F" dots={["#FF7AB6", "#fff", "#7CE0B3"]} bodyStyle={{ padding: "3rem 2.75rem 2.75rem", background: "#FFFCF2" }}>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "2.5rem" }}>
              {experience.map((e, i) => (
                <li key={e.hash} className="ticket lift" style={tilt(e.tilt, { ["--stub" as string]: "12.5rem", display: "flex", background: "#fff", border: "0.1875rem solid #121212", borderRadius: "1.125rem", boxShadow: "0.375rem 0.375rem 0 #121212" })}>
                  <div style={{ width: "12.5rem", flex: "none", display: "flex", flexDirection: "column", justifyContent: "center", gap: "0.5rem", padding: "1.5rem 1.375rem", background: e.c, color: e.tc, borderRight: "0.1875rem dashed #121212", borderRadius: "0.9375rem 0 0 0.9375rem" }}>
                    <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700 }}>
                      commit {e.hash}
                    </span>
                    <b style={{ fontSize: "1.625rem", letterSpacing: "-.03em", lineHeight: 1.05 }}>{e.when}</b>
                    <span className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700 }}>
                      {e.kind}
                    </span>
                  </div>
                  <div style={{ flex: 1, minWidth: 0, padding: "1.75rem 1.875rem", display: "flex", alignItems: "center", gap: "1.25rem 1.75rem", flexWrap: "wrap" }}>
                    <div style={{ flex: 1, minWidth: "15rem" }}>
                      <h3 style={{ margin: 0, fontSize: "1.875rem", letterSpacing: "-.03em", lineHeight: 1.08 }}>
                        {e.org}{" "}
                        {e.tag && (
                          <span
                            style={{
                              fontFamily: "var(--font-mono)",
                              fontSize: "0.75rem",
                              fontWeight: 700,
                              verticalAlign: "middle",
                              padding: "0.1875rem 0.625rem",
                              border: "0.125rem solid #121212",
                              borderRadius: "62.4375rem",
                              letterSpacing: 0,
                              background: i === 0 ? "#121212" : "#fff",
                              color: i === 0 ? "#FFD23F" : "#121212",
                            }}
                          >
                            {e.tag}
                          </span>
                        )}
                      </h3>
                      <p className="mono" style={{ margin: "0.5rem 0 0.75rem", fontSize: "0.8125rem", fontWeight: 700 }}>
                        {e.role}
                      </p>
                      <p style={{ margin: 0, fontSize: "1.125rem", lineHeight: 1.45 }}>{e.note}</p>
                    </div>
                    <Barcode />
                  </div>
                </li>
              ))}
            </ol>
            <p className="mono" style={{ margin: "2.5rem 0 0", fontSize: "0.8125rem" }}>
              (END) · 4 commits on branch career · HEAD → Northwind Labs
            </p>
            <Link className="btn" href="/experience" style={bigBtn("#FFD23F", "#121212", -1)}>
              Read the full story →
            </Link>
          </Win>

          <Win title="git log --author=abhay upstream" bar="#FF7AB6" dots={["#FFD23F", "#fff", "#7CE0B3"]} bodyStyle={{ padding: "3rem 2.75rem 2.75rem", background: "#FFFCF2" }}>
            <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "2.5rem" }}>
              <span style={statChip("#7CE0B3", -1.5)}>{stat("34", "merged PRs", 32, 12)}</span>
              <span style={statChip("#FFD23F", 1)}>{stat("7", "repos", 32, 12)}</span>
              <span style={statChip("#2F47D9", -0.8, "#fff")}>{stat("52", "issues triaged", 32, 12)}</span>
            </div>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "1.5rem" }}>
              {prs.map((q) => (
                <li key={q.num} className="lift" style={tilt(q.t, { background: "#fff", border: "0.1875rem solid #121212", borderRadius: "1rem", boxShadow: "0.3125rem 0.3125rem 0 #121212", padding: "1.25rem 1.375rem" })}>
                  <div className="mono" style={{ display: "flex", alignItems: "center", gap: "0.625rem", flexWrap: "wrap", fontSize: "0.8125rem", fontWeight: 700 }}>
                    <span>{q.repo}</span>
                    <span style={{ color: "#2F47D9" }}>#{q.num}</span>
                    <span style={{ ...badge(q.status === "merged"), fontSize: "0.6875rem", padding: "0.125rem 0.625rem" }}>{q.status}</span>
                    <span style={{ marginLeft: "auto", fontSize: "0.75rem" }}>{q.month}</span>
                  </div>
                  <p style={{ margin: "0.625rem 0 0.75rem", fontSize: "1.125rem", fontWeight: 700, lineHeight: 1.35, letterSpacing: "-.01em" }}>{q.title}</p>
                  <div className="mono" style={{ display: "flex", gap: "0.5rem", fontSize: "0.75rem", fontWeight: 700 }}>
                    <span style={{ background: "#7CE0B3", border: "0.125rem solid #121212", borderRadius: "0.375rem", padding: "0.0625rem 0.5rem" }}>+{q.add}</span>
                    <span style={{ background: "#FF7AB6", border: "0.125rem solid #121212", borderRadius: "0.375rem", padding: "0.0625rem 0.5rem" }}>−{q.del}</span>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mono" style={{ margin: "2.5rem 0 0", fontSize: "0.8125rem" }}>
              34 merged PRs · 7 repos · 52 issues triaged · maintainer of Patchwork
            </p>
            <Link className="btn" href="/open-source" style={bigBtn("#2F47D9", "#fff", 1)}>
              See all contributions →
            </Link>
          </Win>
        </div>
      </section>

      <section aria-labelledby="m-exp-h" className="m mx-auto w-full max-w-[45rem] lg:hidden" style={{ padding: "6rem 1rem 0" }}>
        <SecHead tag="// 03 — experience" id="m-exp-h" us="#FF7AB6">
          git log
        </SecHead>
        <Win title="git log --oneline career" bar="#FFD23F" dots={["#FF7AB6", "#fff", "#7CE0B3"]} bodyStyle={{ padding: "1.875rem 1.125rem 1.375rem", background: "#FFFCF2" }}>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "1.75rem" }}>
            {experience.map((e) => (
              <li
                key={e.hash}
                className="ticket"
                style={{ ["--stub" as string]: "3.75rem", background: "#fff", border: "0.1875rem solid #121212", borderRadius: "1rem", boxShadow: "0.3125rem 0.3125rem 0 #121212", transform: `rotate(${e.mTilt}deg)` } as CSSProperties}
              >
                <div style={{ height: "3.75rem", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem", padding: "0 1.125rem", background: e.c, color: e.tc, borderBottom: "0.1875rem dashed #121212", borderRadius: "0.8125rem 0.8125rem 0 0" }}>
                  <span className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700 }}>
                    {e.hash}
                  </span>
                  <b style={{ fontSize: "1.25rem", letterSpacing: "-.03em" }}>{e.when}</b>
                </div>
                <div style={{ padding: "1.125rem 1.125rem 1.25rem" }}>
                  <h3 style={{ margin: 0, fontSize: "1.5rem", letterSpacing: "-.03em", lineHeight: 1.1 }}>{e.org}</h3>
                  <p className="mono" style={{ margin: "0.375rem 0 0.5rem", fontSize: "0.7188rem", fontWeight: 700 }}>
                    {e.role}
                  </p>
                  <p style={{ margin: 0, fontSize: "0.9375rem", lineHeight: 1.45 }}>{e.note}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mono" style={{ margin: "1.5rem 0 0", fontSize: "0.6875rem" }}>
            (END) · 4 commits on branch career
          </p>
          <Link className="btn" href="/experience" style={bigBtnM("#FFD23F", "#121212")}>
            Read the full story →
          </Link>
        </Win>
        <Win title="git log --author=abhay upstream" bar="#FF7AB6" dots={["#FFD23F", "#fff", "#7CE0B3"]} style={{ marginTop: "2rem" }} bodyStyle={{ padding: "1.625rem 1rem 1.5rem", background: "#FFFCF2" }}>
          <div style={{ display: "flex", gap: "0.625rem", flexWrap: "wrap", marginBottom: "1.625rem" }}>
            <span style={statChipM("#7CE0B3", -1.5)}>{stat("34", "merged PRs", 24, 10.5)}</span>
            <span style={statChipM("#FFD23F", 1)}>{stat("7", "repos", 24, 10.5)}</span>
            <span style={statChipM("#2F47D9", -0.8, "#fff")}>{stat("52", "issues triaged", 24, 10.5)}</span>
          </div>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "1.25rem" }}>
            {prsMobile.map((q) => (
              <li key={q.num} style={{ background: "#fff", border: "0.1875rem solid #121212", borderRadius: "0.875rem", boxShadow: "0.25rem 0.25rem 0 #121212", padding: "1rem 1rem 1.125rem", transform: `rotate(${q.mt}deg)` }}>
                <div className="mono" style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap", fontSize: "0.7188rem", fontWeight: 700 }}>
                  <span>{q.repo}</span>
                  <span style={{ color: "#2F47D9" }}>#{q.num}</span>
                  <span style={{ marginLeft: "auto", fontSize: "0.6563rem" }}>{q.month}</span>
                </div>
                <p style={{ margin: "0.5rem 0 0.75rem", fontSize: "1rem", fontWeight: 700, lineHeight: 1.35 }}>{q.title}</p>
                <div className="mono" style={{ display: "flex", alignItems: "center", gap: "0.4375rem", flexWrap: "wrap", fontSize: "0.6875rem", fontWeight: 700 }}>
                  <span style={{ ...badge(q.status === "merged"), padding: "0.0625rem 0.5625rem" }}>{q.status}</span>
                  <span style={{ background: "#7CE0B3", border: "0.125rem solid #121212", borderRadius: "0.375rem", padding: "0.0625rem 0.4375rem" }}>+{q.add}</span>
                  <span style={{ background: "#FF7AB6", border: "0.125rem solid #121212", borderRadius: "0.375rem", padding: "0.0625rem 0.4375rem" }}>−{q.del}</span>
                </div>
              </li>
            ))}
          </ol>
          <p className="mono" style={{ margin: "1.5rem 0 0", fontSize: "0.6875rem", lineHeight: 1.5 }}>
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
