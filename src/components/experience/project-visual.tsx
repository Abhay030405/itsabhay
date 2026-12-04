import type { CSSProperties } from "react";
import { spark, type ShippedProject } from "@/data/experience";

const nodeC = ["#FFD23F", "#FF7AB6", "#7CE0B3"];
const visBg = ["#FFFCF2", "#fff", "#FFFCF2"];
const cardRot = [-0.8, 0.7, -0.5];
const caption10: CSSProperties = { position: "absolute", left: 14, bottom: 7, fontSize: 10, fontWeight: 700 };

/** One "projects shipped" card with its drawn visual (bars / nodes / diff / spark). */
export function ProjectCard({ p, i }: { p: ShippedProject; i: number }) {
  const visStyle: CSSProperties = {
    background: visBg[i],
    ...(p.kind === "spark"
      ? { backgroundImage: "linear-gradient(#EDE6D3 1.5px,transparent 1.5px)", backgroundSize: "100% 25px" }
      : null),
  };
  return (
    <div className="mcard lift" style={{ "--r": `${cardRot[i]}deg` } as CSSProperties}>
      <div className="vis" style={visStyle}>
        {p.kind === "bars" && (
          <>
            <div style={{ position: "absolute", inset: "14px 14px 30px", display: "flex", alignItems: "flex-end", gap: 6 }}>
              {p.bars.map((h, j) => (
                <span
                  key={j}
                  style={{
                    flex: 1,
                    height: `${h}%`,
                    background: p.hi.includes(j) ? "#7CE0B3" : "#FF7AB6",
                    border: "2px solid #121212",
                    borderRadius: "4px 4px 2px 2px",
                  }}
                />
              ))}
            </div>
            <span className="mono" style={caption10}>
              {p.caption}
            </span>
          </>
        )}
        {p.kind === "nodes" && (
          <div style={{ position: "absolute", inset: 0, padding: 14, display: "flex", flexDirection: "column", justifyContent: "center", gap: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
              {p.nodes.map((t, j) => (
                <span key={j} style={{ display: "contents" }}>
                  <span className="node" style={j === 1 ? { background: "#2F47D9", color: "#fff" } : { background: nodeC[j] }}>
                    {t}
                  </span>
                  {j < p.nodes.length - 1 && (
                    <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
                      <path d="M4 12h15M13 6l6 6-6 6" />
                    </svg>
                  )}
                </span>
              ))}
            </div>
            <span className="mono" style={{ alignSelf: "center", fontSize: 10.5, fontWeight: 700, background: "#121212", color: "#FFFCF2", borderRadius: 6, padding: "3px 9px" }}>
              {p.caption}
            </span>
          </div>
        )}
        {p.kind === "diff" && (
          <div style={{ position: "absolute", inset: 0, paddingTop: 12, background: "#fff" }}>
            {p.lines.map(([s, t], j) => (
              <div
                key={j}
                className="dl"
                style={{
                  background: s === "+" ? "#7CE0B3" : s === "-" ? "#FF7AB6" : "transparent",
                  ...(s === "c" ? { color: "#4A4A4A" } : null),
                }}
              >
                <b style={{ width: 10, flex: "none" }}>{s === "c" ? " " : s}</b>
                <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{t}</span>
              </div>
            ))}
          </div>
        )}
        {p.kind === "spark" && <Spark p={p} />}
      </div>
      <div style={{ padding: "20px 22px 24px", display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          <b style={{ fontSize: 22, letterSpacing: "-.025em" }}>{p.name}</b>
          <span className="pill" style={{ marginLeft: "auto" }}>
            {p.year}
          </span>
        </div>
        <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.5, flex: 1 }}>{p.desc}</p>
        <span className="mono" style={{ alignSelf: "flex-start", fontSize: 12, fontWeight: 700, background: "#FFD23F", border: "2px solid #121212", borderRadius: 8, padding: "4px 10px" }}>
          &gt; {p.result}
        </span>
      </div>
    </div>
  );
}

function Spark({ p }: { p: Extract<ShippedProject, { kind: "spark" }> }) {
  const { line, area } = spark(p.pts);
  return (
    <>
      <svg aria-hidden="true" viewBox="0 0 200 100" preserveAspectRatio="none" style={{ position: "absolute", left: 14, right: 14, top: 16, width: "calc(100% - 28px)", height: 96 }}>
        <polygon points={area} fill={p.fill} stroke="none" />
        <polyline points={line} fill="none" stroke="#121212" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="mono" style={{ position: "absolute", right: 12, top: 10, fontSize: 11, fontWeight: 700, background: "#fff", border: "2px solid #121212", borderRadius: 999, padding: "2px 9px" }}>
        {p.badge}
      </span>
      <span className="mono" style={caption10}>
        {p.caption}
      </span>
    </>
  );
}
