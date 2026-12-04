import type { CSSProperties } from "react";
import type { ProjectSlug } from "@/data/profile";
import { screens, type ScreenLine } from "@/data/screens";

/* The hero "screenshot" of each case study: the agent's log on the left, its pipeline and numbers on the right. */

const INK = "#121212";
const PAPER = "#FFFCF2";
const tagStyle = (bg: string): CSSProperties => ({ background: bg, color: INK, fontWeight: 700, padding: "0 0.375rem", borderRadius: "0.1875rem" });

function LogLine({ line: [kind, text] }: { line: ScreenLine }) {
  if (kind === "cmd")
    return (
      <div className="tl">
        <span style={{ color: "#FFD23F", fontWeight: 700 }}>$ </span>
        <span style={{ color: PAPER }}>{text}</span>
      </div>
    );
  if (kind === "dim")
    return (
      <div className="tl" style={{ color: "#B8B2A2" }}>
        {text}
      </div>
    );
  if (kind === "out")
    return (
      <div className="tl" style={{ color: PAPER }}>
        {text}
      </div>
    );
  const [bg, tag] = kind === "ok" ? ["#7CE0B3", "OK "] : kind === "warn" ? ["#FFD23F", "WAIT"] : ["#FF7AB6", "FAIL"];
  return (
    <div className="tl">
      <span style={tagStyle(bg)}>{tag}</span> <span style={{ color: PAPER }}>{text}</span>
    </div>
  );
}

export function HeroVisual({ id }: { id: ProjectSlug }) {
  const s = screens[id];
  return (
    <div style={{ height: "100%", display: "flex", background: INK, color: PAPER, position: "relative" }}>
      <div style={{ flex: 1.5, minWidth: 0, padding: "1.75rem 2rem", display: "flex", flexDirection: "column", overflow: "hidden" }}>
        {s.lines.map((l, i) => (
          <LogLine key={i} line={l} />
        ))}
        <div className="tl" style={{ marginTop: "0.375rem" }}>
          <b style={{ color: "#FFD23F" }}>$</b> <span className="blink" style={{ display: "inline-block", width: "0.625rem", height: "1.125rem", background: "#FFD23F", verticalAlign: "middle" }} />
        </div>
      </div>
      <div style={{ flex: 1, minWidth: 0, borderLeft: `0.1875rem solid ${PAPER}`, background: PAPER, color: INK, padding: "1.75rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
        <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700 }}>
          PIPELINE
        </span>
        <div style={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", justifyContent: "center", gap: "0.5rem" }}>
          {s.flow.map((step, i) => (
            <div key={step} style={{ display: "flex", alignItems: "center", gap: "0.625rem" }}>
              <span className="mono" style={{ width: "1.75rem", height: "1.75rem", flex: "none", borderRadius: "50%", border: `0.1563rem solid ${INK}`, display: "grid", placeItems: "center", fontSize: "0.75rem", fontWeight: 700, background: i === s.flow.length - 1 ? "#7CE0B3" : "#fff" }}>
                {i + 1}
              </span>
              <span style={{ flex: 1, border: `0.1563rem solid ${INK}`, borderRadius: "0.625rem", padding: "0.375rem 0.75rem", background: "#fff", fontWeight: 700, fontSize: "1rem", boxShadow: `0.1875rem 0.1875rem 0 ${INK}`, transform: `rotate(${i % 2 ? 0.6 : -0.6}deg)` }}>{step}</span>
            </div>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "0.625rem" }}>
          {s.stats.map(([k, v, bg]) => (
            <div key={k} style={{ border: `0.1563rem solid ${INK}`, borderRadius: "0.75rem", padding: "0.5rem 0.625rem", background: bg, minWidth: 0 }}>
              <span className="mono" style={{ fontSize: "0.625rem", fontWeight: 700 }}>
                {k}
              </span>
              <b style={{ display: "block", fontSize: "1.125rem", letterSpacing: "-.02em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{v}</b>
            </div>
          ))}
        </div>
      </div>
      <span style={{ position: "absolute", right: "2rem", top: "1.25rem", background: "#FF7AB6", color: INK, border: `0.1875rem solid ${INK}`, borderRadius: "0.875rem", padding: "0.5rem 0.875rem", fontWeight: 700, fontSize: "1rem", boxShadow: `0.25rem 0.25rem 0 ${INK}`, transform: "rotate(4deg)" }}>
        {s.badge}
      </span>
    </div>
  );
}
