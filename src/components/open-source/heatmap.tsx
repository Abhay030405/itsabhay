"use client";

import { useState, type CSSProperties, type MouseEvent } from "react";
import { heat, heatColors, type HeatCell } from "@/data/open-source";

const cellStyle = (c: HeatCell): CSSProperties => {
  if (c.kind === "hidden") return { visibility: "hidden" };
  if (c.kind === "future") return { background: "transparent", border: "0.0938rem dashed #CFC5A8" };
  if (c.mark) return { background: "#121212", border: "0.0938rem solid #121212", boxShadow: "inset 0 0 0 0.1875rem #FFD23F" };
  return { background: heatColors[c.level], border: `0.0938rem solid ${c.level ? "#121212" : "#CFC5A8"}` };
};

const legendSq = (bg: string, border: string, extra?: CSSProperties): CSSProperties => ({
  width: "1rem",
  height: "1rem",
  borderRadius: "0.25rem",
  background: bg,
  border: `0.0938rem solid ${border}`,
  ...extra,
});

/** Deterministic upstream contribution heatmap with a hover readout. */
export function Heatmap() {
  const [hover, setHover] = useState(-1);
  const hv = hover >= 0 ? heat.cells[hover] : null;
  const label = hv && hv.label ? "› " + hv.label : "› hover a square — ink ones are merge days";

  const onOver = (e: MouseEvent<HTMLDivElement>) => {
    const i = (e.target as HTMLElement).dataset.i;
    if (i !== undefined && +i !== hover) setHover(+i);
  };

  return (
    <div className="os-heat-body">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1.5rem", flexWrap: "wrap", marginBottom: "2rem" }}>
        <p style={{ margin: 0, fontSize: "1.625rem", fontWeight: 700, letterSpacing: "-.02em" }}>
          <span style={{ background: "#7CE0B3", border: "0.1875rem solid #121212", borderRadius: "0.625rem", padding: "0 0.625rem", fontSize: "2.75rem", letterSpacing: "-.04em" }}>612</span> upstream
          contributions in 2026
        </p>
        <div
          aria-live="polite"
          className="mono os-heat-label"
          style={{
            fontSize: "0.875rem",
            fontWeight: 700,
            background: "#fff",
            border: "0.1875rem solid #121212",
            borderRadius: "0.75rem",
            boxShadow: "0.1875rem 0.1875rem 0 #121212",
            padding: "0.625rem 1rem",
            minWidth: "26.25rem",
            maxWidth: "100%",
            transform: "rotate(-1deg)",
          }}
        >
          {label}
        </div>
      </div>
      <p className="sr">Upstream contribution heatmap for 2026: 612 contributions, with eight PR merge days marked.</p>
      <div className="os-heat-scroll">
        <div aria-hidden="true" className="os-heat-grid" style={{ display: "grid", gridTemplateColumns: "2.5rem 1fr", gap: "0.625rem" }}>
          <div />
          <div className="mono" style={{ display: "grid", gridTemplateColumns: "repeat(53,1fr)", gap: "0.25rem", fontSize: "0.75rem", fontWeight: 700 }}>
            {heat.months.map((m) => (
              <span key={m.t} style={{ gridColumn: `${m.col} / span 4` }}>
                {m.t}
              </span>
            ))}
          </div>
          <div className="mono" style={{ display: "grid", gridTemplateRows: "repeat(7,1fr)", gap: "0.25rem", fontSize: "0.6875rem", alignItems: "center" }}>
            <span />
            <span>Mon</span>
            <span />
            <span>Wed</span>
            <span />
            <span>Fri</span>
            <span />
          </div>
          <div
            onMouseOver={onOver}
            style={{ display: "grid", gridTemplateColumns: "repeat(53,1fr)", gridTemplateRows: "repeat(7,auto)", gridAutoFlow: "column", gap: "0.25rem" }}
          >
            {heat.cells.map((c, i) => (
              <span key={i} data-i={i} className="cell" style={cellStyle(c)} />
            ))}
          </div>
        </div>
      </div>
      <div className="mono" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.875rem", marginTop: "1.625rem", fontSize: "0.8125rem" }}>
        <span>reviews 46% · PRs 31% · issues 23% · busiest month: September</span>
        <span style={{ display: "flex", alignItems: "center", gap: "0.375rem", flexWrap: "wrap" }}>
          <span style={legendSq("#121212", "#121212", { boxShadow: "inset 0 0 0 0.1875rem #FFD23F" })} /> PR landed <span style={{ marginLeft: "0.875rem" }}>Less</span>{" "}
          <span style={legendSq("#EDE6D3", "#CFC5A8")} />
          <span style={legendSq("#7CE0B3", "#121212")} />
          <span style={legendSq("#FFD23F", "#121212")} />
          <span style={legendSq("#FF7AB6", "#121212")} />
          <span style={legendSq("#2F47D9", "#121212")} /> More
        </span>
      </div>
    </div>
  );
}
