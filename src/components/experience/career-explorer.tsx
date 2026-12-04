"use client";

import { useState, type CSSProperties } from "react";
import { blameMatrix, roles } from "@/data/experience";
import { Reveal } from "@/components/reveal";
import { ProjectCard } from "./project-visual";

const n = roles.length;
const lanes = [26, 26, 62, 26];
const rot = [-1.6, 1.2, -0.8];
const mcol = [
  ["#FFD23F", "#121212"],
  ["#FF7AB6", "#121212"],
  ["#7CE0B3", "#121212"],
];
const numC = ["#FFD23F", "#FF7AB6", "#7CE0B3", "#2F47D9", "#fff", "#FFD23F"];
const sFill = ["#FFD23F", "#fff", "#FF7AB6", "#7CE0B3", "#2F47D9", "#fff", "#FFD23F", "#FF7AB6"];
const sRot = [-2, 1.5, -1, 2, -1.5, 1, -0.5, 2];
const colC = ["#FFD23F", "#FF7AB6", "#7CE0B3", "#2F47D9"];
const blameUsed = blameMatrix.reduce((a, [, cells]) => a + cells.filter(Boolean).length, 0);
const blameCount = `${blameMatrix.length} tools · ${blameUsed} lines`;

const h3Label: CSSProperties = { background: "#121212", color: "#FFFCF2", borderRadius: 6, padding: "4px 10px" };

function ArrowUp() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 19V5M6 11l6-6 6 6" />
    </svg>
  );
}
function ArrowDown() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  );
}
function ArrowLeft() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}
function ArrowRight() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Career timeline (git graph) + selected role "git show" window + "git blame stack" grid — they share the selection. */
export function CareerExplorer() {
  const [sel, setSel] = useState(0);
  const go = (i: number) => setSel((i + n) % n);

  const e = roles[sel];
  const pos = `commit ${sel + 1} of ${n}`;
  const pi = (sel - 1 + n) % n;
  const ni = (sel + 1) % n;

  return (
    <>
      <section aria-label="Career timeline and role details" className="sec" style={{ paddingTop: 60 }}>
        <div style={{ display: "flex", gap: 56, flexWrap: "wrap", alignItems: "flex-start" }}>
          {/* ── git log --graph ── */}
          <div className="exp-sticky" style={{ flex: "1 1 400px", maxWidth: "100%", minWidth: 0 }}>
            <div className="win">
              <div className="bar" style={{ background: "#FFD23F" }}>
                <span className="dot" style={{ background: "#FF7AB6" }} />
                <span className="dot" style={{ background: "#fff" }} />
                <span className="dot" style={{ background: "#7CE0B3" }} />
                <span style={{ flex: 1, textAlign: "center" }}>git log --graph career</span>
              </div>
              <div className="exp-tl-body" style={{ background: "#FFFCF2" }}>
                <div
                  className="mono"
                  aria-live="polite"
                  style={{ fontSize: 13, lineHeight: 1.8, marginBottom: 22, padding: "12px 14px", background: "#fff", border: "2.5px solid #121212", borderRadius: 12, overflowWrap: "anywhere" }}
                >
                  <div>
                    <b style={{ color: "#2F47D9" }}>abhay@os</b> <b>~/career</b> % git checkout {e.slug}
                  </div>
                  <div style={{ color: "#2E2E2E" }}>
                    Switched to &apos;{e.slug}&apos; · HEAD is now at{" "}
                    <b style={{ background: "#FFD23F", padding: "0 5px", borderRadius: 4 }}>{e.hash}</b>
                  </div>
                </div>
                <div role="list" style={{ position: "relative", height: 688 }}>
                  <svg aria-hidden="true" width="90" height="688" viewBox="0 0 90 688" style={{ position: "absolute", left: 0, top: 0 }}>
                    <line x1="26" y1="20" x2="26" y2="566" stroke="#121212" strokeWidth="5" strokeLinecap="round" />
                    <line x1="26" y1="566" x2="26" y2="660" stroke="#121212" strokeWidth="5" strokeDasharray="2 10" strokeLinecap="round" />
                    <path d="M26 532 C26 492, 62 500, 62 460 L62 330 C62 290, 26 300, 26 262" fill="none" stroke="#2F47D9" strokeWidth="5" strokeLinecap="round" />
                    <text x="68" y="520" fontFamily="JetBrains Mono, monospace" style={{ fontFamily: "var(--font-mono)" }} fontSize="10" fontWeight="700" fill="#2F47D9" transform="rotate(-90 68 520)">
                      fork
                    </text>
                    <text x="70" y="300" fontFamily="JetBrains Mono, monospace" style={{ fontFamily: "var(--font-mono)" }} fontSize="10" fontWeight="700" fill="#2F47D9" transform="rotate(-90 70 300)">
                      merge
                    </text>
                  </svg>
                  {roles.map((r, i) => {
                    const on = i === sel;
                    const size = on ? 34 : 24;
                    return (
                      <div key={r.slug} role="listitem" style={{ position: "relative", height: 172 }}>
                        <span
                          aria-hidden="true"
                          className="gdot"
                          style={{
                            left: lanes[i] - size / 2,
                            top: 50 - size / 2,
                            width: size,
                            height: size,
                            background: on ? "#FFD23F" : i === 2 ? "#7CE0B3" : "#fff",
                            boxShadow: on ? "0 0 0 5px #FFFCF2, 0 0 0 8px #121212" : "none",
                          }}
                        />
                        <button
                          className="commit"
                          type="button"
                          aria-current={on ? "true" : "false"}
                          aria-label={`Check out ${r.org}, ${r.role}, ${r.when}`}
                          onClick={() => go(i)}
                          style={
                            on
                              ? { background: "#FFD23F", boxShadow: "5px 5px 0 #121212", transform: "rotate(-1deg)" }
                              : { background: "#fff", boxShadow: "2px 2px 0 #121212" }
                          }
                        >
                          <span className="mono" style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", fontSize: 12, fontWeight: 700 }}>
                            <span>{r.hash}</span>
                            {on && <span style={{ background: "#121212", color: "#FFD23F", borderRadius: 999, padding: "2px 9px" }}>HEAD →</span>}
                            <span
                              style={{
                                border: "2px solid #121212",
                                borderRadius: 999,
                                padding: "1px 9px",
                                background: i === 2 ? "#2F47D9" : i === 3 ? "#FF7AB6" : "#FFFCF2",
                                ...(i === 2 ? { color: "#fff" } : null),
                              }}
                            >
                              {r.branch}
                            </span>
                          </span>
                          <b className="exp-commit-org" style={{ fontSize: 23, letterSpacing: "-.025em", lineHeight: 1.05 }}>
                            {r.org}
                          </b>
                          <span className="mono" style={{ fontSize: 12.5, lineHeight: 1.3 }}>
                            {r.role} · {r.when}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 22, flexWrap: "wrap" }}>
                  <button
                    className="btn"
                    type="button"
                    onClick={() => go(sel - 1)}
                    aria-label="Previous role (newer)"
                    style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 50, padding: "0 18px", background: "#fff", border: "3px solid #121212", borderRadius: 12, fontWeight: 700, fontSize: 16, boxShadow: "3px 3px 0 #121212" }}
                  >
                    <ArrowUp />
                    Prev
                  </button>
                  <button
                    className="btn"
                    type="button"
                    onClick={() => go(sel + 1)}
                    aria-label="Next role (older)"
                    style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 50, padding: "0 18px", background: "#2F47D9", color: "#fff", border: "3px solid #121212", borderRadius: 12, fontWeight: 700, fontSize: 16, boxShadow: "3px 3px 0 #121212" }}
                  >
                    Next
                    <ArrowDown />
                  </button>
                  <span className="mono" style={{ marginLeft: "auto", fontSize: 13, fontWeight: 700, background: "#121212", color: "#FFD23F", borderRadius: 8, padding: "6px 12px" }}>
                    {pos}
                  </span>
                </div>
                <p className="mono" style={{ margin: "20px 0 0", fontSize: 12, lineHeight: 1.6, color: "#4A4A4A" }}>
                  tip: click any commit · blue lane = open source, forked during uni and merged into main
                </p>
              </div>
            </div>
          </div>

          {/* ── git show <hash> ── */}
          <article aria-live="polite" style={{ flex: "3 1 640px", minWidth: 0 }}>
            <div key={e.slug} className="win swap" style={{ boxShadow: "10px 10px 0 #121212" }}>
              <div className="bar" style={{ background: e.c, color: e.tc }}>
                <span className="dot" style={{ background: "#FF7AB6" }} />
                <span className="dot" style={{ background: "#FFD23F" }} />
                <span className="dot" style={{ background: "#7CE0B3" }} />
                <span style={{ flex: 1, textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  ~/career/{e.slug} — git show {e.hash}
                </span>
                <span>{sel + 1}/4</span>
              </div>

              <div className="exp-detail-body">
                <div style={{ display: "flex", gap: 28, alignItems: "flex-start", flexWrap: "wrap" }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: 110,
                      height: 110,
                      flex: "none",
                      borderRadius: 26,
                      border: "3px solid #121212",
                      boxShadow: "5px 5px 0 #121212",
                      display: "grid",
                      placeItems: "center",
                      fontWeight: 700,
                      fontSize: e.initials.length > 2 ? 30 : 38,
                      letterSpacing: "-.04em",
                      transform: "rotate(-4deg)",
                      background: e.c,
                      color: e.tc,
                    }}
                  >
                    {e.initials}
                  </span>
                  <div style={{ flex: 1, minWidth: "min(280px, 100%)" }}>
                    <span className="mono" style={{ fontSize: 13, fontWeight: 700 }}>
                      {e.kind} · commit {e.hash}
                    </span>
                    <h2 style={{ margin: "8px 0 6px", fontSize: "clamp(40px,4.4vw,72px)", letterSpacing: "-.05em", lineHeight: 0.95, overflowWrap: "break-word" }}>{e.org}</h2>
                    <p style={{ margin: 0, fontSize: 24, fontWeight: 700, letterSpacing: "-.02em" }}>{e.role}</p>
                  </div>
                </div>

                <dl style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(190px,100%),1fr))", gap: 16, margin: "36px 0 0" }}>
                  {e.meta.map((m) => (
                    <div key={m.k} style={{ border: "2.5px solid #121212", borderRadius: 14, padding: "14px 16px", background: "#FFFCF2" }}>
                      <dt className="mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".04em" }}>
                        {m.k}
                      </dt>
                      <dd style={{ margin: "6px 0 0", fontSize: 17, fontWeight: 700, lineHeight: 1.3 }}>{m.v}</dd>
                    </div>
                  ))}
                </dl>

                <p style={{ margin: "44px 0 0", fontSize: "clamp(20px,1.6vw,23px)", lineHeight: 1.6, maxWidth: "62ch" }}>{e.summary}</p>

                <h3 className="mono" style={{ margin: "64px 0 28px", fontSize: 14, fontWeight: 700 }}>
                  <span style={h3Label}>## highlights</span>
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(220px,100%),1fr))", gap: 36 }}>
                  {e.metrics.map((k, i) => (
                    <div
                      key={k.label}
                      className="lift"
                      style={
                        {
                          "--r": `${rot[i]}deg`,
                          background: mcol[i][0],
                          color: mcol[i][1],
                          border: "3px solid #121212",
                          borderRadius: i === 1 ? 999 : 22,
                          boxShadow: "6px 6px 0 #121212",
                          padding: i === 1 ? "32px 36px" : "28px 30px",
                          textAlign: i === 1 ? "center" : "left",
                        } as CSSProperties
                      }
                    >
                      <b style={{ display: "block", fontSize: "clamp(48px,4.2vw,64px)", letterSpacing: "-.05em", lineHeight: 1 }}>{k.big}</b>
                      <span style={{ display: "block", fontSize: 19, fontWeight: 700, marginTop: 10, letterSpacing: "-.01em" }}>{k.label}</span>
                      <span className="mono" style={{ display: "block", fontSize: 12, fontWeight: 700, marginTop: 8 }}>
                        {k.sub}
                      </span>
                    </div>
                  ))}
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(380px,100%),1fr))", gap: 48, marginTop: 72, alignItems: "start" }}>
                  <div>
                    <h3 className="mono" style={{ margin: "0 0 24px", fontSize: 14, fontWeight: 700 }}>
                      <span style={h3Label}>## what I owned</span>
                    </h3>
                    <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 18 }}>
                      {e.owned.map((t, i) => (
                        <li key={i} style={{ display: "flex", gap: 14, alignItems: "flex-start", fontSize: 17.5, lineHeight: 1.5 }}>
                          <span
                            style={{
                              width: 36,
                              height: 36,
                              flex: "none",
                              borderRadius: "50%",
                              border: "3px solid #121212",
                              display: "grid",
                              placeItems: "center",
                              fontWeight: 700,
                              fontSize: 15,
                              background: numC[i],
                              color: numC[i] === "#2F47D9" ? "#fff" : "#121212",
                            }}
                          >
                            {i + 1}
                          </span>
                          <span style={{ paddingTop: 5 }}>{t}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 44 }}>
                    <div
                      style={{
                        position: "relative",
                        background: "#FFD23F",
                        border: "3px solid #121212",
                        borderRadius: "6px 6px 6px 30px",
                        boxShadow: "6px 6px 0 #121212",
                        padding: "34px 30px 30px",
                        transform: "rotate(1.4deg)",
                      }}
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          position: "absolute",
                          top: -16,
                          left: "50%",
                          width: 110,
                          height: 30,
                          marginLeft: -55,
                          background: "rgba(255,255,255,.75)",
                          border: "2px solid #121212",
                          transform: "rotate(-3deg)",
                        }}
                      />
                      <span className="mono" style={{ fontSize: 12, fontWeight: 700 }}>
                        {"// what I learned"}
                      </span>
                      <p style={{ margin: "12px 0 0", fontSize: 21, lineHeight: 1.45, fontWeight: 500, letterSpacing: "-.01em" }}>{e.learned}</p>
                    </div>
                    <figure style={{ margin: 0 }}>
                      <div
                        style={{
                          position: "relative",
                          background: "#FF7AB6",
                          border: "3px solid #121212",
                          borderRadius: 26,
                          boxShadow: "6px 6px 0 #121212",
                          padding: "30px 28px 28px",
                          transform: "rotate(-1.2deg)",
                        }}
                      >
                        <svg aria-hidden="true" width="40" height="30" viewBox="0 0 64 48" style={{ display: "block", marginBottom: 10 }}>
                          <path
                            d="M4 44V26C4 12 10 5 24 3v9c-6 2-9 6-9 12h9v20zM38 44V26c0-14 6-21 20-23v9c-6 2-9 6-9 12h9v20z"
                            fill="#FFD23F"
                            stroke="#121212"
                            strokeWidth="3"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <blockquote style={{ margin: 0, fontSize: 21, lineHeight: 1.35, fontWeight: 700, letterSpacing: "-.015em" }}>{e.quote.text}</blockquote>
                        <svg aria-hidden="true" width="50" height="36" viewBox="0 0 64 46" style={{ position: "absolute", left: 44, bottom: -34 }}>
                          <path d="M2 0 L18 43 L58 0" fill="#FF7AB6" stroke="#121212" strokeWidth="3" strokeLinejoin="round" />
                          <rect x="4" y="0" width="52" height="3" fill="#FF7AB6" />
                        </svg>
                      </div>
                      <figcaption style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 44, paddingLeft: 12 }}>
                        <span
                          aria-hidden="true"
                          style={{
                            width: 50,
                            height: 50,
                            flex: "none",
                            borderRadius: "50%",
                            background: "#fff",
                            border: "3px solid #121212",
                            display: "grid",
                            placeItems: "center",
                            fontWeight: 700,
                            fontSize: 17,
                          }}
                        >
                          {e.quote.initials}
                        </span>
                        <span>
                          <b style={{ display: "block", fontSize: 18 }}>{e.quote.name}</b>
                          <span className="mono" style={{ fontSize: 12.5 }}>
                            {e.quote.title}
                          </span>
                        </span>
                      </figcaption>
                    </figure>
                  </div>
                </div>

                <h3 className="mono" style={{ margin: "80px 0 28px", fontSize: 14, fontWeight: 700 }}>
                  <span style={h3Label}>## projects shipped</span>
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(240px,100%),1fr))", gap: 32 }}>
                  {e.projects.map((p, i) => (
                    <ProjectCard key={p.name} p={p} i={i} />
                  ))}
                </div>

                <h3 className="mono" style={{ margin: "80px 0 24px", fontSize: 14, fontWeight: 700 }}>
                  <span style={h3Label}>## stack used</span>
                </h3>
                <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                  {e.stack.map((t, i) => {
                    const f = sFill[i % sFill.length];
                    return (
                      <span
                        key={t}
                        style={{
                          fontWeight: 700,
                          fontSize: 18,
                          padding: "10px 18px",
                          border: "3px solid #121212",
                          borderRadius: 12,
                          boxShadow: "3px 3px 0 #121212",
                          display: "inline-block",
                          background: f,
                          color: f === "#2F47D9" ? "#fff" : "#121212",
                          transform: `rotate(${sRot[i % 8]}deg)`,
                        }}
                      >
                        {t}
                      </span>
                    );
                  })}
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", marginTop: 72, paddingTop: 30, borderTop: "3px dashed #121212" }}>
                  <button
                    className="btn"
                    type="button"
                    onClick={() => go(sel - 1)}
                    style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 54, padding: "0 20px", background: "#fff", border: "3px solid #121212", borderRadius: 14, fontWeight: 700, fontSize: 16, boxShadow: "4px 4px 0 #121212" }}
                  >
                    <ArrowLeft />
                    Prev · {roles[pi].short}
                  </button>
                  <span className="mono" style={{ flex: 1, textAlign: "center", fontSize: 13, fontWeight: 700, minWidth: 120 }}>
                    {pos}
                  </span>
                  <button
                    className="btn"
                    type="button"
                    onClick={() => go(sel + 1)}
                    style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 54, padding: "0 20px", background: "#2F47D9", color: "#fff", border: "3px solid #121212", borderRadius: 14, fontWeight: 700, fontSize: 16, boxShadow: "4px 4px 0 #121212" }}
                  >
                    Next · {roles[ni].short}
                    <ArrowRight />
                  </button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ── git blame stack ── */}
      <section aria-labelledby="blame-h" className="sec exp-blame-sec">
        <Reveal>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 32, flexWrap: "wrap", marginBottom: 64 }}>
            <div>
              <span className="tag">{"// stack over time"}</span>
              <h2 id="blame-h" className="h2" style={{ fontSize: "clamp(56px,7vw,110px)" }}>
                git blame
                <span className="us" style={{ background: "#7CE0B3" }}>
                  stack
                </span>
              </h2>
            </div>
            <p style={{ margin: 0, maxWidth: 440, fontSize: 19, lineHeight: 1.5 }}>
              Which tools I leaned on, and where. Big dot = used daily, small dot = used often. Click a column to check that role out above.
            </p>
          </div>
        </Reveal>
        <div className="win">
          <div className="bar" style={{ background: "#7CE0B3" }}>
            <span className="dot" style={{ background: "#FF7AB6" }} />
            <span className="dot" style={{ background: "#FFD23F" }} />
            <span className="dot" style={{ background: "#fff" }} />
            <span style={{ flex: 1, textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>git blame --stack career/*</span>
            <span style={{ whiteSpace: "nowrap" }}>{blameCount}</span>
          </div>
          <div className="exp-blame-body" style={{ overflowX: "auto" }}>
            <div style={{ minWidth: 760 }}>
              <div className="mx" style={{ gap: 14, marginBottom: 12 }}>
                <span className="mono" style={{ fontSize: 12, fontWeight: 700 }}>
                  tool \ commit
                </span>
                {roles.map((d, i) => {
                  const on = i === sel;
                  return (
                    <button
                      key={d.slug}
                      className="colbtn"
                      type="button"
                      aria-pressed={on}
                      onClick={() => go(i)}
                      style={
                        on
                          ? { background: "#121212", color: "#FFD23F", boxShadow: "2px 2px 0 #121212" }
                          : { background: colC[i], color: i === 3 ? "#fff" : "#121212", boxShadow: "4px 4px 0 #121212" }
                      }
                    >
                      <span className="mono" style={{ display: "block", fontSize: 11 }}>
                        {d.hash}
                      </span>
                      {d.short}
                    </button>
                  );
                })}
              </div>
              {blameMatrix.map(([t, cells]) => (
                <div key={t} className="mx" style={{ gap: 14, borderTop: "2px dashed #CFC5A8", minHeight: 58 }}>
                  <b style={{ fontSize: 18 }}>{t}</b>
                  {cells.map((v, i) => {
                    const on = i === sel;
                    const sz = v === 2 ? 26 : v === 1 ? 14 : 8;
                    return (
                      <span
                        key={i}
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          height: 58,
                          borderRadius: 10,
                          ...(on ? { background: "#FFF2B8", outline: "2px solid #121212", outlineOffset: -2 } : null),
                        }}
                      >
                        <span
                          role="img"
                          aria-label={`${t} at ${roles[i].short}: ${v === 2 ? "used daily" : v === 1 ? "used often" : "not used"}`}
                          style={{
                            display: "inline-block",
                            width: sz,
                            height: sz,
                            borderRadius: "50%",
                            ...(v ? { background: colC[i], border: "2.5px solid #121212" } : { background: "#EDE6D3", border: "1.5px solid #CFC5A8" }),
                          }}
                        />
                      </span>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
