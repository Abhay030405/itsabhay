"use client";

import { useState, type CSSProperties, type MouseEvent } from "react";
import { heat, heatColors, type HeatCell } from "@/data/open-source";

const cellStyle = (c: HeatCell): CSSProperties => {
  if (c.kind === "hidden") return { visibility: "hidden" };
  if (c.kind === "future") return { background: "transparent", border: "1.5px dashed #CFC5A8" };
  if (c.mark) return { background: "#121212", border: "1.5px solid #121212", boxShadow: "inset 0 0 0 3px #FFD23F" };
  return { background: heatColors[c.level], border: `1.5px solid ${c.level ? "#121212" : "#CFC5A8"}` };
};

const legendSq = (bg: string, border: string, extra?: CSSProperties): CSSProperties => ({
  width: 16,
  height: 16,
  borderRadius: 4,
  background: bg,
  border: `1.5px solid ${border}`,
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
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, flexWrap: "wrap", marginBottom: 32 }}>
        <p style={{ margin: 0, fontSize: 26, fontWeight: 700, letterSpacing: "-.02em" }}>
          <span style={{ background: "#7CE0B3", border: "3px solid #121212", borderRadius: 10, padding: "0 10px", fontSize: 44, letterSpacing: "-.04em" }}>612</span> upstream
          contributions in 2026
        </p>
        <div
          aria-live="polite"
          className="mono os-heat-label"
          style={{
            fontSize: 14,
            fontWeight: 700,
            background: "#fff",
            border: "3px solid #121212",
            borderRadius: 12,
            boxShadow: "3px 3px 0 #121212",
            padding: "10px 16px",
            minWidth: 420,
            maxWidth: "100%",
            transform: "rotate(-1deg)",
          }}
        >
          {label}
        </div>
      </div>
      <p className="sr">Upstream contribution heatmap for 2026: 612 contributions, with eight PR merge days marked.</p>
      <div className="os-heat-scroll">
        <div aria-hidden="true" className="os-heat-grid" style={{ display: "grid", gridTemplateColumns: "40px 1fr", gap: 10 }}>
          <div />
          <div className="mono" style={{ display: "grid", gridTemplateColumns: "repeat(53,1fr)", gap: 4, fontSize: 12, fontWeight: 700 }}>
            {heat.months.map((m) => (
              <span key={m.t} style={{ gridColumn: `${m.col} / span 4` }}>
                {m.t}
              </span>
            ))}
          </div>
          <div className="mono" style={{ display: "grid", gridTemplateRows: "repeat(7,1fr)", gap: 4, fontSize: 11, alignItems: "center" }}>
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
            style={{ display: "grid", gridTemplateColumns: "repeat(53,1fr)", gridTemplateRows: "repeat(7,auto)", gridAutoFlow: "column", gap: 4 }}
          >
            {heat.cells.map((c, i) => (
              <span key={i} data-i={i} className="cell" style={cellStyle(c)} />
            ))}
          </div>
        </div>
      </div>
      <div className="mono" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14, marginTop: 26, fontSize: 13 }}>
        <span>reviews 46% · PRs 31% · issues 23% · busiest month: September</span>
        <span style={{ display: "flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
          <span style={legendSq("#121212", "#121212", { boxShadow: "inset 0 0 0 3px #FFD23F" })} /> PR landed <span style={{ marginLeft: 14 }}>Less</span>{" "}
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
