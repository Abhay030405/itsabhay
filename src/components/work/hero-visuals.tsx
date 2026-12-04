import type { CSSProperties } from "react";
import type { ProjectSlug } from "@/data/profile";
import { rng } from "./highlight";

/* The six redrawn "screenshots" in the hero window — Project.dc.html <sc-if p.isX> blocks, ported 1:1. */

const mono: CSSProperties = { fontFamily: "var(--font-mono)" };

/* ───────────── Ledgerly · dashboard ───────────── */
const lh = [38, 55, 47, 72, 60, 88, 66, 94, 80, 70, 84, 58];
const pillBase: CSSProperties = { ...mono, fontSize: "0.625rem", fontWeight: 700, border: "0.125rem solid #121212", borderRadius: "62.4375rem", padding: "0.0625rem 0.5rem" };
const st = { ok: { ...pillBase, background: "#7CE0B3" }, rv: { ...pillBase, background: "#FF7AB6" } };
const ledgerRows: [string, string, string, string, "ok" | "rv"][] = [
  ["02 Oct", "AWS · ap-south-1", "₹48,210", "matched", "ok"],
  ["05 Oct", "IndiGo · offsite BLR", "₹1,12,400", "matched", "ok"],
  ["09 Oct", "Figma · 6 seats", "$90.00", "matched", "ok"],
  ["14 Oct", "Third Wave Coffee", "₹2,340", "review", "rv"],
  ["21 Oct", "Notion · annual", "$480.00", "matched", "ok"],
  ["28 Oct", "Uber · airport", "₹1,180", "review", "rv"],
];
const navItem: CSSProperties = { fontSize: "0.9375rem", padding: "0.5625rem 0.75rem" };
const kpi = (bg: string): CSSProperties => ({ border: "0.1563rem solid #121212", borderRadius: "0.75rem", padding: "0.75rem 0.875rem", background: bg });

function Ledgerly() {
  return (
    <div style={{ display: "flex", height: "100%", background: "#FFFCF2" }}>
      <div style={{ width: "13.75rem", flex: "none", borderRight: "0.1875rem solid #121212", padding: "1.375rem 1rem", display: "flex", flexDirection: "column", gap: "0.375rem", background: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", marginBottom: "1rem" }}>
          <span style={{ width: "2rem", height: "2rem", borderRadius: "0.5625rem", background: "#FFD23F", border: "0.1563rem solid #121212", display: "grid", placeItems: "center", fontWeight: 700, fontSize: "1rem" }}>L</span>
          <b style={{ fontSize: "1.1875rem" }}>Ledgerly</b>
        </div>
        <span style={{ ...navItem, borderRadius: "0.5625rem", background: "#121212", color: "#FFFCF2", fontWeight: 700 }}>Overview</span>
        <span style={navItem}>Splits</span>
        <span style={{ ...navItem, display: "flex", justifyContent: "space-between" }}>
          Reconcile{" "}
          <b className="mono" style={{ fontSize: "0.6875rem", background: "#FF7AB6", border: "0.125rem solid #121212", borderRadius: "62.4375rem", padding: "0 0.4375rem" }}>12</b>
        </span>
        <span style={navItem}>Teams</span>
        <span style={navItem}>Receipts</span>
        <span style={navItem}>Exports</span>
        <div style={{ marginTop: "auto", border: "0.1563rem solid #121212", borderRadius: "0.75rem", padding: "0.625rem 0.75rem", background: "#FFFCF2" }}>
          <span className="mono" style={{ fontSize: "0.625rem", fontWeight: 700 }}>WORKSPACE</span>
          <b style={{ display: "block", fontSize: "0.875rem" }}>Northwind · INR</b>
        </div>
      </div>
      <div style={{ flex: 1, minWidth: 0, padding: "1.625rem 1.875rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.875rem" }}>
          <b style={{ fontSize: "1.75rem", letterSpacing: "-.02em" }}>October 2026 close</b>
          <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700, background: "#7CE0B3", border: "0.125rem solid #121212", borderRadius: "62.4375rem", padding: "0.25rem 0.75rem" }}>reconciled · 40 min</span>
          <span style={{ marginLeft: "auto", fontWeight: 700, fontSize: "0.875rem", border: "0.1563rem solid #121212", borderRadius: "0.625rem", padding: "0.4375rem 0.875rem", background: "#fff", boxShadow: "0.1875rem 0.1875rem 0 #121212" }}>Export CSV</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,minmax(0,1fr))", gap: "0.875rem" }}>
          {(
            [
              ["OWED", "₹1.2L", "#fff"],
              ["SETTLED", "94%", "#FFD23F"],
              ["AUTO-MATCHED", "91%", "#7CE0B3"],
              ["TEAMS", "1,200", "#fff"],
            ] as const
          ).map(([k, v, bg]) => (
            <div key={k} style={kpi(bg)}>
              <div className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700 }}>{k}</div>
              <b style={{ fontSize: "1.75rem" }}>{v}</b>
            </div>
          ))}
        </div>
        <div style={{ flex: 1, display: "flex", gap: "1.125rem", minHeight: 0 }}>
          <div style={{ flex: 1.1, minWidth: 0, border: "0.1563rem solid #121212", borderRadius: "0.75rem", background: "#fff", padding: "0.875rem 1rem", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <b style={{ fontSize: "0.9375rem" }}>Spend by week</b>
              <span className="mono" style={{ fontSize: "0.6875rem" }}>INR · 12 wks</span>
            </div>
            <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: "0.5rem", borderBottom: "0.125rem solid #121212" }}>
              {lh.map((h, i) => (
                <span
                  key={i}
                  style={{ flex: 1, height: `${h}%`, background: i === 7 ? "#FF7AB6" : i % 2 ? "#2F47D9" : "#FFD23F", border: "0.125rem solid #121212", borderBottom: 0, borderRadius: "0.25rem 0.25rem 0 0" }}
                />
              ))}
            </div>
          </div>
          <div style={{ flex: 1, minWidth: 0, border: "0.1563rem solid #121212", borderRadius: "0.75rem", background: "#fff", padding: "0.875rem 1rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <b style={{ fontSize: "0.9375rem" }}>Bank lines</b>
              <span className="mono" style={{ fontSize: "0.6875rem" }}>HDFC · Oct</span>
            </div>
            {ledgerRows.map(([d, m, a, s, k]) => (
              <div key={d} style={{ display: "flex", alignItems: "center", gap: "0.625rem", fontSize: "0.8125rem", borderBottom: "0.0938rem dashed #CFC5A8", padding: "0.375rem 0" }}>
                <span className="mono" style={{ fontSize: "0.6875rem", width: "2.75rem", flex: "none" }}>{d}</span>
                <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m}</span>
                <b>{a}</b>
                <span style={st[k]}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <span style={{ position: "absolute", right: "2.125rem", top: "6rem", background: "#FF7AB6", border: "0.1875rem solid #121212", borderRadius: "0.875rem", padding: "0.5625rem 0.9375rem", fontWeight: 700, fontSize: "1.0625rem", boxShadow: "0.25rem 0.25rem 0 #121212", transform: "rotate(6deg)" }}>
        3 days → 40 min
      </span>
    </div>
  );
}

/* ───────────── Patchwork · diff viewer ───────────── */
type DL = [string, string, "" | "add" | "del"];
const dl: DL[] = [
  ["11", "import { tokenize } from './lex'", ""],
  ["12", "", ""],
  ["13", "export function merge(a, b) {", ""],
  ["14", "  const out = diffLines(a, b)", "del"],
  ["15", "  const res = out.map(fmt)", "del"],
  ["16", "  return res.join('\\n')", "del"],
  ["17", "}", ""],
  ["18", "", ""],
  ["19", "export function conflicts(m) {", ""],
  ["20", "  return m.filter(isConflict)", "del"],
  ["21", "}", ""],
  ["22", "", ""],
  ["23", "export default merge", ""],
  ["24", "// v2: AST-aware hunks", ""],
];
const dr: DL[] = [
  ["11", "import { tokenize } from './lex'", ""],
  ["12", "import { align } from './ast'", "add"],
  ["13", "export function merge(a, b) {", ""],
  ["14", "  const ta = tokenize(a)", "add"],
  ["15", "  const tb = tokenize(b)", "add"],
  ["16", "  return align(ta, tb).render()", "add"],
  ["17", "}", ""],
  ["18", "", ""],
  ["19", "export function conflicts(m) {", ""],
  ["20", "  return m.hunks.filter(overlaps)", "add"],
  ["21", "}", ""],
  ["22", "", ""],
  ["23", "export default merge", ""],
  ["24", "// v2: AST-aware hunks", ""],
];
const fileRow: CSSProperties = { paddingLeft: "1rem", display: "flex", justifyContent: "space-between", paddingRight: "0.5rem" };

function DiffCol({ lines }: { lines: DL[] }) {
  return lines.map(([n, t, c]) => (
    <div key={n} className={"cl2" + (c ? " " + c : "")}>
      <i>{n}</i>
      <span>{t}</span>
    </div>
  ));
}

function Patchwork() {
  return (
    <div style={{ height: "100%", display: "flex", background: "#fff" }}>
      <div style={{ width: "13.75rem", flex: "none", borderRight: "0.1875rem solid #121212", background: "#FFFCF2", padding: "1.125rem 0.875rem" }} className="mono">
        <div style={{ fontSize: "0.6875rem", fontWeight: 700, marginBottom: "0.75rem" }}>CHANGED FILES · 4</div>
        <div style={{ fontSize: "0.8125rem", lineHeight: 2.1 }}>
          <div>▾ src/</div>
          <div style={{ ...fileRow, background: "#FFD23F", border: "0.125rem solid #121212", borderRadius: "0.375rem" }}>
            merge.ts <b>M</b>
          </div>
          <div style={fileRow}>
            ast.ts <b style={{ color: "#1B7A50" }}>A</b>
          </div>
          <div style={fileRow}>
            lex.ts <b>·</b>
          </div>
          <div>▾ test/</div>
          <div style={fileRow}>
            merge.test.ts <b>M</b>
          </div>
        </div>
        <div style={{ marginTop: "1.625rem", border: "0.1563rem solid #121212", borderRadius: "0.625rem", padding: "0.625rem", background: "#fff", fontSize: "0.6875rem", lineHeight: 1.7 }}>
          <b>parser</b> tree-sitter-ts
          <br />
          <b>mode</b> 3-way · AST
          <br />
          <b>time</b> 14 ms (worker)
        </div>
      </div>
      <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
        <div className="mono" style={{ display: "flex", gap: "0.625rem", alignItems: "center", padding: "0.75rem 1rem", borderBottom: "0.1875rem solid #121212", fontSize: "0.8125rem", whiteSpace: "nowrap" }}>
          <b>src/merge.ts</b>
          <span style={{ background: "#7CE0B3", border: "0.125rem solid #121212", borderRadius: "0.3125rem", padding: "0 0.4375rem" }}>+24</span>
          <span style={{ background: "#FF7AB6", border: "0.125rem solid #121212", borderRadius: "0.3125rem", padding: "0 0.4375rem" }}>−9</span>
          <span style={{ marginLeft: "auto", display: "inline-flex", border: "0.125rem solid #121212", borderRadius: "0.5rem", overflow: "hidden" }}>
            <b style={{ background: "#121212", color: "#FFD23F", padding: "0.1875rem 0.625rem" }}>split</b>
            <span style={{ padding: "0.1875rem 0.625rem" }}>unified</span>
          </span>
        </div>
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 0, paddingTop: "0.75rem" }}>
          <div style={{ borderRight: "0.1875rem solid #121212", minWidth: 0 }}>
            <DiffCol lines={dl} />
          </div>
          <div style={{ minWidth: 0 }}>
            <DiffCol lines={dr} />
          </div>
        </div>
      </div>
      <span style={{ position: "absolute", right: "1.75rem", bottom: "1.75rem", display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#FFD23F", border: "0.1875rem solid #121212", borderRadius: "0.75rem", padding: "0.5625rem 0.9375rem", fontSize: "1.0625rem", fontWeight: 700, boxShadow: "0.25rem 0.25rem 0 #121212", transform: "rotate(-3deg)" }}>
        <svg aria-hidden="true" width="1.125rem" height="1.125rem" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12l5 5L20 6" />
        </svg>
        3 conflicts auto-resolved
      </span>
    </div>
  );
}

/* ───────────── Fathom · terminal ───────────── */
const Y: CSSProperties = { color: "#FFD23F", fontWeight: 700 };
const W: CSSProperties = { color: "#FFFCF2" };
const D: CSSProperties = { color: "#B8B2A2" };
const E: CSSProperties = { background: "#FF7AB6", color: "#121212", fontWeight: 700, padding: "0 0.375rem", borderRadius: "0.1875rem" };
const WR: CSSProperties = { background: "#FFD23F", color: "#121212", fontWeight: 700, padding: "0 0.375rem", borderRadius: "0.1875rem" };
const OK: CSSProperties = { background: "#7CE0B3", color: "#121212", fontWeight: 700, padding: "0.0625rem 0.5625rem", borderRadius: "0.3125rem" };
const fl: [CSSProperties, string][][] = [
  [[Y, "$ "], [W, "fathom 'status>=500 route=/pay' --since 24h logs/*.gz"]],
  [[D, 'planning: literal "/pay" · 2 field filters · 48 files']],
  [[D, "scanning 10.2 GB on 12 cores "]],
  [[W, "09:41:07 "], [E, "ERR"], [W, " /pay  timeout upstream=razorpay  id=a91f"]],
  [[W, "09:41:09 "], [E, "ERR"], [W, " /pay  500 retry=2  id=8f3c"]],
  [[W, "11:02:55 "], [E, "ERR"], [W, " /pay  500 pool exhausted (max=50)"]],
  [[W, "14:18:30 "], [WR, "WRN"], [W, " /pay  slow 1.9s p95  region=blr-1"]],
  [[W, "16:47:12 "], [E, "ERR"], [W, " /pay  500 idempotency clash  id=c0de"]],
  [[W, "19:05:41 "], [E, "ERR"], [W, " /pay  502 gateway  upstream=razorpay"]],
  [[D, "… 306 more"]],
  [[OK, "312 matches · 10.2 GB in 1.84s"]],
  [[Y, "$ "], [W, "fathom … --count --by upstream"]],
  [[W, "razorpay  "], [Y, "214"], [W, "   pg-pool  "], [Y, "61"], [W, "   other  "], [Y, "37"]],
];
const fathomHist = (() => {
  const fr = rng(9);
  return Array.from({ length: 24 }, (_, i) => {
    const hh = Math.round(14 + fr() * 40 + (i === 9 || i === 11 || i === 16 ? 40 : 0));
    return { h: Math.min(100, hh), hot: hh > 60 };
  });
})();

function Fathom() {
  return (
    <div style={{ height: "100%", display: "flex", background: "#121212", color: "#FFFCF2" }}>
      <div style={{ flex: 1.5, minWidth: 0, padding: "1.75rem 2rem", display: "flex", flexDirection: "column" }}>
        {fl.map((l, i) => (
          <div key={i} className="tl" style={i === 10 ? { margin: "0.5rem 0" } : undefined}>
            {l.map(([s, t], j) => (
              <span key={j} style={s}>
                {t}
              </span>
            ))}
          </div>
        ))}
        <div className="tl" style={{ marginTop: "0.375rem" }}>
          <b style={{ color: "#FFD23F" }}>$</b>{" "}
          <span className="blink" style={{ display: "inline-block", width: "0.625rem", height: "1.125rem", background: "#FFD23F", verticalAlign: "middle" }} />
        </div>
      </div>
      <div style={{ flex: 1, minWidth: 0, borderLeft: "0.1875rem solid #FFFCF2", padding: "1.75rem 1.75rem", display: "flex", flexDirection: "column", gap: "1.125rem" }}>
        <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700, color: "#FFD23F" }}>MATCHES / HOUR · last 24h</span>
        <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: "0.25rem", borderBottom: "0.125rem solid #FFFCF2", paddingBottom: "0.125rem" }}>
          {fathomHist.map((b, i) => (
            <span key={i} style={{ flex: 1, height: `${b.h}%`, background: b.hot ? "#FF7AB6" : "#FFD23F", border: "0.0938rem solid #FFFCF2", borderRadius: "0.125rem 0.125rem 0 0" }} />
          ))}
        </div>
        <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontSize: "0.6875rem" }}>
          <span>00:00</span>
          <span>12:00</span>
          <span>23:59</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
          <div style={{ background: "#FFD23F", color: "#121212", border: "0.1563rem solid #FFFCF2", borderRadius: "0.75rem", padding: "0.625rem 0.75rem" }}>
            <b style={{ fontSize: "1.75rem", letterSpacing: "-.03em" }}>1.84s</b>
            <div className="mono" style={{ fontSize: "0.6563rem", fontWeight: 700 }}>10.2 GB scanned</div>
          </div>
          <div style={{ background: "#7CE0B3", color: "#121212", border: "0.1563rem solid #FFFCF2", borderRadius: "0.75rem", padding: "0.625rem 0.75rem" }}>
            <b style={{ fontSize: "1.75rem", letterSpacing: "-.03em" }}>5.5 GB/s</b>
            <div className="mono" style={{ fontSize: "0.6563rem", fontWeight: 700 }}>12 cores · 148 MB RSS</div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ───────────── Relay · whiteboard ───────────── */
const sq36: CSSProperties = { width: "2.25rem", height: "2.25rem" };
const avatar = (bg: string, first: boolean, fg = "#121212"): CSSProperties => ({
  width: "2.375rem",
  height: "2.375rem",
  borderRadius: "50%",
  background: bg,
  color: fg,
  border: "0.1875rem solid #121212",
  display: "grid",
  placeItems: "center",
  fontSize: "0.75rem",
  fontWeight: 700,
  marginLeft: first ? 0 : "-0.625rem",
});
const sticky = (left: string, top: string, bg: string, rot: number): CSSProperties => ({
  position: "absolute",
  left,
  top,
  width: "10.625rem",
  height: "8.125rem",
  background: bg,
  border: "0.1875rem solid #121212",
  borderRadius: "0.5rem",
  padding: "0.75rem",
  fontSize: "1.125rem",
  fontWeight: 700,
  transform: `rotate(${rot}deg)`,
  boxShadow: "0.25rem 0.25rem 0 #121212",
});
const cursors: [string, string, string, string, string][] = [
  ["44%", "40%", "#FF7AB6", "#121212", "Priya"],
  ["80%", "38%", "#7CE0B3", "#121212", "Sam"],
  ["20%", "70%", "#FFD23F", "#121212", "Arjun"],
  ["58%", "84%", "#2F47D9", "#fff", "Riya"],
];

function Relay() {
  return (
    <div style={{ height: "100%", backgroundColor: "#FFFCF2", backgroundImage: "radial-gradient(#D9D0B6 0.1rem,transparent 0.1rem)", backgroundSize: "1.375rem 1.375rem", position: "relative" }}>
      <div style={{ position: "absolute", left: "1.375rem", top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: "0.5rem", background: "#fff", border: "0.1875rem solid #121212", borderRadius: "0.875rem", padding: "0.625rem", boxShadow: "0.25rem 0.25rem 0 #121212" }}>
        <span style={{ ...sq36, borderRadius: "0.5625rem", background: "#121212", display: "grid", placeItems: "center" }}>
          <svg aria-hidden="true" width="1.125rem" height="1.125rem" viewBox="0 0 18 20">
            <path d="M2 2l13 7-6 1.5L6 17z" fill="#FFD23F" />
          </svg>
        </span>
        <span style={{ ...sq36, borderRadius: "0.5625rem", border: "0.1563rem solid #121212", background: "#FFD23F" }} />
        <span style={{ ...sq36, borderRadius: "50%", border: "0.1563rem solid #121212" }} />
        <span style={{ ...sq36, display: "grid", placeItems: "center" }}>
          <svg aria-hidden="true" width="1.375rem" height="1.375rem" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="2.6" strokeLinecap="round">
            <path d="M4 20L20 4" />
          </svg>
        </span>
        <span className="mono" style={{ ...sq36, display: "grid", placeItems: "center", fontWeight: 700, fontSize: "1.125rem" }}>T</span>
      </div>
      <div style={{ position: "absolute", right: "1.375rem", top: "1.25rem", display: "flex", alignItems: "center", gap: "0.625rem" }}>
        <div style={{ display: "flex" }}>
          <span style={avatar("#FF7AB6", true)}>PN</span>
          <span style={avatar("#7CE0B3", false)}>SM</span>
          <span style={avatar("#FFD23F", false)}>AK</span>
          <span style={avatar("#2F47D9", false, "#fff")}>RV</span>
        </div>
        <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700, background: "#121212", color: "#FFFCF2", borderRadius: "62.4375rem", padding: "0.375rem 0.75rem" }}>+196 editing</span>
        <span style={{ fontWeight: 700, fontSize: "0.875rem", background: "#2F47D9", color: "#fff", border: "0.1563rem solid #121212", borderRadius: "0.625rem", padding: "0.4375rem 0.875rem", boxShadow: "0.1875rem 0.1875rem 0 #121212" }}>Share</span>
      </div>
      <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
        <path d="M24 34 C 30 50, 34 52, 38 56" fill="none" stroke="#121212" strokeWidth="3" strokeDasharray="7 6" vectorEffect="non-scaling-stroke" />
        <path d="M48 30 C 56 30, 58 28, 63 26" fill="none" stroke="#121212" strokeWidth="3" vectorEffect="non-scaling-stroke" />
        <path d="M52 66 C 60 76, 66 76, 72 70" fill="none" stroke="#121212" strokeWidth="3" vectorEffect="non-scaling-stroke" />
      </svg>
      <div style={sticky("12%", "16%", "#FFD23F", -4)}>
        Q3 roadmap
        <div className="mono" style={{ fontSize: "0.6875rem", marginTop: "0.5rem", fontWeight: 400 }}>3 themes · 11 bets</div>
      </div>
      <div style={sticky("36%", "12%", "#FF7AB6", 3)}>Ship CRDT sync</div>
      <div style={sticky("63%", "14%", "#7CE0B3", -2)}>Fix cursor jitter</div>
      <div style={{ position: "absolute", left: "33%", top: "54%", width: "13.75rem", height: "4.625rem", background: "#2F47D9", color: "#fff", border: "0.1875rem solid #121212", borderRadius: "1rem", display: "grid", placeItems: "center", fontSize: "1.25rem", fontWeight: 700, boxShadow: "0.25rem 0.25rem 0 #121212" }}>
        Launch v2
      </div>
      <div style={{ position: "absolute", left: "68%", top: "60%", width: "9.375rem", height: "6.875rem", border: "0.1875rem solid #121212", borderRadius: "50%", background: "#fff", display: "grid", placeItems: "center", fontWeight: 700, fontSize: "1rem" }}>
        Retro
      </div>
      {cursors.map(([left, top, bg, fg, name]) => (
        <div key={name} style={{ position: "absolute", left, top, display: "flex", alignItems: "flex-start", gap: "0.125rem" }}>
          <svg aria-hidden="true" width="1.375rem" height="1.5rem" viewBox="0 0 18 20">
            <path d="M2 2l13 7-6 1.5L6 17z" fill={bg} stroke="#121212" strokeWidth="2" strokeLinejoin="round" />
          </svg>
          <span style={{ background: bg, color: fg, border: "0.125rem solid #121212", borderRadius: "0.375rem", fontSize: "0.75rem", fontWeight: 700, padding: "0.125rem 0.4375rem", marginTop: "0.875rem" }}>{name}</span>
        </div>
      ))}
      <div style={{ position: "absolute", right: "1.375rem", bottom: "1.375rem", width: "11.25rem", height: "6.875rem", background: "#fff", border: "0.1875rem solid #121212", borderRadius: "0.75rem", boxShadow: "0.1875rem 0.1875rem 0 #121212", padding: "0.5rem", display: "flex", flexDirection: "column", gap: "0.375rem" }}>
        <span className="mono" style={{ fontSize: "0.625rem", fontWeight: 700 }}>MINIMAP · 4,212 objects</span>
        <div style={{ flex: 1, position: "relative", background: "#FFFCF2", border: "0.0938rem solid #121212", borderRadius: "0.375rem" }}>
          <span style={{ position: "absolute", left: "30%", top: "20%", width: "40%", height: "50%", border: "0.125rem solid #2F47D9", background: "rgba(47,71,217,.12)" }} />
          <span style={{ position: "absolute", left: "12%", top: "30%", width: "0.5rem", height: "0.5rem", background: "#FFD23F", border: "0.0625rem solid #121212" }} />
          <span style={{ position: "absolute", left: "70%", top: "60%", width: "0.5rem", height: "0.5rem", background: "#FF7AB6", border: "0.0625rem solid #121212" }} />
        </div>
      </div>
      <span className="mono" style={{ position: "absolute", left: "6rem", bottom: "1.375rem", fontSize: "0.75rem", fontWeight: 700, background: "#121212", color: "#FFFCF2", borderRadius: "0.5rem", padding: "0.375rem 0.6875rem" }}>
        60 fps · synced 12 ms ago · offline-ready
      </span>
    </div>
  );
}

/* ───────────── Atlas · pipeline graph ───────────── */
const atlasBars = (() => {
  const ar = rng(42);
  return Array.from({ length: 24 }, (_, j) => Math.round(30 + 55 * (0.5 + 0.5 * Math.sin(((j - 6) / 24) * Math.PI * 2)) * (0.75 + ar() * 0.25)));
})();
const atlasNodes: { l: string; t: string; bg: string; name: string; sub: string; fg?: string; dashed?: boolean }[] = [
  { l: "1%", t: "8%", bg: "#FFFCF2", name: "Web SDK", sub: "js · 1.1M/d" },
  { l: "1%", t: "40%", bg: "#FFFCF2", name: "Mobile SDK", sub: "rn · 640k/d" },
  { l: "1%", t: "72%", bg: "#FFFCF2", name: "Services", sub: "py · 260k/d" },
  { l: "18%", t: "40%", bg: "#FFD23F", name: "API Gateway", sub: "batch ≤ 500" },
  { l: "35%", t: "40%", bg: "#7CE0B3", name: "Validator λ", sub: "schema v14" },
  { l: "52%", t: "24%", bg: "#FF7AB6", name: "Kafka · MSK", sub: "64 partitions" },
  { l: "52%", t: "64%", bg: "#fff", name: "DLQ topic", sub: "0.02% · replay", dashed: true },
  { l: "69%", t: "24%", bg: "#7CE0B3", name: "Enricher λ", sub: "geo · ua · dedupe" },
  { l: "86%", t: "24%", bg: "#2F47D9", name: "S3 Parquet", sub: "dt=hourly", fg: "#fff" },
  { l: "86%", t: "64%", bg: "#FFD23F", name: "Athena", sub: "SQL · < 5 min" },
];
const flowPaths = ["M13 18 C 16 18, 15 50, 18 50", "M13 50 L 18 50", "M13 82 C 16 82, 15 50, 18 50", "M30 50 L 35 50", "M47 50 C 50 50, 49 34, 52 34"];
const flowPaths2 = ["M64 34 L 69 34", "M81 34 L 86 34", "M92 44 L 92 64"];
const statCard = (bg: string): CSSProperties => ({ width: "10.625rem", flex: "none", border: "0.1563rem solid #121212", borderRadius: "0.75rem", padding: "0.75rem 0.875rem", background: bg });

function Atlas() {
  return (
    <div style={{ height: "100%", background: "#fff", display: "flex", flexDirection: "column" }}>
      <div style={{ flex: 1, position: "relative", minHeight: 0, margin: "1.25rem 1.625rem 0" }}>
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
          {flowPaths.map((d) => (
            <path key={d} className="flow" d={d} fill="none" stroke="#121212" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          ))}
          <path d="M47 50 C 50 50, 49 74, 52 74" fill="none" stroke="#FF7AB6" strokeWidth="3" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
          {flowPaths2.map((d) => (
            <path key={d} className="flow" d={d} fill="none" stroke="#121212" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        {atlasNodes.map((n) => (
          <div
            key={n.name}
            className="node2"
            style={{ left: n.l, top: n.t, width: "12%", height: "20%", background: n.bg, color: n.fg, borderStyle: n.dashed ? "dashed" : undefined }}
          >
            {n.name}
            <small>{n.sub}</small>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: "1rem", padding: "1.125rem 1.625rem 1.5rem", height: "11.875rem", borderTop: "0.1875rem solid #121212", marginTop: "1rem", background: "#FFFCF2" }}>
        <div style={{ flex: 1, minWidth: 0, border: "0.1563rem solid #121212", borderRadius: "0.75rem", padding: "0.625rem 0.75rem", display: "flex", flexDirection: "column", gap: "0.375rem", background: "#fff" }}>
          <span className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700 }}>EVENTS / HOUR · today</span>
          <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: "0.25rem" }}>
            {atlasBars.map((h, j) => (
              <span key={j} style={{ flex: 1, height: `${h}%`, background: j === 14 ? "#FF7AB6" : "#2F47D9", border: "0.0938rem solid #121212", borderRadius: "0.125rem" }} />
            ))}
          </div>
        </div>
        {(
          [
            ["TODAY", "2.0M", "events landed", "#FFD23F"],
            ["COST", "$0.40", "per million", "#7CE0B3"],
            ["CONSUMER LAG", "38s", "p95 · healthy", "#fff"],
          ] as const
        ).map(([k, v, s, bg]) => (
          <div key={k} style={statCard(bg)}>
            <span className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700 }}>{k}</span>
            <b style={{ display: "block", fontSize: "2.25rem", letterSpacing: "-.03em" }}>{v}</b>
            <span className="mono" style={{ fontSize: "0.6875rem" }}>{s}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ───────────── Tidepool · phones ───────────── */
const tideHabits: [string, string, boolean][] = [
  ["Read 20 pages", "41d", true],
  ["Run 3 km", "12d", true],
  ["No phone after 11", "26d", true],
  ["Water × 8", "9d", true],
  ["Meditate", "—", false],
];
const tideHeat = (() => {
  const tr = rng(3);
  return Array.from({ length: 35 }, () => {
    const v = tr();
    return v < 0.12 ? "#fff" : v < 0.35 ? "#7CE0B3" : v < 0.7 ? "#FFD23F" : "#FF7AB6";
  });
})();
const phone: CSSProperties = { width: "13.75rem", height: "27.5rem", flex: "none", background: "#FFFCF2", border: "0.1875rem solid #121212", borderRadius: "2.125rem", boxShadow: "0.375rem 0.375rem 0 #121212", padding: "0.875rem", display: "flex", flexDirection: "column", gap: "0.625rem" };
const notch: CSSProperties = { width: "3.75rem", height: "0.5rem", borderRadius: "6.1875rem", background: "#121212" };
const floatTag = (pos: CSSProperties, bg: string, rot: number): CSSProperties => ({
  position: "absolute",
  ...pos,
  background: bg,
  border: "0.1875rem solid #121212",
  borderRadius: "0.75rem",
  padding: "0.625rem 0.9375rem",
  fontWeight: 700,
  fontSize: "1.125rem",
  boxShadow: "0.25rem 0.25rem 0 #121212",
  transform: `rotate(${rot}deg)`,
});

function Tidepool() {
  return (
    <div style={{ height: "100%", background: "#2F47D9", display: "flex", alignItems: "center", justifyContent: "center", gap: "3rem", padding: "1.5rem", position: "relative" }}>
      <div style={{ ...phone, padding: "0.875rem 0.875rem", transform: "rotate(-3deg)" }}>
        <span style={{ ...notch, alignSelf: "center" }} />
        <span className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700, marginTop: "0.375rem" }}>TODAY · THU</span>
        <b style={{ fontSize: "1.375rem", letterSpacing: "-.02em" }}>4 of 5 done</b>
        {tideHabits.map(([t, n, on]) => (
          <div key={t} style={{ display: "flex", alignItems: "center", gap: "0.625rem", border: "0.1563rem solid #121212", borderRadius: "0.75rem", padding: "0.5rem 0.625rem", background: "#fff", fontSize: "0.875rem", fontWeight: 700 }}>
            <span style={{ width: "1.375rem", height: "1.375rem", flex: "none", borderRadius: "50%", border: "0.1563rem solid #121212", background: on ? "#7CE0B3" : "#fff" }} />
            <span style={{ flex: 1 }}>{t}</span>
            <span className="mono" style={{ fontSize: "0.625rem" }}>{n}</span>
          </div>
        ))}
      </div>
      <div style={{ ...phone, alignItems: "center", transform: "translateY(-0.875rem)" }}>
        <span style={notch} />
        <span className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700, marginTop: "0.5rem" }}>TIDE SCORE</span>
        <svg aria-hidden="true" width="10rem" height="10rem" viewBox="0 0 86 86">
          <circle cx="43" cy="43" r="32" fill="none" stroke="#EDE6D3" strokeWidth="10" />
          <circle cx="43" cy="43" r="32" fill="none" stroke="#FF7AB6" strokeWidth="10" strokeDasharray="165 201" transform="rotate(-90 43 43)" />
          <circle cx="43" cy="43" r="37.5" fill="none" stroke="#121212" strokeWidth="1.5" />
          <circle cx="43" cy="43" r="26.5" fill="none" stroke="#121212" strokeWidth="1.5" />
          <text x="43" y="50" textAnchor="middle" style={{ fontFamily: "var(--font-sans)" }} fontWeight="700" fontSize="22" fill="#121212">
            82
          </text>
        </svg>
        <b style={{ fontSize: "1.0625rem" }}>41 days rising</b>
        <span style={{ fontSize: "0.8125rem", textAlign: "center", lineHeight: 1.35 }}>One miss drains the tide a little. It never resets to zero.</span>
        <span style={{ marginTop: "auto", width: "100%", textAlign: "center", background: "#121212", color: "#FFD23F", borderRadius: "0.75rem", padding: "0.625rem", fontWeight: 700, fontSize: "0.9375rem" }}>Check in</span>
      </div>
      <div style={{ ...phone, transform: "rotate(3deg)" }}>
        <span style={{ ...notch, alignSelf: "center" }} />
        <span className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700, marginTop: "0.375rem" }}>LAST 5 WEEKS</span>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: "0.3125rem" }}>
          {tideHeat.map((col, i) => (
            <span key={i} style={{ aspectRatio: "1/1", borderRadius: "0.3125rem", border: "0.125rem solid #121212", background: col }} />
          ))}
        </div>
        <div style={{ border: "0.1563rem solid #121212", borderRadius: "0.75rem", padding: "0.625rem", background: "#7CE0B3", marginTop: "0.375rem" }}>
          <span className="mono" style={{ fontSize: "0.625rem", fontWeight: 700 }}>BEST RUN</span>
          <b style={{ display: "block", fontSize: "1.5rem" }}>63 days</b>
        </div>
        <div style={{ border: "0.1563rem solid #121212", borderRadius: "0.75rem", padding: "0.625rem", background: "#FFD23F" }}>
          <span className="mono" style={{ fontSize: "0.625rem", fontWeight: 700 }}>MOST LIKELY TO SLIP</span>
          <b style={{ display: "block", fontSize: "1.0625rem" }}>Sundays, 9pm</b>
        </div>
      </div>
      <span style={floatTag({ left: "5%", top: "12%" }, "#FFD23F", -6)}>HackBLR 2023 · Winner</span>
      <span style={floatTag({ right: "5%", bottom: "12%" }, "#fff", 5)}>8k downloads</span>
    </div>
  );
}

export function HeroVisual({ id }: { id: ProjectSlug }) {
  switch (id) {
    case "ledgerly":
      return <Ledgerly />;
    case "patchwork":
      return <Patchwork />;
    case "fathom":
      return <Fathom />;
    case "relay":
      return <Relay />;
    case "atlas":
      return <Atlas />;
    case "tidepool":
      return <Tidepool />;
  }
}
