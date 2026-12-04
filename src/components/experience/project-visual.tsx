import type { CSSProperties } from "react";
import { spark, type ShippedProject } from "@/data/experience";

const nodeC = ["#FFD23F", "#FF7AB6", "#7CE0B3"];
const visBg = ["#FFFCF2", "#fff", "#FFFCF2"];
const cardRot = [-0.8, 0.7, -0.5];
const caption10: CSSProperties = { position: "absolute", left: "0.875rem", bottom: "0.4375rem", fontSize: "0.625rem", fontWeight: 700 };

/** One "projects shipped" card with its drawn visual (bars / nodes / diff / spark). */
export function ProjectCard({ p, i }: { p: ShippedProject; i: number }) {
  const visStyle: CSSProperties = {
    background: visBg[i],
    ...(p.kind === "spark"
      ? { backgroundImage: "linear-gradient(#EDE6D3 0.0938rem,transparent 0.0938rem)", backgroundSize: "100% 1.5625rem" }
      : null),
  };
  return (
    <div className="mcard lift" style={{ "--r": `${cardRot[i]}deg` } as CSSProperties}>
      <div className="vis" style={visStyle}>
        {p.kind === "bars" && (
          <>
            <div style={{ position: "absolute", inset: "0.875rem 0.875rem 1.875rem", display: "flex", alignItems: "flex-end", gap: "0.375rem" }}>
              {p.bars.map((h, j) => (
                <span
                  key={j}
                  style={{
                    flex: 1,
                    height: `${h}%`,
                    background: p.hi.includes(j) ? "#7CE0B3" : "#FF7AB6",
                    border: "0.125rem solid #121212",
                    borderRadius: "0.25rem 0.25rem 0.125rem 0.125rem",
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
          <div style={{ position: "absolute", inset: 0, padding: "0.875rem", display: "flex", flexDirection: "column", justifyContent: "center", gap: "0.875rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
              {p.nodes.map((t, j) => (
                <span key={j} style={{ display: "contents" }}>
                  <span className="node" style={j === 1 ? { background: "#2F47D9", color: "#fff" } : { background: nodeC[j] }}>
                    {t}
                  </span>
                  {j < p.nodes.length - 1 && (
                    <svg aria-hidden="true" width="0.875rem" height="0.875rem" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
                      <path d="M4 12h15M13 6l6 6-6 6" />
                    </svg>
                  )}
                </span>
              ))}
            </div>
            <span className="mono" style={{ alignSelf: "center", fontSize: "0.6563rem", fontWeight: 700, background: "#121212", color: "#FFFCF2", borderRadius: "0.375rem", padding: "0.1875rem 0.5625rem" }}>
              {p.caption}
            </span>
          </div>
        )}
        {p.kind === "diff" && (
          <div style={{ position: "absolute", inset: 0, paddingTop: "0.75rem", background: "#fff" }}>
            {p.lines.map(([s, t], j) => (
              <div
                key={j}
                className="dl"
                style={{
                  background: s === "+" ? "#7CE0B3" : s === "-" ? "#FF7AB6" : "transparent",
                  ...(s === "c" ? { color: "#4A4A4A" } : null),
                }}
              >
                <b style={{ width: "0.625rem", flex: "none" }}>{s === "c" ? " " : s}</b>
                <span style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{t}</span>
              </div>
            ))}
          </div>
        )}
        {p.kind === "spark" && <Spark p={p} />}
      </div>
      <div style={{ padding: "1.25rem 1.375rem 1.5rem", display: "flex", flexDirection: "column", gap: "0.625rem", flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", flexWrap: "wrap" }}>
          <b style={{ fontSize: "1.375rem", letterSpacing: "-.025em" }}>{p.name}</b>
          <span className="pill" style={{ marginLeft: "auto" }}>
            {p.year}
          </span>
        </div>
        <p style={{ margin: 0, fontSize: "0.9688rem", lineHeight: 1.5, flex: 1 }}>{p.desc}</p>
        <span className="mono" style={{ alignSelf: "flex-start", fontSize: "0.75rem", fontWeight: 700, background: "#FFD23F", border: "0.125rem solid #121212", borderRadius: "0.5rem", padding: "0.25rem 0.625rem" }}>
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
      <svg aria-hidden="true" viewBox="0 0 200 100" preserveAspectRatio="none" style={{ position: "absolute", left: "0.875rem", right: "0.875rem", top: "1rem", width: "calc(100% - 1.75rem)", height: "6rem" }}>
        <polygon points={area} fill={p.fill} stroke="none" />
        <polyline points={line} fill="none" stroke="#121212" strokeWidth="3" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      </svg>
      <span className="mono" style={{ position: "absolute", right: "0.75rem", top: "0.625rem", fontSize: "0.6875rem", fontWeight: 700, background: "#fff", border: "0.125rem solid #121212", borderRadius: "62.4375rem", padding: "0.125rem 0.5625rem" }}>
        {p.badge}
      </span>
      <span className="mono" style={caption10}>
        {p.caption}
      </span>
    </>
  );
}
