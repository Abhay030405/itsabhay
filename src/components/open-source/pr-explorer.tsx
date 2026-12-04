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
  width: "0.875rem",
  height: "0.875rem",
  borderRadius: "50%",
  border: "0.125rem solid #121212",
  display: "inline-block",
  flex: "none",
  background: c,
});

const statusStyle = (p: Pr): CSSProperties => ({
  marginLeft: "auto",
  fontFamily: "var(--font-mono)",
  fontSize: "0.6875rem",
  fontWeight: 700,
  border: "0.125rem solid #121212",
  borderRadius: "62.4375rem",
  padding: "0.125rem 0.625rem",
  whiteSpace: "nowrap",
  ...(p.state === "merged"
    ? { background: "#7CE0B3", color: "#121212" }
    : { background: "#fff", color: "#121212", boxShadow: "0.125rem 0.125rem 0 #121212" }),
});

const statusBig = (p: Pr): CSSProperties => ({
  fontFamily: "var(--font-mono)",
  fontSize: "0.8125rem",
  fontWeight: 700,
  border: "0.1563rem solid #121212",
  borderRadius: "62.4375rem",
  padding: "0.25rem 0.875rem",
  boxShadow: "0.1875rem 0.1875rem 0 #121212",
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
    ? { background: "#121212", color: "#FFD23F", boxShadow: "0.0625rem 0.0625rem 0 #121212", transform: "rotate(-2deg)" }
    : { background: bg, color: fg, boxShadow: "0.1875rem 0.1875rem 0 #121212", transform: `rotate(${r}deg)` };

const countPill: CSSProperties = { fontSize: "0.6875rem", border: "0.125rem solid currentColor", borderRadius: "62.4375rem", padding: "0 0.4375rem" };
const flagLabel: CSSProperties = { fontSize: "0.875rem", fontWeight: 700, width: "6rem" };

const secTag = (bg: string, fg = "#121212"): CSSProperties => ({
  fontSize: "0.8125rem",
  fontWeight: 700,
  background: bg,
  color: fg,
  border: "0.125rem solid #121212",
  borderRadius: "0.375rem",
  padding: "0.1875rem 0.625rem",
});

const reviewSticker = (bg: string, r: number): CSSProperties => ({
  fontSize: "0.8125rem",
  fontWeight: 700,
  background: bg,
  border: "0.1563rem solid #121212",
  borderRadius: "0.625rem",
  padding: "0.375rem 0.75rem",
  boxShadow: "0.125rem 0.125rem 0 #121212",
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
        style={{ borderBottom: "0.1875rem solid #121212", background: "#FFFCF2", display: "flex", flexDirection: "column", gap: "1.25rem" }}
      >
        <div role="group" aria-label="Filter by repo" style={{ display: "flex", alignItems: "center", gap: "0.875rem", flexWrap: "wrap" }}>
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
        <div role="group" aria-label="Filter by state" style={{ display: "flex", alignItems: "center", gap: "0.875rem", flexWrap: "wrap" }}>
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
        <div className="os-list" style={{ flex: "1 1 26.25rem", maxWidth: "100%", display: "flex", flexDirection: "column", gap: "1.125rem" }}>
          <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", fontWeight: 700, padding: "0 0.25rem 0.25rem" }}>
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
                    ? { background: "#FFD23F", boxShadow: "0.3125rem 0.3125rem 0 #121212", transform: "translate(-0.125rem,-0.125rem)" }
                    : { background: "#fff", boxShadow: "0.1875rem 0.1875rem 0 #121212" }
                }
              >
                <span style={{ display: "flex", alignItems: "center", gap: "0.625rem", width: "100%", flexWrap: "wrap" }}>
                  <span style={dotStyle(p.color)} />
                  <span className="mono" style={{ fontSize: "0.8125rem", fontWeight: 700 }}>
                    {p.repoFull}
                  </span>
                  <span className="mono" style={{ fontSize: "0.8125rem", fontWeight: 700, color: "#2F47D9" }}>
                    #{p.num}
                  </span>
                  <span style={statusStyle(p)}>{p.statusLabel}</span>
                </span>
                <b style={{ fontSize: "1.1875rem", lineHeight: 1.3, letterSpacing: "-.01em" }}>{p.title}</b>
                <span className="mono" style={{ display: "flex", alignItems: "center", gap: "0.5rem", width: "100%", fontSize: "0.75rem", fontWeight: 700 }}>
                  <span style={{ background: "#7CE0B3", border: "0.125rem solid #121212", borderRadius: "0.375rem", padding: "0.0625rem 0.4375rem" }}>+{p.add}</span>
                  <span style={{ background: "#FF7AB6", border: "0.125rem solid #121212", borderRadius: "0.375rem", padding: "0.0625rem 0.4375rem" }}>−{p.del}</span>
                  <span style={{ marginLeft: "auto" }}>{p.month}</span>
                </span>
              </button>
            );
          })}
          {vis.length === 0 && (
            <div style={{ border: "0.1875rem dashed #121212", borderRadius: "1rem", padding: "2.5rem 1.75rem", textAlign: "center" }}>
              <b style={{ display: "block", fontSize: "1.375rem" }}>No PRs match those flags.</b>
              <p className="mono" style={{ margin: "0.75rem 0 1.375rem", fontSize: "0.8125rem" }}>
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
                  minHeight: "2.875rem",
                  padding: "0 1.125rem",
                  background: "#FFD23F",
                  border: "0.1875rem solid #121212",
                  borderRadius: "0.75rem",
                  fontWeight: 700,
                  fontSize: "0.9375rem",
                  boxShadow: "0.1875rem 0.1875rem 0 #121212",
                }}
              >
                $ reset flags
              </button>
            </div>
          )}
          <div className="mono" style={{ marginTop: "0.625rem", padding: "1.125rem 0.25rem 0", fontSize: "0.75rem", lineHeight: 1.6, borderTop: "0.1875rem dashed #121212", overflowWrap: "anywhere" }}>
            showing 8 of 34 merged + 1 open · full list on github.com/pulls?q=author:Abhay030405
          </div>
        </div>

        <div className="os-detail-col" style={{ flex: "1.6 1 41.25rem", minWidth: 0 }}>
          {cur && (
            <motion.article
              key={cur.id}
              className="win"
              aria-live="polite"
              style={{ boxShadow: "0.5rem 0.5rem 0 #121212" }}
              initial={reduce ? false : { opacity: 0, y: 18, rotate: -0.6 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            >
              <PrDetail p={cur} />
            </motion.article>
          )}
          {vis.length === 0 && (
            <div className="win" style={{ boxShadow: "0.5rem 0.5rem 0 #121212" }}>
              <div className="bar" style={{ background: "#fff" }}>
                {DOTS}
                <span style={{ flex: 1, textAlign: "center" }}>gh pr view</span>
              </div>
              <div className="mono" style={{ padding: "5rem 2.75rem", fontSize: "0.9375rem", lineHeight: 1.8 }}>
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
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <span style={dotStyle(p.color)} />
          <span className="mono" style={{ fontSize: "0.875rem", fontWeight: 700 }}>
            {p.repoFull} <span style={{ color: "#2F47D9" }}>#{p.num}</span>
          </span>
          <span style={statusBig(p)}>{p.statusLabel}</span>
          <span className="mono" style={{ marginLeft: "auto", fontSize: "0.8125rem", fontWeight: 700 }}>
            {p.month}
          </span>
        </div>
        <h3 style={{ margin: "1.375rem 0 0", fontSize: "clamp(1.875rem,2.6vw,2.625rem)", lineHeight: 1.08, letterSpacing: "-.035em" }}>{p.title}</h3>
        <div className="mono" style={{ display: "flex", gap: "0.625rem", flexWrap: "wrap", marginTop: "1.25rem", fontSize: "0.75rem", fontWeight: 700 }}>
          <span style={{ background: "#7CE0B3", border: "0.125rem solid #121212", borderRadius: "0.375rem", padding: "0.1875rem 0.5625rem" }}>+{p.add}</span>
          <span style={{ background: "#FF7AB6", border: "0.125rem solid #121212", borderRadius: "0.375rem", padding: "0.1875rem 0.5625rem" }}>−{p.del}</span>
          <span style={{ background: "#fff", border: "0.125rem solid #121212", borderRadius: "0.375rem", padding: "0.1875rem 0.5625rem" }}>{p.files} files</span>
          <span style={{ background: "#121212", color: "#FFFCF2", border: "0.125rem solid #121212", borderRadius: "0.375rem", padding: "0.1875rem 0.5625rem", overflowWrap: "anywhere" }}>
            {p.branch}
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(18.75rem,100%),1fr))", gap: "2.25rem", marginTop: "2.5rem" }}>
          <div>
            <span className="mono" style={secTag("#FF7AB6")}>
              ## the problem
            </span>
            <p style={{ margin: "1.125rem 0 0", fontSize: "1.125rem", lineHeight: 1.55 }}>{p.problem}</p>
          </div>
          <div>
            <span className="mono" style={secTag("#7CE0B3")}>
              ## what I changed
            </span>
            <ol style={{ listStyle: "none", margin: "1.125rem 0 0", padding: 0, display: "grid", gap: "0.875rem" }}>
              {p.changes.map((c) => (
                <li key={c.n} style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start", fontSize: "1.0625rem", lineHeight: 1.45 }}>
                  <span
                    style={{
                      width: "1.875rem",
                      height: "1.875rem",
                      flex: "none",
                      borderRadius: "50%",
                      border: "0.1563rem solid #121212",
                      display: "grid",
                      placeItems: "center",
                      fontWeight: 700,
                      fontSize: "0.875rem",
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

        <div style={{ marginTop: "2.75rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", marginBottom: "1rem" }}>
            <span className="mono" style={secTag("#FFD23F")}>
              ## the diff
            </span>
            <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700, overflowWrap: "anywhere" }}>
              {p.path}
            </span>
          </div>
          <div style={{ border: "0.1875rem solid #121212", borderRadius: "0.875rem", boxShadow: "0.3125rem 0.3125rem 0 #121212", overflow: "hidden", background: "#fff" }}>
            <div
              className="mono"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.625rem",
                padding: "0.625rem 1rem",
                borderBottom: "0.1875rem solid #121212",
                background: "#FFFCF2",
                fontSize: "0.75rem",
                fontWeight: 700,
                whiteSpace: "nowrap",
                overflow: "hidden",
              }}
            >
              <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{p.path}</span>
              <span style={{ marginLeft: "auto", background: "#7CE0B3", border: "0.0938rem solid #121212", borderRadius: "0.25rem", padding: "0 0.375rem" }}>+{p.dAdd}</span>
              <span style={{ background: "#FF7AB6", border: "0.0938rem solid #121212", borderRadius: "0.25rem", padding: "0 0.375rem" }}>−{p.dDel}</span>
              <span>unified</span>
            </div>
            <div style={{ overflowX: "auto", padding: "0.5rem 0" }} tabIndex={0} role="region" aria-label={`Diff of ${p.path}`}>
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

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(18.75rem,100%),1fr))", gap: "2.25rem", marginTop: "2.75rem" }}>
          <div>
            <span className="mono" style={secTag("#2F47D9", "#fff")}>
              ## review
            </span>
            <div style={{ display: "flex", gap: "0.625rem", flexWrap: "wrap", marginTop: "1.125rem" }}>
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
            <p style={{ margin: "1.125rem 0 0", fontSize: "1.0625rem", lineHeight: 1.5 }}>{p.review}</p>
          </div>
          <div>
            <span className="mono" style={secTag("#121212", "#FFD23F")}>
              ## impact
            </span>
            <p
              style={{
                margin: "1.125rem 0 0",
                fontSize: "1.1875rem",
                lineHeight: 1.4,
                fontWeight: 700,
                background: "#FFD23F",
                border: "0.1875rem solid #121212",
                borderRadius: "0.875rem",
                padding: "1rem 1.125rem",
                boxShadow: "0.25rem 0.25rem 0 #121212",
                transform: "rotate(-.6deg)",
              }}
            >
              &gt; {p.impact}
            </p>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap", marginTop: "2.75rem", paddingTop: "1.75rem", borderTop: "0.1875rem dashed #121212" }}>
          <a
            className="btn"
            href={p.url}
            target="_blank"
            rel="noreferrer"
            style={{
              textDecoration: "none",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.625rem",
              minHeight: "3.25rem",
              padding: "0 1.375rem",
              background: "#2F47D9",
              color: "#fff",
              border: "0.1875rem solid #121212",
              borderRadius: "0.875rem",
              fontWeight: 700,
              fontSize: "1.125rem",
              boxShadow: "0.3125rem 0.3125rem 0 #121212",
            }}
          >
            View on GitHub ↗
          </a>
          <span className="mono" style={{ fontSize: "0.75rem", color: "#4A4A4A", overflowWrap: "anywhere" }}>
            {p.url}
          </span>
        </div>
      </div>
    </>
  );
}
