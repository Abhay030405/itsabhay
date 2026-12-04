"use client";

import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { prs, repoFlags, statusFlags, type DiffLine, type Pr } from "@/data/open-source";
import { useOssFilter } from "./filter-context";

const DOTS = (
  <>
    <span className="dot" style={{ background: "#FF7AB6" }} />
    <span className="dot" style={{ background: "#FFD23F" }} />
    <span className="dot" style={{ background: "#7CE0B3" }} />
  </>
);

const dotStyle = (c: string): CSSProperties => ({
  width: 14,
  height: 14,
  borderRadius: "50%",
  border: "2px solid #121212",
  display: "inline-block",
  flex: "none",
  background: c,
});

const statusStyle = (p: Pr): CSSProperties => ({
  marginLeft: "auto",
  fontFamily: "var(--font-mono)",
  fontSize: 11,
  fontWeight: 700,
  border: "2px solid #121212",
  borderRadius: 999,
  padding: "2px 10px",
  whiteSpace: "nowrap",
  ...(p.state === "merged"
    ? { background: "#7CE0B3", color: "#121212" }
    : { background: "#fff", color: "#121212", boxShadow: "2px 2px 0 #121212" }),
});

const statusBig = (p: Pr): CSSProperties => ({
  fontFamily: "var(--font-mono)",
  fontSize: 13,
  fontWeight: 700,
  border: "2.5px solid #121212",
  borderRadius: 999,
  padding: "4px 14px",
  boxShadow: "3px 3px 0 #121212",
  transform: "rotate(-3deg)",
  display: "inline-block",
  background: p.state === "merged" ? "#7CE0B3" : "#FFD23F",
});

const diffStyle: Record<DiffLine["kind"], CSSProperties> = {
  hunk: { background: "#E9EDFF", color: "#1F2F99", fontWeight: 700 },
  del: { background: "#FF7AB6" },
  add: { background: "#7CE0B3" },
  ctx: { background: "#fff" },
};

const flagStyle = (on: boolean, bg: string, fg: string, r: number): CSSProperties =>
  on
    ? { background: "#121212", color: "#FFD23F", boxShadow: "1px 1px 0 #121212", transform: "rotate(-2deg)" }
    : { background: bg, color: fg, boxShadow: "3px 3px 0 #121212", transform: `rotate(${r}deg)` };

const countPill: CSSProperties = { fontSize: 11, border: "2px solid currentColor", borderRadius: 999, padding: "0 7px" };
const flagLabel: CSSProperties = { fontSize: 14, fontWeight: 700, width: 96 };

const secTag = (bg: string, fg = "#121212"): CSSProperties => ({
  fontSize: 13,
  fontWeight: 700,
  background: bg,
  color: fg,
  border: "2px solid #121212",
  borderRadius: 6,
  padding: "3px 10px",
});

const reviewSticker = (bg: string, r: number): CSSProperties => ({
  fontSize: 13,
  fontWeight: 700,
  background: bg,
  border: "2.5px solid #121212",
  borderRadius: 10,
  padding: "6px 12px",
  boxShadow: "2px 2px 0 #121212",
  transform: `rotate(${r}deg)`,
});

export function PrExplorer() {
  const { repo, status, sel, setRepo, setStatus, setSel } = useOssFilter();
  const reduce = useReducedMotion();

  const vis = prs.filter((p) => (repo === "all" || p.repo === repo) && (status === "all" || p.state === status));
  const cur = vis.find((p) => p.id === sel) ?? vis[0] ?? null;

  return (
    <div className="win">
      <div className="bar" style={{ background: "#FFD23F" }}>
        <span className="dot" style={{ background: "#FF7AB6" }} />
        <span className="dot" style={{ background: "#fff" }} />
        <span className="dot" style={{ background: "#7CE0B3" }} />
        <span style={{ flex: 1, textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          gh pr list --author Abhay030405 --state all
        </span>
        <span style={{ whiteSpace: "nowrap" }} aria-live="polite">
          {vis.length} of {prs.length} PRs
        </span>
      </div>

      <div
        className="os-filters"
        style={{ borderBottom: "3px solid #121212", background: "#FFFCF2", display: "flex", flexDirection: "column", gap: 20 }}
      >
        <div role="group" aria-label="Filter by repo" style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <span className="mono" style={flagLabel}>
            <span style={{ color: "#2F47D9" }}>--</span>repo
          </span>
          {repoFlags.map((f) => {
            const on = repo === f.key;
            const count = f.key === "all" ? prs.length : prs.filter((p) => p.repo === f.key).length;
            return (
              <button key={f.key} className="flag" type="button" aria-pressed={on} style={flagStyle(on, f.bg, f.fg, f.r)} onClick={() => setRepo(f.key)}>
                {f.label} <span style={countPill}>{count}</span>
              </button>
            );
          })}
        </div>
        <div role="group" aria-label="Filter by state" style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <span className="mono" style={flagLabel}>
            <span style={{ color: "#2F47D9" }}>--</span>state
          </span>
          {statusFlags.map((f) => {
            const on = status === f.key;
            const count = f.key === "all" ? prs.length : prs.filter((p) => p.state === f.key).length;
            return (
              <button key={f.key} className="flag" type="button" aria-pressed={on} style={flagStyle(on, f.bg, f.fg, f.r)} onClick={() => setStatus(f.key)}>
                {f.label} <span style={countPill}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start" }}>
        <div className="os-list" style={{ flex: "1 1 420px", maxWidth: "100%", display: "flex", flexDirection: "column", gap: 18 }}>
          <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 700, padding: "0 4px 4px" }}>
            <span>REPO · # · TITLE</span>
            <span>DIFF · DATE</span>
          </div>
          {vis.map((p) => {
            const on = cur?.id === p.id;
            return (
              <button
                key={p.id}
                className="prrow"
                type="button"
                aria-pressed={on}
                onClick={() => setSel(p.id)}
                style={
                  on
                    ? { background: "#FFD23F", boxShadow: "5px 5px 0 #121212", transform: "translate(-2px,-2px)" }
                    : { background: "#fff", boxShadow: "3px 3px 0 #121212" }
                }
              >
                <span style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", flexWrap: "wrap" }}>
                  <span style={dotStyle(p.color)} />
                  <span className="mono" style={{ fontSize: 13, fontWeight: 700 }}>
                    {p.repoFull}
                  </span>
                  <span className="mono" style={{ fontSize: 13, fontWeight: 700, color: "#2F47D9" }}>
                    #{p.num}
                  </span>
                  <span style={statusStyle(p)}>{p.statusLabel}</span>
                </span>
                <b style={{ fontSize: 19, lineHeight: 1.3, letterSpacing: "-.01em" }}>{p.title}</b>
                <span className="mono" style={{ display: "flex", alignItems: "center", gap: 8, width: "100%", fontSize: 12, fontWeight: 700 }}>
                  <span style={{ background: "#7CE0B3", border: "2px solid #121212", borderRadius: 6, padding: "1px 7px" }}>+{p.add}</span>
                  <span style={{ background: "#FF7AB6", border: "2px solid #121212", borderRadius: 6, padding: "1px 7px" }}>−{p.del}</span>
                  <span style={{ marginLeft: "auto" }}>{p.month}</span>
                </span>
              </button>
            );
          })}
          {vis.length === 0 && (
            <div style={{ border: "3px dashed #121212", borderRadius: 16, padding: "40px 28px", textAlign: "center" }}>
              <b style={{ display: "block", fontSize: 22 }}>No PRs match those flags.</b>
              <p className="mono" style={{ margin: "12px 0 22px", fontSize: 13 }}>
                exit 1 · try a different repo or state
              </p>
              <button
                className="btn"
                type="button"
                onClick={() => {
                  setRepo("all");
                  setStatus("all");
                }}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  minHeight: 46,
                  padding: "0 18px",
                  background: "#FFD23F",
                  border: "3px solid #121212",
                  borderRadius: 12,
                  fontWeight: 700,
                  fontSize: 15,
                  boxShadow: "3px 3px 0 #121212",
                }}
              >
                $ reset flags
              </button>
            </div>
          )}
          <div className="mono" style={{ marginTop: 10, padding: "18px 4px 0", fontSize: 12, lineHeight: 1.6, borderTop: "3px dashed #121212", overflowWrap: "anywhere" }}>
            showing 8 of 34 merged + 1 open · full list on github.com/pulls?q=author:Abhay030405
          </div>
        </div>

        <div className="os-detail-col" style={{ flex: "1.6 1 660px", minWidth: 0 }}>
          {cur && (
            <motion.article
              key={cur.id}
              className="win"
              aria-live="polite"
              style={{ boxShadow: "8px 8px 0 #121212" }}
              initial={reduce ? false : { opacity: 0, y: 18, rotate: -0.6 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            >
              <PrDetail p={cur} />
            </motion.article>
          )}
          {vis.length === 0 && (
            <div className="win" style={{ boxShadow: "8px 8px 0 #121212" }}>
              <div className="bar" style={{ background: "#fff" }}>
                {DOTS}
                <span style={{ flex: 1, textAlign: "center" }}>gh pr view</span>
              </div>
              <div className="mono" style={{ padding: "80px 44px", fontSize: 15, lineHeight: 1.8 }}>
                <b style={{ color: "#2F47D9" }}>$</b> gh pr view
                <br />
                no pull requests found for the current flags.
                <br />
                <span className="caret" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PrDetail({ p }: { p: Pr }) {
  return (
    <>
      <div className="bar" style={{ background: p.barBg }}>
        {DOTS}
        <span style={{ flex: 1, textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
          gh pr view {p.num} -R {p.repoFull}
        </span>
      </div>
      <div className="os-detail-body">
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <span style={dotStyle(p.color)} />
          <span className="mono" style={{ fontSize: 14, fontWeight: 700 }}>
            {p.repoFull} <span style={{ color: "#2F47D9" }}>#{p.num}</span>
          </span>
          <span style={statusBig(p)}>{p.statusLabel}</span>
          <span className="mono" style={{ marginLeft: "auto", fontSize: 13, fontWeight: 700 }}>
            {p.month}
          </span>
        </div>
        <h3 style={{ margin: "22px 0 0", fontSize: "clamp(30px,2.6vw,42px)", lineHeight: 1.08, letterSpacing: "-.035em" }}>{p.title}</h3>
        <div className="mono" style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 20, fontSize: 12, fontWeight: 700 }}>
          <span style={{ background: "#7CE0B3", border: "2px solid #121212", borderRadius: 6, padding: "3px 9px" }}>+{p.add}</span>
          <span style={{ background: "#FF7AB6", border: "2px solid #121212", borderRadius: 6, padding: "3px 9px" }}>−{p.del}</span>
          <span style={{ background: "#fff", border: "2px solid #121212", borderRadius: 6, padding: "3px 9px" }}>{p.files} files</span>
          <span style={{ background: "#121212", color: "#FFFCF2", border: "2px solid #121212", borderRadius: 6, padding: "3px 9px", overflowWrap: "anywhere" }}>
            {p.branch}
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(300px,100%),1fr))", gap: 36, marginTop: 40 }}>
          <div>
            <span className="mono" style={secTag("#FF7AB6")}>
              ## the problem
            </span>
            <p style={{ margin: "18px 0 0", fontSize: 18, lineHeight: 1.55 }}>{p.problem}</p>
          </div>
          <div>
            <span className="mono" style={secTag("#7CE0B3")}>
              ## what I changed
            </span>
            <ol style={{ listStyle: "none", margin: "18px 0 0", padding: 0, display: "grid", gap: 14 }}>
              {p.changes.map((c) => (
                <li key={c.n} style={{ display: "flex", gap: 12, alignItems: "flex-start", fontSize: 17, lineHeight: 1.45 }}>
                  <span
                    style={{
                      width: 30,
                      height: 30,
                      flex: "none",
                      borderRadius: "50%",
                      border: "2.5px solid #121212",
                      display: "grid",
                      placeItems: "center",
                      fontWeight: 700,
                      fontSize: 14,
                      background: c.bg,
                      color: c.fg,
                    }}
                  >
                    {c.n}
                  </span>
                  <span>{c.t}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div style={{ marginTop: 44 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
            <span className="mono" style={secTag("#FFD23F")}>
              ## the diff
            </span>
            <span className="mono" style={{ fontSize: 12, fontWeight: 700, overflowWrap: "anywhere" }}>
              {p.path}
            </span>
          </div>
          <div style={{ border: "3px solid #121212", borderRadius: 14, boxShadow: "5px 5px 0 #121212", overflow: "hidden", background: "#fff" }}>
            <div
              className="mono"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "10px 16px",
                borderBottom: "3px solid #121212",
                background: "#FFFCF2",
                fontSize: 12,
                fontWeight: 700,
                whiteSpace: "nowrap",
                overflow: "hidden",
              }}
            >
              <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{p.path}</span>
              <span style={{ marginLeft: "auto", background: "#7CE0B3", border: "1.5px solid #121212", borderRadius: 4, padding: "0 6px" }}>+{p.dAdd}</span>
              <span style={{ background: "#FF7AB6", border: "1.5px solid #121212", borderRadius: 4, padding: "0 6px" }}>−{p.dDel}</span>
              <span>unified</span>
            </div>
            <div style={{ overflowX: "auto", padding: "8px 0" }} tabIndex={0} role="region" aria-label={`Diff of ${p.path}`}>
              <div style={{ minWidth: "100%", width: "max-content" }}>
                {p.diff.map((d, i) => (
                  <div key={i} className="dl" style={diffStyle[d.kind]}>
                    <i>{d.n}</i>
                    <s>{d.sg}</s>
                    <span>{d.t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(300px,100%),1fr))", gap: 36, marginTop: 44 }}>
          <div>
            <span className="mono" style={secTag("#2F47D9", "#fff")}>
              ## review
            </span>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 18 }}>
              <span className="mono" style={reviewSticker("#FFD23F", -2)}>
                {p.rounds}
              </span>
              <span className="mono" style={reviewSticker("#7CE0B3", 1.5)}>
                {p.approvals}
              </span>
              <span className="mono" style={reviewSticker("#fff", -1)}>
                {p.comments}
              </span>
            </div>
            <p style={{ margin: "18px 0 0", fontSize: 17, lineHeight: 1.5 }}>{p.review}</p>
          </div>
          <div>
            <span className="mono" style={secTag("#121212", "#FFD23F")}>
              ## impact
            </span>
            <p
              style={{
                margin: "18px 0 0",
                fontSize: 19,
                lineHeight: 1.4,
                fontWeight: 700,
                background: "#FFD23F",
                border: "3px solid #121212",
                borderRadius: 14,
                padding: "16px 18px",
                boxShadow: "4px 4px 0 #121212",
                transform: "rotate(-.6deg)",
              }}
            >
              &gt; {p.impact}
            </p>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap", marginTop: 44, paddingTop: 28, borderTop: "3px dashed #121212" }}>
          <a
            className="btn"
            href={p.url}
            target="_blank"
            rel="noreferrer"
            style={{
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              minHeight: 52,
              padding: "0 22px",
              background: "#2F47D9",
              color: "#fff",
              border: "3px solid #121212",
              borderRadius: 14,
              fontWeight: 700,
              fontSize: 18,
              boxShadow: "5px 5px 0 #121212",
            }}
          >
            View on GitHub ↗
          </a>
          <span className="mono" style={{ fontSize: 12, color: "#4A4A4A", overflowWrap: "anywhere" }}>
            {p.url}
          </span>
        </div>
      </div>
    </>
  );
}
