import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { profile } from "@/data/profile";
import { projects, type Project } from "@/data/projects";
import { Reveal } from "@/components/reveal";
import { FitStage } from "./fit-stage";
import { HeroVisual } from "./hero-visuals";
import { highlight } from "./highlight";

/* Case-study body — Project.dc.html <main> content, one project at a time. */

const INK = "#121212";
/** Inline style that may also set CSS custom properties (--r, --y). */
type Vars = CSSProperties & Record<`--${string}`, string>;
const mono = "var(--font-mono)";

/** Title bar with three dots and a centred label — the design's `.bar` markup. */
function Bar({ style, dots, children, right }: { style: CSSProperties; dots: [string, string, string]; children: ReactNode; right?: ReactNode }) {
  return (
    <div className="bar" style={style}>
      {dots.map((d, i) => (
        <span key={i} className="dot" style={{ background: d }} />
      ))}
      <span style={{ flex: 1, textAlign: "center", minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{children}</span>
      {right}
    </div>
  );
}
const D3: [string, string, string] = ["#FF7AB6", "#FFD23F", "#7CE0B3"];

function SecHead({ tag, id, children, us, aside, mb = "mb-12 md:mb-16" }: { tag: string; id: string; children: ReactNode; us: string; aside?: ReactNode; mb?: string }) {
  const head = (
    <div>
      <span className="tag">{tag}</span>
      <h2 id={id} className="h2">
        {children}
        <span className="us" style={{ background: us }}>
          _
        </span>
      </h2>
    </div>
  );
  if (!aside) return <Reveal className={mb}>{head}</Reveal>;
  return (
    <Reveal className={mb}>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "2rem", flexWrap: "wrap" }}>
        {head}
        {aside}
      </div>
    </Reveal>
  );
}

const fileIcon = (
  <svg aria-hidden="true" width="1.0625rem" height="1.0625rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
    <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
    <path d="M14 3v5h5" />
  </svg>
);

const tabRot = [1, -1, 0.8, -0.6, 1.2, -0.8, 0.6, -1.2, 0.9];

/* ───────────────────────── crumb + file-tab switcher ───────────────────────── */
function Switcher({ p }: { p: Project }) {
  return (
    <section id="case" aria-label="Choose a project" className="sec pt-10 md:pt-16" style={{ scrollMarginTop: "5.625rem" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1.25rem", flexWrap: "wrap" }}>
        <Link
          className="btn mono"
          href="/#work"
          style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.625rem", minHeight: "3rem", padding: "0 1.125rem", background: "#fff", border: `0.1875rem solid ${INK}`, borderRadius: "62.4375rem", fontSize: "0.9375rem", fontWeight: 700, boxShadow: `0.25rem 0.25rem 0 ${INK}` }}
        >
          <svg aria-hidden="true" width="1.125rem" height="1.125rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 12H5M11 6l-6 6 6 6" />
          </svg>
          cd ..
        </Link>
        <span className="mono" style={{ fontSize: "0.875rem", color: "#4A4A4A", overflowWrap: "anywhere" }}>
          ~/abhay/projects/<b style={{ color: INK, background: "#FFD23F", padding: "0.0625rem 0.375rem", borderRadius: "0.25rem" }}>{p.file}</b> · {p.size} · case study {p.num} of {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      <nav aria-label="Projects" className="ftabs">
        {projects.map((t, i) => {
          const on = t.id === p.id;
          const style: Vars = on
            ? { background: t.accent, color: t.fg, "--y": "-0.5rem", "--r": "-1.5deg", boxShadow: `0.25rem -0.125rem 0 ${INK}` }
            : { background: "#fff", color: INK, "--r": `${tabRot[i]}deg` };
          return (
            <Link key={t.id} href={`/work/${t.id}`} scroll={false} className="ftab" aria-current={on ? "page" : undefined} style={style}>
              {fileIcon}
              {t.file}
              <span style={{ width: "0.625rem", height: "0.625rem", borderRadius: "50%", border: "0.125rem solid currentColor", background: on ? "currentColor" : undefined }} />
            </Link>
          );
        })}
      </nav>
      <div style={{ height: "0.1875rem", background: INK, borderRadius: "0.125rem" }} />
      <p className="mono" style={{ margin: "1rem 0 0 0.75rem", fontSize: "0.8125rem", color: "#4A4A4A" }}>
        {projects.length} files open · click a tab, or use prev / next at the bottom of the page
      </p>
    </section>
  );
}

/* ───────────────────────── hero ───────────────────────── */
const chipBg = ["#FFD23F", "#fff", "#FF7AB6", "#7CE0B3", "#FFFCF2", "#FFD23F"];
const chipRot = [-2, 1.5, -1, 2, -1.5, 1];
const card: CSSProperties = { border: `0.1875rem solid ${INK}`, borderRadius: "1.125rem", boxShadow: `0.3125rem 0.3125rem 0 ${INK}`, padding: "1.25rem 1.375rem" };
const lbl: CSSProperties = { fontSize: "0.6875rem", fontWeight: 700 };
const heroBtn: CSSProperties = { textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.625rem", minHeight: "3.375rem", padding: "0 1.375rem", border: `0.1875rem solid ${INK}`, borderRadius: "0.875rem", fontWeight: 700, fontSize: "1.125rem", boxShadow: `0.3125rem 0.3125rem 0 ${INK}` };

function Hero({ p }: { p: Project }) {
  return (
    <section aria-labelledby="case-h" className="sec pt-14 md:pt-[5.5rem]">
      <div className="gap-10 md:gap-16" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 40rem", minWidth: 0 }}>
          <span className="tag">
            {`// case ${p.num} — ${p.typeLabel} · ${p.year}`}
          </span>
          <h1 id="case-h" className="case-h1" style={{ margin: "1.375rem 0 0", lineHeight: 0.86, letterSpacing: "-.06em", fontWeight: 700, overflowWrap: "anywhere" }}>
            {p.name}
            <span className="us" style={{ background: p.accent, color: p.fg, fontSize: ".38em", verticalAlign: ".9em", transform: "rotate(-6deg)" }}>
              .md
            </span>
          </h1>
          <p style={{ margin: "2.5rem 0 0", fontSize: "clamp(1.625rem,2.4vw,2.25rem)", lineHeight: 1.18, fontWeight: 700, letterSpacing: "-.025em", maxWidth: "26ch" }}>{p.oneliner}</p>
          <p
            style={{ margin: "1.625rem 0 0", alignSelf: "flex-start", display: "inline-block", background: "#FFD23F", border: `0.1875rem solid ${INK}`, borderRadius: "0.875rem", padding: "0.75rem 1.125rem", fontWeight: 700, fontSize: "1.1875rem", lineHeight: 1.35, boxShadow: `0.25rem 0.25rem 0 ${INK}`, transform: "rotate(-.8deg)" }}
          >
            &gt; {p.result}
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "2.5rem" }}>
            {p.liveHref && (
              <a className="btn" href={p.liveHref} target="_blank" rel="noreferrer" style={{ ...heroBtn, background: "#2F47D9", color: "#fff" }}>
                <svg aria-hidden="true" width="1.25rem" height="1.25rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17L17 7M8 7h9v9" />
                </svg>
                Live · {p.liveLabel}
              </a>
            )}
            <a className="btn" href={p.srcHref} target="_blank" rel="noreferrer" style={{ ...heroBtn, background: "#fff", color: INK }}>
              <svg aria-hidden="true" width="1.25rem" height="1.25rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
              </svg>
              Source · {p.srcLabel}
            </a>
          </div>
        </div>
        <div className="grid grid-cols-1 min-[32.5rem]:grid-cols-2 pt-4 md:pt-14" style={{ flex: "1 1 23.75rem", minWidth: 0, gap: "1.375rem" }}>
          <div className="lift" style={{ ...card, "--r": "-2deg", background: "#FF7AB6", gridColumn: "1 / -1" } as Vars}>
            <span className="mono" style={lbl}>MY ROLE</span>
            <b style={{ display: "block", fontSize: "1.625rem", letterSpacing: "-.02em", lineHeight: 1.15, marginTop: "0.375rem" }}>{p.role}</b>
          </div>
          <div className="lift" style={{ ...card, "--r": "1.5deg", background: "#fff" } as Vars}>
            <span className="mono" style={lbl}>TIMELINE</span>
            <b style={{ display: "block", fontSize: "1.3125rem", lineHeight: 1.2, marginTop: "0.375rem" }}>{p.when}</b>
          </div>
          <div className="lift" style={{ ...card, "--r": "-1deg", background: "#7CE0B3" } as Vars}>
            <span className="mono" style={lbl}>TEAM</span>
            <b style={{ display: "block", fontSize: "1.3125rem", lineHeight: 1.2, marginTop: "0.375rem" }}>{p.team}</b>
          </div>
          <div className="lift" style={{ ...card, "--r": ".8deg", background: "#2F47D9", color: "#fff", gridColumn: "1 / -1" } as Vars}>
            <span className="mono" style={lbl}>STACK</span>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "0.75rem" }}>
              {p.stack.map((s, i) => (
                <span
                  key={s}
                  style={{ fontFamily: mono, fontSize: "0.8125rem", fontWeight: 700, background: chipBg[i % 6], color: INK, border: `0.1563rem solid ${INK}`, borderRadius: "62.4375rem", padding: "0.3125rem 0.75rem", transform: `rotate(${chipRot[i % 6]}deg)`, display: "inline-block" }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Reveal>
        <div className="win mt-14 md:mt-[5.5rem]" style={{ boxShadow: `0.625rem 0.625rem 0 ${INK}` }}>
          <Bar
            style={{ background: p.accent, color: p.fg }}
            dots={D3}
            right={
              <span className="hidden sm:inline" style={{ background: "#fff", color: INK, border: `0.125rem solid ${INK}`, borderRadius: "62.4375rem", padding: "0.125rem 0.625rem", fontSize: "0.6875rem", whiteSpace: "nowrap" }}>
                screenshot · redrawn
              </span>
            }
          >
            {p.url}
          </Bar>
          <FitStage>
            <HeroVisual id={p.id} />
          </FitStage>
        </div>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── 01 context ───────────────────────── */
const conBg = ["#FFD23F", "#fff", "#7CE0B3", "#FF7AB6", "#fff", "#FFD23F"];
const conRot = [-1.5, 1, -0.5, 1.5, -1, 0.8];
const didBg = ["#FFD23F", "#FF7AB6", "#7CE0B3", "#2F47D9", "#fff", "#FFD23F"];

function Problem({ p }: { p: Project }) {
  return (
    <section aria-labelledby="prob-h" className="sec work-sec">
      <SecHead tag="// 01 — context" id="prob-h" us="#FF7AB6">
        the problem
      </SecHead>
      <div className="gap-10 md:gap-14" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(35rem,100%),1fr))", alignItems: "start" }}>
        <div className="win lift" style={{ "--r": "-.5deg" } as Vars}>
          <Bar style={{ background: "#FFD23F" }} dots={["#FF7AB6", "#fff", "#7CE0B3"]}>
            cat problem.md
          </Bar>
          <div className="wp" style={{ padding: "2.75rem 3rem 3rem" }}>
            {p.problem.map((t, i) => (
              <p key={i} style={{ margin: "0 0 1.25rem", fontSize: "1.1875rem", lineHeight: 1.6 }}>
                {t}
              </p>
            ))}
            <div className="mono" style={{ marginTop: "1.875rem", fontSize: "0.8125rem", fontWeight: 700 }}>
              <span style={{ background: INK, color: "#FFFCF2", padding: "0.1875rem 0.5625rem", borderRadius: "0.3125rem" }}>## constraints</span>
            </div>
            <ul style={{ listStyle: "none", margin: "1.25rem 0 0", padding: 0, display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              {p.constraints.map((c, i) => (
                <li
                  key={c}
                  style={{ fontFamily: mono, fontSize: "0.875rem", fontWeight: 700, background: conBg[i % 6], border: `0.1563rem solid ${INK}`, borderRadius: "0.625rem", padding: "0.5rem 0.8125rem", boxShadow: `0.1875rem 0.1875rem 0 ${INK}`, transform: `rotate(${conRot[i % 6]}deg)` }}
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="win lift" style={{ "--r": ".5deg" } as Vars}>
          <Bar style={{ background: "#2F47D9", color: "#fff" }} dots={D3}>
            ./my-role.sh --verbose
          </Bar>
          <div className="wp" style={{ padding: "2.5rem 2.75rem 2.75rem" }}>
            <p className="mono" style={{ margin: "0 0 1.5rem", fontSize: "0.875rem" }}>
              <b style={{ color: "#2F47D9" }}>abhay@os</b> ~ % what did I actually do?
            </p>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "1.125rem" }}>
              {p.did.map((t, i) => {
                const c = didBg[i];
                return (
                  <li key={i} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                    <span
                      style={{ width: "2.75rem", height: "2.75rem", flex: "none", borderRadius: "50%", background: c, color: c === "#2F47D9" ? "#fff" : INK, border: `0.1875rem solid ${INK}`, display: "grid", placeItems: "center", fontFamily: mono, fontWeight: 700, fontSize: "0.875rem", boxShadow: `0.125rem 0.125rem 0 ${INK}` }}
                    >
                      0{i + 1}
                    </span>
                    <span style={{ fontSize: "1.125rem", lineHeight: 1.5, paddingTop: "0.375rem" }}>{t}</span>
                  </li>
                );
              })}
            </ol>
            <p className="mono" style={{ margin: "1.75rem 0 0", fontSize: "0.8125rem", borderTop: `0.1875rem dashed ${INK}`, paddingTop: "1rem" }}>
              <b style={{ background: "#7CE0B3", padding: "0.0625rem 0.375rem", borderRadius: "0.25rem" }}>[ ok ]</b> exit 0 · {p.did.length} tasks · owner: abhay
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 02 results ───────────────────────── */
const resBg: [string, string][] = [
  ["#FFD23F", INK],
  ["#2F47D9", "#fff"],
  ["#FF7AB6", INK],
];
const resRot = [-1.6, 1.2, -0.8];

function Results({ p }: { p: Project }) {
  return (
    <section aria-labelledby="res-h" className="sec work-sec">
      <SecHead
        tag="// 02 — results"
        id="res-h"
        us="#7CE0B3"
        mb="mb-12 md:mb-[4.5rem]"
        aside={<p style={{ margin: 0, maxWidth: "26.25rem", fontSize: "1.1875rem", lineHeight: 1.5 }}>Three numbers I&apos;d put on a slide. Measured in production, not in a benchmark I wrote the night before.</p>}
      >
        what moved
      </SecHead>
      <Reveal stagger>
        <div className="gap-8 md:gap-12" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(21.25rem,100%),1fr))" }}>
          {p.results.map(([k, v, l, sub], i) => (
            <div key={k} data-reveal>
              <div
                className="lift"
                style={{ "--r": `${resRot[i]}deg`, background: resBg[i][0], color: resBg[i][1], border: `0.1875rem solid ${INK}`, borderRadius: "1.5rem", boxShadow: `0.4375rem 0.4375rem 0 ${INK}`, padding: "2.125rem 2.125rem 2.375rem", height: "100%" } as Vars}
              >
                <span className="mono" style={{ fontSize: "0.8125rem", fontWeight: 700 }}>{k}</span>
                <b className="res-num" style={{ display: "block", lineHeight: 0.95, letterSpacing: "-.055em", marginTop: "0.875rem" }}>{v}</b>
                <b style={{ display: "block", fontSize: "1.375rem", letterSpacing: "-.01em", marginTop: "1rem" }}>{l}</b>
                <span style={{ display: "block", fontSize: "1rem", lineHeight: 1.45, marginTop: "0.5rem" }}>{sub}</span>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── 03 architecture ───────────────────────── */
const laneBg = ["#FFD23F", "#FF7AB6", "#7CE0B3", "#2F47D9", "#fff"];

function Architecture({ p }: { p: Project }) {
  const nodeCount = p.arch.reduce((n, a) => n + a.nodes.length, 0);
  return (
    <section aria-labelledby="arch-h" className="sec work-sec">
      <SecHead tag="// 03 — architecture" id="arch-h" us="#FFD23F" aside={<p style={{ margin: 0, maxWidth: "27.5rem", fontSize: "1.1875rem", lineHeight: 1.5 }}>{p.archNote}</p>}>
        how it fits
      </SecHead>
      <div className="win">
        <Bar style={{ background: "#7CE0B3" }} dots={["#FF7AB6", "#FFD23F", "#fff"]} right={<span className="hidden sm:inline" style={{ whiteSpace: "nowrap" }}>{`${nodeCount} nodes · ${p.arch.length - 1} edges`}</span>}>
          open architecture.excalidraw — {p.id}
        </Bar>
        <div className="wp" style={{ padding: "3.5rem 3rem 3.25rem", backgroundColor: "#FFFCF2", backgroundImage: "radial-gradient(#DED5BB 0.0875rem,transparent 0.0875rem)", backgroundSize: "1.5rem 1.5rem" }}>
          <div className="arch-row">
            {p.arch.map((a, i) => {
              const lc = laneBg[i % laneBg.length];
              const hasArrow = i < p.arch.length - 1;
              return (
                <div key={a.lane} style={{ display: "contents" }}>
                  <div className="arch-lane" style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: "1rem", border: `0.1875rem dashed ${INK}`, borderRadius: "1.125rem", padding: "1.125rem 1rem 1.25rem", background: "rgba(255,255,255,.65)" }}>
                    <span
                      className="mono"
                      style={{ alignSelf: "flex-start", fontSize: "0.75rem", fontWeight: 700, background: lc, color: lc === "#2F47D9" ? "#fff" : INK, border: `0.1563rem solid ${INK}`, borderRadius: "0.5rem", padding: "0.1875rem 0.625rem", transform: "rotate(-2deg)" }}
                    >
                      {a.lane}
                    </span>
                    {a.nodes.map(([t, sub], j) => (
                      <div
                        key={t}
                        style={{
                          background: j === 0 ? "#fff" : "#FFFCF2",
                          border: `0.1875rem solid ${INK}`,
                          borderRadius: "0.875rem",
                          padding: "0.875rem 0.875rem",
                          boxShadow: `0.25rem 0.25rem 0 ${INK}`,
                          ...(j === 0 ? { borderTop: `0.5rem solid ${lc === "#fff" ? INK : lc}` } : null),
                        }}
                      >
                        <b style={{ display: "block", fontSize: "1.0625rem", lineHeight: 1.2 }}>{t}</b>
                        <span className="mono" style={{ display: "block", fontSize: "0.7188rem", marginTop: "0.3125rem", lineHeight: 1.35 }}>{sub}</span>
                      </div>
                    ))}
                  </div>
                  {hasArrow && (
                    <div className="arch-arrow">
                      <span className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700, background: "#fff", border: `0.125rem solid ${INK}`, borderRadius: "62.4375rem", padding: "0.125rem 0.5625rem", whiteSpace: "nowrap" }}>{a.via}</span>
                      <svg aria-hidden="true" width="4.625rem" height="1.625rem" viewBox="0 0 80 26">
                        <path d="M2 13H70" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
                        <path d="M60 3l12 10-12 10" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <svg aria-hidden="true" width="4.625rem" height="1.625rem" viewBox="0 0 80 26">
                        <path d="M78 13H10" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 6" />
                        <path d="M20 5l-10 8 10 8" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mono" style={{ display: "flex", gap: "1.75rem", flexWrap: "wrap", marginTop: "2.125rem", fontSize: "0.8125rem", alignItems: "center" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
              <svg aria-hidden="true" width="2.5rem" height="0.75rem" viewBox="0 0 40 12">
                <path d="M2 6H34M28 1l6 5-6 5" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              request / write path
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem" }}>
              <svg aria-hidden="true" width="2.5rem" height="0.75rem" viewBox="0 0 40 12">
                <path d="M38 6H6M12 1L6 6l6 5" fill="none" stroke={INK} strokeWidth="2.5" strokeDasharray="4 4" strokeLinecap="round" />
              </svg>
              response / events back
            </span>
            <span style={{ marginLeft: "auto", background: "#FFD23F", border: `0.1563rem solid ${INK}`, borderRadius: "0.625rem", padding: "0.375rem 0.75rem", fontWeight: 700, boxShadow: `0.1875rem 0.1875rem 0 ${INK}`, transform: "rotate(-1.5deg)" }}>{p.archTip}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 04 decisions ───────────────────────── */
const decBg = ["#FFD23F", "#7CE0B3", "#FF7AB6"];
const decRot = [-0.8, 0.6, -0.4];
const pillLbl: CSSProperties = { fontSize: "0.6875rem", fontWeight: 700, border: `0.125rem solid ${INK}`, borderRadius: "62.4375rem", padding: "0.125rem 0.625rem" };

function Decisions({ p }: { p: Project }) {
  return (
    <section aria-labelledby="dec-h" className="sec work-sec">
      <SecHead tag="// 04 — key decisions" id="dec-h" us="#FF7AB6">
        git blame me
      </SecHead>
      <div className="gap-8 md:gap-12" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(23.75rem,100%),1fr))", alignItems: "start" }}>
        {p.decisions.map((d, i) => (
          <article key={d.choice} className="win lift" style={{ "--r": `${decRot[i]}deg` } as Vars}>
            <Bar style={{ background: decBg[i] }} dots={D3}>
              adr-00{i + 1}.md
            </Bar>
            <div style={{ padding: "2rem 2rem 2.25rem", display: "flex", flexDirection: "column", gap: "1.375rem" }} className="wp">
              <div>
                <span className="mono" style={{ ...pillLbl, background: "#7CE0B3" }}>CHOSE</span>
                <h3 style={{ margin: "0.75rem 0 0", fontSize: "1.75rem", lineHeight: 1.12, letterSpacing: "-.025em" }}>{d.choice}</h3>
              </div>
              <div>
                <span className="mono" style={{ ...pillLbl, background: "#FF7AB6" }}>REJECTED</span>
                <p style={{ margin: "0.75rem 0 0", fontSize: "1.1875rem", fontWeight: 700, textDecoration: "line-through", textDecorationThickness: "0.1875rem", textDecorationColor: "#FF7AB6" }}>{d.over}</p>
              </div>
              <div style={{ borderTop: `0.1875rem dashed ${INK}`, paddingTop: "1.125rem" }}>
                <span className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700 }}>TRADE-OFF</span>
                <p style={{ margin: "0.5rem 0 0", fontSize: "1.0625rem", lineHeight: 1.55 }}>{d.trade}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* ───────────────────────── 05 code + lessons ───────────────────────── */
function CodeAndLessons({ p }: { p: Project }) {
  return (
    <section aria-labelledby="code-h" className="sec work-sec">
      <SecHead tag="// 05 — under the hood" id="code-h" us="#7CE0B3">
        the good bit
      </SecHead>
      <div className="gap-10 md:gap-14" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(35rem,100%),1fr))", alignItems: "start" }}>
        <div className="win" style={{ boxShadow: `0.625rem 0.625rem 0 ${INK}` }}>
          <Bar
            style={{ background: "#fff" }}
            dots={D3}
            right={<span style={{ background: "#2F47D9", color: "#fff", border: `0.125rem solid ${INK}`, borderRadius: "62.4375rem", padding: "0.125rem 0.625rem", fontSize: "0.6875rem", whiteSpace: "nowrap" }}>{p.codeLang}</span>}
          >
            vim {p.codeFile}
          </Bar>
          <div style={{ padding: "1.625rem 0 1.625rem", background: "#fff", overflowX: "auto" }} tabIndex={0} role="region" aria-label={`${p.codeFile} source`}>
            {p.code.map((line, i) => (
              <div key={i} className="code" style={{ display: "flex" }}>
                <span style={{ width: "3.5rem", flex: "none", textAlign: "right", paddingRight: "1.125rem", color: "#6A6A6A", userSelect: "none" }}>{i + 1}</span>
                <span style={{ paddingRight: "1.125rem" }}>
                  {highlight(line, p.lang).map((k, j) => (
                    <span key={j} style={k.s}>
                      {k.t}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </div>
          <div className="mono" style={{ display: "flex", justifyContent: "space-between", gap: "0.75rem", padding: "0.625rem 1.125rem", borderTop: `0.1875rem solid ${INK}`, background: INK, color: "#FFFCF2", fontSize: "0.75rem", fontWeight: 700 }}>
            <span style={{ minWidth: 0, overflowWrap: "anywhere" }}>
              <span style={{ background: "#FFD23F", color: INK, padding: "0.0625rem 0.4375rem", borderRadius: "0.25rem" }}>NORMAL</span> {p.codeFile}
            </span>
            <span style={{ whiteSpace: "nowrap" }}>{p.code.length} lines · utf-8</span>
          </div>
          <p style={{ margin: 0, padding: "1.25rem 1.5rem", fontSize: "1rem", lineHeight: 1.5, borderTop: `0.1875rem solid ${INK}`, background: "#FFFCF2" }}>{p.codeNote}</p>
        </div>
        <div className="win lift" style={{ "--r": "1deg" } as Vars}>
          <Bar style={{ background: "#FFD23F" }} dots={["#FF7AB6", "#fff", "#7CE0B3"]}>
            less lessons.txt
          </Bar>
          <div className="wp" style={{ padding: "2.5rem 2.75rem 2.75rem", background: "#fff", backgroundImage: "repeating-linear-gradient(#fff 0 2.4375rem,#E9E1C9 2.4375rem 2.5625rem)" }}>
            <p style={{ margin: "0 0 1.625rem", fontSize: "clamp(1.625rem,2.2vw,2rem)", fontWeight: 700, letterSpacing: "-.025em", lineHeight: 1.15 }}>
              If I built it again,{" "}
              <span style={{ background: "#FF7AB6", border: `0.1875rem solid ${INK}`, borderRadius: "0.625rem", padding: "0 .12em", display: "inline-block", transform: "rotate(-1.5deg)" }}>I&apos;d change…</span>
            </p>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "1.625rem" }}>
              {p.lessons.map(([h, t], i) => (
                <li key={h} style={{ display: "flex", gap: "1rem", alignItems: "flex-start" }}>
                  <span className="mono" style={{ flex: "none", fontSize: "0.875rem", fontWeight: 700, background: INK, color: "#FFD23F", borderRadius: "0.5rem", padding: "0.3125rem 0.5625rem", marginTop: "0.125rem" }}>
                    L{i + 1}
                  </span>
                  <span>
                    <b style={{ display: "block", fontSize: "1.25rem", lineHeight: 1.25 }}>{h}</b>
                    <span style={{ display: "block", fontSize: "1.0625rem", lineHeight: 1.55, marginTop: "0.375rem" }}>{t}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mono" style={{ margin: "1.875rem 0 0", fontSize: "0.8125rem", fontWeight: 700 }}>
              lessons.txt (END) — press q to quit
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 06 timeline ───────────────────────── */
const tlBg = ["#FFD23F", "#FF7AB6", "#7CE0B3", "#2F47D9", INK];

function Timeline({ p }: { p: Project }) {
  return (
    <section aria-labelledby="tl-h" className="sec work-sec">
      <SecHead
        tag="// 06 — timeline"
        id="tl-h"
        us="#FFD23F"
        aside={
          <p className="mono" style={{ margin: 0, fontSize: "0.9375rem", fontWeight: 700 }}>
            {p.when}
          </p>
        }
      >
        git log --since
      </SecHead>
      <div className="win">
        <Bar style={{ background: "#FF7AB6" }} dots={["#FFD23F", "#fff", "#7CE0B3"]}>
          git log --reverse --format=milestone {p.id}
        </Bar>
        <ol className="wp" style={{ listStyle: "none", margin: 0, padding: "4rem 3rem 3.5rem", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(12.5rem,100%),1fr))", gap: "2.25rem", position: "relative", background: "#FFFCF2" }}>
          <li aria-hidden="true" className="tl-line" style={{ position: "absolute", left: "3rem", right: "3rem", top: "5.3125rem", height: "0.25rem", background: INK, borderRadius: "0.125rem" }} />
          {p.tl.map(([when, what, note], i) => {
            const c = tlBg[i % 5];
            const last = i === p.tl.length - 1;
            return (
              <li key={i} style={{ position: "relative", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <span
                  style={{ width: "2.875rem", height: "2.875rem", borderRadius: "50%", background: last ? INK : c, color: last ? "#FFD23F" : c === "#2F47D9" ? "#fff" : INK, border: `0.1875rem solid ${INK}`, display: "grid", placeItems: "center", fontFamily: mono, fontWeight: 700, fontSize: "0.8125rem", boxShadow: `0.1875rem 0.1875rem 0 ${INK}`, position: "relative", zIndex: 1 }}
                >
                  0{i + 1}
                </span>
                <span className="mono" style={{ fontSize: "0.8125rem", fontWeight: 700, marginTop: "0.625rem" }}>{when}</span>
                <b style={{ fontSize: "1.375rem", lineHeight: 1.15, letterSpacing: "-.015em" }}>{what}</b>
                <span style={{ fontSize: "1rem", lineHeight: 1.5 }}>{note}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ───────────────────────── prev / next ───────────────────────── */
const bottomBtn: CSSProperties = { textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.625rem", minHeight: "3.25rem", padding: "0 1.375rem", border: `0.1875rem solid ${INK}`, borderRadius: "0.875rem", fontWeight: 700, fontSize: "0.9375rem", boxShadow: `0.25rem 0.25rem 0 ${INK}` };

function PrevNext({ prev, next }: { prev: Project; next: Project }) {
  return (
    <section aria-label="More case studies" className="sec work-sec pb-20 md:pb-[7.5rem]">
      <div className="gap-6 md:gap-10" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(27.5rem,100%),1fr))" }}>
        <Link className="navbtn" href={`/work/${prev.id}`} style={{ background: "#fff", color: INK }}>
          <span className="mono" style={{ fontSize: "0.875rem", fontWeight: 700 }}>← prev: {prev.file}</span>
          <b style={{ fontSize: "clamp(2.5rem,4vw,3.75rem)", letterSpacing: "-.04em", lineHeight: 1 }}>{prev.name}</b>
          <span style={{ fontSize: "1.0625rem" }}>{prev.oneliner}</span>
        </Link>
        <Link className="navbtn" href={`/work/${next.id}`} style={{ background: next.accent, color: next.fg, alignItems: "flex-end" }}>
          <span className="mono" style={{ fontSize: "0.875rem", fontWeight: 700, alignSelf: "flex-end" }}>next: {next.file} →</span>
          <b style={{ fontSize: "clamp(2.5rem,4vw,3.75rem)", letterSpacing: "-.04em", lineHeight: 1, alignSelf: "flex-end", textAlign: "right" }}>{next.name}</b>
          <span style={{ fontSize: "1.0625rem", alignSelf: "flex-end", textAlign: "right" }}>{next.oneliner}</span>
        </Link>
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap", marginTop: "3.5rem" }}>
        <Link className="btn mono" href="/#work" style={{ ...bottomBtn, background: "#FFD23F" }}>
          cd ~/work
        </Link>
        <Link className="btn mono" href="/#contact" style={{ ...bottomBtn, background: "#2F47D9", color: "#fff" }}>
          ./contact — {profile.email}
        </Link>
      </div>
    </section>
  );
}

export function CaseStudy({ p, prev, next }: { p: Project; prev: Project; next: Project }) {
  return (
    <div className="work" style={{ color: INK, overflowX: "clip" }}>
      <Switcher p={p} />
      <div id="case-body" role="region" aria-label={`${p.name} case study`}>
        <div key={p.id} className="swap">
          <Hero p={p} />
          <Problem p={p} />
          <Results p={p} />
          <Architecture p={p} />
          <Decisions p={p} />
          <CodeAndLessons p={p} />
          <Timeline p={p} />
        </div>
      </div>
      <PrevNext prev={prev} next={next} />
    </div>
  );
}
