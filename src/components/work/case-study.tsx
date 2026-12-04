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
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 32, flexWrap: "wrap" }}>
        {head}
        {aside}
      </div>
    </Reveal>
  );
}

const fileIcon = (
  <svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
    <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
    <path d="M14 3v5h5" />
  </svg>
);

const tabRot = [1, -1, 0.8, -0.6, 1.2, -0.8];

/* ───────────────────────── crumb + file-tab switcher ───────────────────────── */
function Switcher({ p }: { p: Project }) {
  return (
    <section id="case" aria-label="Choose a project" className="sec pt-10 md:pt-16" style={{ scrollMarginTop: 90 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap" }}>
        <Link
          className="btn mono"
          href="/#work"
          style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, minHeight: 48, padding: "0 18px", background: "#fff", border: `3px solid ${INK}`, borderRadius: 999, fontSize: 15, fontWeight: 700, boxShadow: `4px 4px 0 ${INK}` }}
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 12H5M11 6l-6 6 6 6" />
          </svg>
          cd ..
        </Link>
        <span className="mono" style={{ fontSize: 14, color: "#4A4A4A", overflowWrap: "anywhere" }}>
          ~/abhay/projects/<b style={{ color: INK, background: "#FFD23F", padding: "1px 6px", borderRadius: 4 }}>{p.file}</b> · {p.size} · case study {p.num} of 06
        </span>
      </div>

      <nav aria-label="Projects" className="ftabs">
        {projects.map((t, i) => {
          const on = t.id === p.id;
          const style: Vars = on
            ? { background: t.accent, color: t.fg, "--y": "-8px", "--r": "-1.5deg", boxShadow: `4px -2px 0 ${INK}` }
            : { background: "#fff", color: INK, "--r": `${tabRot[i]}deg` };
          return (
            <Link key={t.id} href={`/work/${t.id}`} scroll={false} className="ftab" aria-current={on ? "page" : undefined} style={style}>
              {fileIcon}
              {t.file}
              <span style={{ width: 10, height: 10, borderRadius: "50%", border: "2px solid currentColor", background: on ? "currentColor" : undefined }} />
            </Link>
          );
        })}
      </nav>
      <div style={{ height: 3, background: INK, borderRadius: 2 }} />
      <p className="mono" style={{ margin: "16px 0 0 12px", fontSize: 13, color: "#4A4A4A" }}>
        6 files open · click a tab, or use prev / next at the bottom of the page
      </p>
    </section>
  );
}

/* ───────────────────────── hero ───────────────────────── */
const chipBg = ["#FFD23F", "#fff", "#FF7AB6", "#7CE0B3", "#FFFCF2", "#FFD23F"];
const chipRot = [-2, 1.5, -1, 2, -1.5, 1];
const card: CSSProperties = { border: `3px solid ${INK}`, borderRadius: 18, boxShadow: `5px 5px 0 ${INK}`, padding: "20px 22px" };
const lbl: CSSProperties = { fontSize: 11, fontWeight: 700 };
const heroBtn: CSSProperties = { textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, minHeight: 54, padding: "0 22px", border: `3px solid ${INK}`, borderRadius: 14, fontWeight: 700, fontSize: 18, boxShadow: `5px 5px 0 ${INK}` };

function Hero({ p }: { p: Project }) {
  return (
    <section aria-labelledby="case-h" className="sec pt-14 md:pt-[88px]">
      <div className="gap-10 md:gap-16" style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start" }}>
        <div style={{ flex: "1 1 640px", minWidth: 0 }}>
          <span className="tag">
            {`// case ${p.num} — ${p.typeLabel} · ${p.year}`}
          </span>
          <h1 id="case-h" className="case-h1" style={{ margin: "22px 0 0", lineHeight: 0.86, letterSpacing: "-.06em", fontWeight: 700, overflowWrap: "anywhere" }}>
            {p.name}
            <span className="us" style={{ background: p.accent, color: p.fg, fontSize: ".38em", verticalAlign: ".9em", transform: "rotate(-6deg)" }}>
              .md
            </span>
          </h1>
          <p style={{ margin: "40px 0 0", fontSize: "clamp(26px,2.4vw,36px)", lineHeight: 1.18, fontWeight: 700, letterSpacing: "-.025em", maxWidth: "26ch" }}>{p.oneliner}</p>
          <p
            style={{ margin: "26px 0 0", alignSelf: "flex-start", display: "inline-block", background: "#FFD23F", border: `3px solid ${INK}`, borderRadius: 14, padding: "12px 18px", fontWeight: 700, fontSize: 19, lineHeight: 1.35, boxShadow: `4px 4px 0 ${INK}`, transform: "rotate(-.8deg)" }}
          >
            &gt; {p.result}
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 40 }}>
            <a className="btn" href={p.liveHref} target="_blank" rel="noreferrer" style={{ ...heroBtn, background: "#2F47D9", color: "#fff" }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
              Live · {p.liveLabel}
            </a>
            <a className="btn" href={p.srcHref} target="_blank" rel="noreferrer" style={{ ...heroBtn, background: "#fff", color: INK }}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
              </svg>
              Source · {p.srcLabel}
            </a>
          </div>
        </div>
        <div className="grid grid-cols-1 min-[520px]:grid-cols-2 pt-4 md:pt-14" style={{ flex: "1 1 380px", minWidth: 0, gap: 22 }}>
          <div className="lift" style={{ ...card, "--r": "-2deg", background: "#FF7AB6", gridColumn: "1 / -1" } as Vars}>
            <span className="mono" style={lbl}>MY ROLE</span>
            <b style={{ display: "block", fontSize: 26, letterSpacing: "-.02em", lineHeight: 1.15, marginTop: 6 }}>{p.role}</b>
          </div>
          <div className="lift" style={{ ...card, "--r": "1.5deg", background: "#fff" } as Vars}>
            <span className="mono" style={lbl}>TIMELINE</span>
            <b style={{ display: "block", fontSize: 21, lineHeight: 1.2, marginTop: 6 }}>{p.when}</b>
          </div>
          <div className="lift" style={{ ...card, "--r": "-1deg", background: "#7CE0B3" } as Vars}>
            <span className="mono" style={lbl}>TEAM</span>
            <b style={{ display: "block", fontSize: 21, lineHeight: 1.2, marginTop: 6 }}>{p.team}</b>
          </div>
          <div className="lift" style={{ ...card, "--r": ".8deg", background: "#2F47D9", color: "#fff", gridColumn: "1 / -1" } as Vars}>
            <span className="mono" style={lbl}>STACK</span>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 12 }}>
              {p.stack.map((s, i) => (
                <span
                  key={s}
                  style={{ fontFamily: mono, fontSize: 13, fontWeight: 700, background: chipBg[i % 6], color: INK, border: `2.5px solid ${INK}`, borderRadius: 999, padding: "5px 12px", transform: `rotate(${chipRot[i % 6]}deg)`, display: "inline-block" }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <Reveal>
        <div className="win mt-14 md:mt-[88px]" style={{ boxShadow: `10px 10px 0 ${INK}` }}>
          <Bar
            style={{ background: p.accent, color: p.fg }}
            dots={D3}
            right={
              <span className="hidden sm:inline" style={{ background: "#fff", color: INK, border: `2px solid ${INK}`, borderRadius: 999, padding: "2px 10px", fontSize: 11, whiteSpace: "nowrap" }}>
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
      <div className="gap-10 md:gap-14" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(560px,100%),1fr))", alignItems: "start" }}>
        <div className="win lift" style={{ "--r": "-.5deg" } as Vars}>
          <Bar style={{ background: "#FFD23F" }} dots={["#FF7AB6", "#fff", "#7CE0B3"]}>
            cat problem.md
          </Bar>
          <div className="wp" style={{ padding: "44px 48px 48px" }}>
            {p.problem.map((t, i) => (
              <p key={i} style={{ margin: "0 0 20px", fontSize: 19, lineHeight: 1.6 }}>
                {t}
              </p>
            ))}
            <div className="mono" style={{ marginTop: 30, fontSize: 13, fontWeight: 700 }}>
              <span style={{ background: INK, color: "#FFFCF2", padding: "3px 9px", borderRadius: 5 }}>## constraints</span>
            </div>
            <ul style={{ listStyle: "none", margin: "20px 0 0", padding: 0, display: "flex", flexWrap: "wrap", gap: 12 }}>
              {p.constraints.map((c, i) => (
                <li
                  key={c}
                  style={{ fontFamily: mono, fontSize: 14, fontWeight: 700, background: conBg[i % 6], border: `2.5px solid ${INK}`, borderRadius: 10, padding: "8px 13px", boxShadow: `3px 3px 0 ${INK}`, transform: `rotate(${conRot[i % 6]}deg)` }}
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
          <div className="wp" style={{ padding: "40px 44px 44px" }}>
            <p className="mono" style={{ margin: "0 0 24px", fontSize: 14 }}>
              <b style={{ color: "#2F47D9" }}>abhay@os</b> ~ % what did I actually do?
            </p>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 18 }}>
              {p.did.map((t, i) => {
                const c = didBg[i];
                return (
                  <li key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <span
                      style={{ width: 44, height: 44, flex: "none", borderRadius: "50%", background: c, color: c === "#2F47D9" ? "#fff" : INK, border: `3px solid ${INK}`, display: "grid", placeItems: "center", fontFamily: mono, fontWeight: 700, fontSize: 14, boxShadow: `2px 2px 0 ${INK}` }}
                    >
                      0{i + 1}
                    </span>
                    <span style={{ fontSize: 18, lineHeight: 1.5, paddingTop: 6 }}>{t}</span>
                  </li>
                );
              })}
            </ol>
            <p className="mono" style={{ margin: "28px 0 0", fontSize: 13, borderTop: `3px dashed ${INK}`, paddingTop: 16 }}>
              <b style={{ background: "#7CE0B3", padding: "1px 6px", borderRadius: 4 }}>[ ok ]</b> exit 0 · {p.did.length} tasks · owner: abhay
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
        mb="mb-12 md:mb-[72px]"
        aside={<p style={{ margin: 0, maxWidth: 420, fontSize: 19, lineHeight: 1.5 }}>Three numbers I&apos;d put on a slide. Measured in production, not in a benchmark I wrote the night before.</p>}
      >
        what moved
      </SecHead>
      <Reveal stagger>
        <div className="gap-8 md:gap-12" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))" }}>
          {p.results.map(([k, v, l, sub], i) => (
            <div key={k} data-reveal>
              <div
                className="lift"
                style={{ "--r": `${resRot[i]}deg`, background: resBg[i][0], color: resBg[i][1], border: `3px solid ${INK}`, borderRadius: 24, boxShadow: `7px 7px 0 ${INK}`, padding: "34px 34px 38px", height: "100%" } as Vars}
              >
                <span className="mono" style={{ fontSize: 13, fontWeight: 700 }}>{k}</span>
                <b className="res-num" style={{ display: "block", lineHeight: 0.95, letterSpacing: "-.055em", marginTop: 14 }}>{v}</b>
                <b style={{ display: "block", fontSize: 22, letterSpacing: "-.01em", marginTop: 16 }}>{l}</b>
                <span style={{ display: "block", fontSize: 16, lineHeight: 1.45, marginTop: 8 }}>{sub}</span>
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
      <SecHead tag="// 03 — architecture" id="arch-h" us="#FFD23F" aside={<p style={{ margin: 0, maxWidth: 440, fontSize: 19, lineHeight: 1.5 }}>{p.archNote}</p>}>
        how it fits
      </SecHead>
      <div className="win">
        <Bar style={{ background: "#7CE0B3" }} dots={["#FF7AB6", "#FFD23F", "#fff"]} right={<span className="hidden sm:inline" style={{ whiteSpace: "nowrap" }}>{`${nodeCount} nodes · ${p.arch.length - 1} edges`}</span>}>
          open architecture.excalidraw — {p.id}
        </Bar>
        <div className="wp" style={{ padding: "56px 48px 52px", backgroundColor: "#FFFCF2", backgroundImage: "radial-gradient(#DED5BB 1.4px,transparent 1.4px)", backgroundSize: "24px 24px" }}>
          <div className="arch-row">
            {p.arch.map((a, i) => {
              const lc = laneBg[i % laneBg.length];
              const hasArrow = i < p.arch.length - 1;
              return (
                <div key={a.lane} style={{ display: "contents" }}>
                  <div className="arch-lane" style={{ minWidth: 0, display: "flex", flexDirection: "column", gap: 16, border: `3px dashed ${INK}`, borderRadius: 18, padding: "18px 16px 20px", background: "rgba(255,255,255,.65)" }}>
                    <span
                      className="mono"
                      style={{ alignSelf: "flex-start", fontSize: 12, fontWeight: 700, background: lc, color: lc === "#2F47D9" ? "#fff" : INK, border: `2.5px solid ${INK}`, borderRadius: 8, padding: "3px 10px", transform: "rotate(-2deg)" }}
                    >
                      {a.lane}
                    </span>
                    {a.nodes.map(([t, sub], j) => (
                      <div
                        key={t}
                        style={{
                          background: j === 0 ? "#fff" : "#FFFCF2",
                          border: `3px solid ${INK}`,
                          borderRadius: 14,
                          padding: "14px 14px",
                          boxShadow: `4px 4px 0 ${INK}`,
                          ...(j === 0 ? { borderTop: `8px solid ${lc === "#fff" ? INK : lc}` } : null),
                        }}
                      >
                        <b style={{ display: "block", fontSize: 17, lineHeight: 1.2 }}>{t}</b>
                        <span className="mono" style={{ display: "block", fontSize: 11.5, marginTop: 5, lineHeight: 1.35 }}>{sub}</span>
                      </div>
                    ))}
                  </div>
                  {hasArrow && (
                    <div className="arch-arrow">
                      <span className="mono" style={{ fontSize: 11, fontWeight: 700, background: "#fff", border: `2px solid ${INK}`, borderRadius: 999, padding: "2px 9px", whiteSpace: "nowrap" }}>{a.via}</span>
                      <svg aria-hidden="true" width="74" height="26" viewBox="0 0 80 26">
                        <path d="M2 13H70" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
                        <path d="M60 3l12 10-12 10" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      <svg aria-hidden="true" width="74" height="26" viewBox="0 0 80 26">
                        <path d="M78 13H10" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 6" />
                        <path d="M20 5l-10 8 10 8" fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mono" style={{ display: "flex", gap: 28, flexWrap: "wrap", marginTop: 34, fontSize: 13, alignItems: "center" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <svg aria-hidden="true" width="40" height="12" viewBox="0 0 40 12">
                <path d="M2 6H34M28 1l6 5-6 5" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              request / write path
            </span>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <svg aria-hidden="true" width="40" height="12" viewBox="0 0 40 12">
                <path d="M38 6H6M12 1L6 6l6 5" fill="none" stroke={INK} strokeWidth="2.5" strokeDasharray="4 4" strokeLinecap="round" />
              </svg>
              response / events back
            </span>
            <span style={{ marginLeft: "auto", background: "#FFD23F", border: `2.5px solid ${INK}`, borderRadius: 10, padding: "6px 12px", fontWeight: 700, boxShadow: `3px 3px 0 ${INK}`, transform: "rotate(-1.5deg)" }}>{p.archTip}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── 04 decisions ───────────────────────── */
const decBg = ["#FFD23F", "#7CE0B3", "#FF7AB6"];
const decRot = [-0.8, 0.6, -0.4];
const pillLbl: CSSProperties = { fontSize: 11, fontWeight: 700, border: `2px solid ${INK}`, borderRadius: 999, padding: "2px 10px" };

function Decisions({ p }: { p: Project }) {
  return (
    <section aria-labelledby="dec-h" className="sec work-sec">
      <SecHead tag="// 04 — key decisions" id="dec-h" us="#FF7AB6">
        git blame me
      </SecHead>
      <div className="gap-8 md:gap-12" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(380px,100%),1fr))", alignItems: "start" }}>
        {p.decisions.map((d, i) => (
          <article key={d.choice} className="win lift" style={{ "--r": `${decRot[i]}deg` } as Vars}>
            <Bar style={{ background: decBg[i] }} dots={D3}>
              adr-00{i + 1}.md
            </Bar>
            <div style={{ padding: "32px 32px 36px", display: "flex", flexDirection: "column", gap: 22 }} className="wp">
              <div>
                <span className="mono" style={{ ...pillLbl, background: "#7CE0B3" }}>CHOSE</span>
                <h3 style={{ margin: "12px 0 0", fontSize: 28, lineHeight: 1.12, letterSpacing: "-.025em" }}>{d.choice}</h3>
              </div>
              <div>
                <span className="mono" style={{ ...pillLbl, background: "#FF7AB6" }}>REJECTED</span>
                <p style={{ margin: "12px 0 0", fontSize: 19, fontWeight: 700, textDecoration: "line-through", textDecorationThickness: 3, textDecorationColor: "#FF7AB6" }}>{d.over}</p>
              </div>
              <div style={{ borderTop: `3px dashed ${INK}`, paddingTop: 18 }}>
                <span className="mono" style={{ fontSize: 11, fontWeight: 700 }}>TRADE-OFF</span>
                <p style={{ margin: "8px 0 0", fontSize: 17, lineHeight: 1.55 }}>{d.trade}</p>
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
      <div className="gap-10 md:gap-14" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(560px,100%),1fr))", alignItems: "start" }}>
        <div className="win" style={{ boxShadow: `10px 10px 0 ${INK}` }}>
          <Bar
            style={{ background: "#fff" }}
            dots={D3}
            right={<span style={{ background: "#2F47D9", color: "#fff", border: `2px solid ${INK}`, borderRadius: 999, padding: "2px 10px", fontSize: 11, whiteSpace: "nowrap" }}>{p.codeLang}</span>}
          >
            vim {p.codeFile}
          </Bar>
          <div style={{ padding: "26px 0 26px", background: "#fff", overflowX: "auto" }} tabIndex={0} role="region" aria-label={`${p.codeFile} source`}>
            {p.code.map((line, i) => (
              <div key={i} className="code" style={{ display: "flex" }}>
                <span style={{ width: 56, flex: "none", textAlign: "right", paddingRight: 18, color: "#6A6A6A", userSelect: "none" }}>{i + 1}</span>
                <span style={{ paddingRight: 18 }}>
                  {highlight(line, p.lang).map((k, j) => (
                    <span key={j} style={k.s}>
                      {k.t}
                    </span>
                  ))}
                </span>
              </div>
            ))}
          </div>
          <div className="mono" style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "10px 18px", borderTop: `3px solid ${INK}`, background: INK, color: "#FFFCF2", fontSize: 12, fontWeight: 700 }}>
            <span style={{ minWidth: 0, overflowWrap: "anywhere" }}>
              <span style={{ background: "#FFD23F", color: INK, padding: "1px 7px", borderRadius: 4 }}>NORMAL</span> {p.codeFile}
            </span>
            <span style={{ whiteSpace: "nowrap" }}>{p.code.length} lines · utf-8</span>
          </div>
          <p style={{ margin: 0, padding: "20px 24px", fontSize: 16, lineHeight: 1.5, borderTop: `3px solid ${INK}`, background: "#FFFCF2" }}>{p.codeNote}</p>
        </div>
        <div className="win lift" style={{ "--r": "1deg" } as Vars}>
          <Bar style={{ background: "#FFD23F" }} dots={["#FF7AB6", "#fff", "#7CE0B3"]}>
            less lessons.txt
          </Bar>
          <div className="wp" style={{ padding: "40px 44px 44px", background: "#fff", backgroundImage: "repeating-linear-gradient(#fff 0 39px,#E9E1C9 39px 41px)" }}>
            <p style={{ margin: "0 0 26px", fontSize: "clamp(26px,2.2vw,32px)", fontWeight: 700, letterSpacing: "-.025em", lineHeight: 1.15 }}>
              If I built it again,{" "}
              <span style={{ background: "#FF7AB6", border: `3px solid ${INK}`, borderRadius: 10, padding: "0 .12em", display: "inline-block", transform: "rotate(-1.5deg)" }}>I&apos;d change…</span>
            </p>
            <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 26 }}>
              {p.lessons.map(([h, t], i) => (
                <li key={h} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <span className="mono" style={{ flex: "none", fontSize: 14, fontWeight: 700, background: INK, color: "#FFD23F", borderRadius: 8, padding: "5px 9px", marginTop: 2 }}>
                    L{i + 1}
                  </span>
                  <span>
                    <b style={{ display: "block", fontSize: 20, lineHeight: 1.25 }}>{h}</b>
                    <span style={{ display: "block", fontSize: 17, lineHeight: 1.55, marginTop: 6 }}>{t}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mono" style={{ margin: "30px 0 0", fontSize: 13, fontWeight: 700 }}>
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
          <p className="mono" style={{ margin: 0, fontSize: 15, fontWeight: 700 }}>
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
        <ol className="wp" style={{ listStyle: "none", margin: 0, padding: "64px 48px 56px", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(200px,100%),1fr))", gap: 36, position: "relative", background: "#FFFCF2" }}>
          <li aria-hidden="true" className="tl-line" style={{ position: "absolute", left: 48, right: 48, top: 85, height: 4, background: INK, borderRadius: 2 }} />
          {p.tl.map(([when, what, note], i) => {
            const c = tlBg[i % 5];
            const last = i === p.tl.length - 1;
            return (
              <li key={i} style={{ position: "relative", display: "flex", flexDirection: "column", gap: 12 }}>
                <span
                  style={{ width: 46, height: 46, borderRadius: "50%", background: last ? INK : c, color: last ? "#FFD23F" : c === "#2F47D9" ? "#fff" : INK, border: `3px solid ${INK}`, display: "grid", placeItems: "center", fontFamily: mono, fontWeight: 700, fontSize: 13, boxShadow: `3px 3px 0 ${INK}`, position: "relative", zIndex: 1 }}
                >
                  0{i + 1}
                </span>
                <span className="mono" style={{ fontSize: 13, fontWeight: 700, marginTop: 10 }}>{when}</span>
                <b style={{ fontSize: 22, lineHeight: 1.15, letterSpacing: "-.015em" }}>{what}</b>
                <span style={{ fontSize: 16, lineHeight: 1.5 }}>{note}</span>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ───────────────────────── prev / next ───────────────────────── */
const bottomBtn: CSSProperties = { textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, minHeight: 52, padding: "0 22px", border: `3px solid ${INK}`, borderRadius: 14, fontWeight: 700, fontSize: 15, boxShadow: `4px 4px 0 ${INK}` };

function PrevNext({ prev, next }: { prev: Project; next: Project }) {
  return (
    <section aria-label="More case studies" className="sec work-sec pb-20 md:pb-[120px]">
      <div className="gap-6 md:gap-10" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(440px,100%),1fr))" }}>
        <Link className="navbtn" href={`/work/${prev.id}`} style={{ background: "#fff", color: INK }}>
          <span className="mono" style={{ fontSize: 14, fontWeight: 700 }}>← prev: {prev.file}</span>
          <b style={{ fontSize: "clamp(40px,4vw,60px)", letterSpacing: "-.04em", lineHeight: 1 }}>{prev.name}</b>
          <span style={{ fontSize: 17 }}>{prev.oneliner}</span>
        </Link>
        <Link className="navbtn" href={`/work/${next.id}`} style={{ background: next.accent, color: next.fg, alignItems: "flex-end" }}>
          <span className="mono" style={{ fontSize: 14, fontWeight: 700, alignSelf: "flex-end" }}>next: {next.file} →</span>
          <b style={{ fontSize: "clamp(40px,4vw,60px)", letterSpacing: "-.04em", lineHeight: 1, alignSelf: "flex-end", textAlign: "right" }}>{next.name}</b>
          <span style={{ fontSize: 17, alignSelf: "flex-end", textAlign: "right" }}>{next.oneliner}</span>
        </Link>
      </div>
      <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap", marginTop: 56 }}>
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
