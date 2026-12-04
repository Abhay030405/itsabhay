"use client";

import { useState } from "react";
import { Win } from "@/components/win";
import { Reveal } from "@/components/reveal";
import { profile } from "@/data/profile";
import { HEAT_M_END, HEAT_M_START, heat, repos } from "@/data/home";
import { CodeIcon, SecHead, StarIcon, tilt } from "./ui";

const legend = ["#EDE6D3", "#7CE0B3", "#FFD23F", "#FF7AB6", "#2F47D9"];
const BookIcon = () => (
  <svg aria-hidden="true" width="1.25rem" height="1.25rem" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" />
    <path d="M5 17a3 3 0 0 1 3-3h11" />
  </svg>
);

export function GitHub() {
  const [hover, setHover] = useState(-1);
  const hv = hover >= 0 ? heat.days[hover] : null;
  const heatLabel = hv && hv.label ? "› " + hv.label : "› hover a cell to inspect a day";
  const heatLabelM = hv && hv.mLabel ? "› " + hv.mLabel : "› tap a cell to inspect a day";
  const enter = (i: number) => () => {
    if (hover !== i) setHover(i);
  };

  return (
    <div id="github">
      <section aria-labelledby="gh-h" className="sec hidden lg:block" style={{ paddingTop: "11.875rem" }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "2rem", flexWrap: "wrap", marginBottom: "4.5rem" }}>
            <div>
              <SecHead tag="// 04 — open source" id="gh-h">
                ~/github
              </SecHead>
            </div>
            <a
              className="btn"
              href={profile.links.github}
              style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.625rem", fontWeight: 700, fontSize: "1.0625rem", background: "#fff", border: "0.1875rem solid #121212", borderRadius: "0.875rem", padding: "0.75rem 1.125rem", boxShadow: "0.3125rem 0.3125rem 0 #121212" }}
            >
              <CodeIcon />
              github.com/Abhay030405
            </a>
          </div>
        </Reveal>
        <Win title="gh contributions Abhay030405 --year 2026" bar="#2F47D9" barText="#fff" dots={["#FF7AB6", "#FFD23F", "#7CE0B3"]} bodyStyle={{ padding: "2.5rem 2.75rem 2.25rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1.5rem", flexWrap: "wrap", marginBottom: "1.75rem" }}>
            <p style={{ margin: 0, fontSize: "1.625rem", fontWeight: 700, letterSpacing: "-.02em" }}>
              <span style={{ background: "#FFD23F", border: "0.1875rem solid #121212", borderRadius: "0.625rem", padding: "0 0.625rem", fontSize: "2.75rem", letterSpacing: "-.04em" }}>1,284</span> contributions in 2026
            </p>
            <div aria-live="polite" className="mono" style={{ fontSize: "0.875rem", fontWeight: 700, background: "#fff", border: "0.1875rem solid #121212", borderRadius: "0.75rem", boxShadow: "0.1875rem 0.1875rem 0 #121212", padding: "0.625rem 1rem", minWidth: "22.5rem", transform: "rotate(-1deg)" }}>
              {heatLabel}
            </div>
          </div>
          <p className="sr">Contribution heatmap for 2026: 1,284 contributions, busiest on weekdays.</p>
          <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "2.5rem 1fr", gap: "0.625rem" }}>
            <div />
            <div className="mono" style={{ display: "grid", gridTemplateColumns: "repeat(53,1fr)", gap: "0.25rem", fontSize: "0.75rem", fontWeight: 700 }}>
              {heat.months.map((m) => (
                <span key={m.t} style={{ gridColumn: m.gridColumn }}>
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
            <div style={{ display: "grid", gridTemplateColumns: "repeat(53,1fr)", gridTemplateRows: "repeat(7,auto)", gridAutoFlow: "column", gap: "0.25rem" }}>
              {heat.days.map((c, i) => (
                <span key={i} className="cell" style={c.style} onMouseEnter={enter(i)} />
              ))}
            </div>
          </div>
          <div className="mono" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.875rem", marginTop: "1.375rem", fontSize: "0.8125rem" }}>
            <span>longest streak 23 days · most active: Tuesdays</span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.375rem" }}>
              Less{" "}
              {legend.map((c, i) => (
                <span key={c} style={{ width: "1rem", height: "1rem", borderRadius: "0.25rem", background: c, border: `0.0938rem solid ${i ? "#121212" : "#CFC5A8"}` }} />
              ))}{" "}
              More
            </span>
          </div>
        </Win>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(18.125rem,100%),1fr))", gap: "2.75rem", marginTop: "3.5rem" }}>
          {repos.map((r) => (
            <a
              key={r.name}
              className="lift"
              href={r.href}
              style={tilt(r.t, { textDecoration: "none", color: "#121212", display: "flex", flexDirection: "column", background: r.bg, border: "0.1875rem solid #121212", borderRadius: "1.125rem", boxShadow: "0.375rem 0.375rem 0 #121212", padding: "1.5rem", minHeight: "13.125rem" })}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <BookIcon />
                <b className="mono" style={{ fontSize: "1.0625rem" }}>
                  {r.name}
                </b>
                <span className="mono" style={{ marginLeft: "auto", fontSize: "0.6875rem", fontWeight: 700, border: "0.125rem solid #121212", borderRadius: "62.4375rem", padding: "0.0625rem 0.5rem" }}>
                  pinned
                </span>
              </div>
              <p style={{ margin: "1rem 0 1.25rem", fontSize: "1.0625rem", lineHeight: 1.4, flex: 1 }}>{r.desc}</p>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", fontSize: "0.875rem", fontWeight: 700 }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem" }}>
                  <span style={{ width: "0.875rem", height: "0.875rem", borderRadius: "50%", border: "0.125rem solid #121212", display: "inline-block", background: r.lc }} />
                  {r.lang}
                </span>
                {r.stars !== "0" && (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3125rem" }}>
                    <StarIcon />
                    {r.stars}
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>
      </section>

      <section aria-labelledby="m-gh-h" className="m mx-auto w-full max-w-[45rem] lg:hidden" style={{ padding: "6rem 1rem 0" }}>
        <SecHead tag="// 04 — open source" id="m-gh-h">
          ~/github
        </SecHead>
        <Win title="gh contributions · 18 wks" bar="#2F47D9" barText="#fff" dots={["#FF7AB6", "#FFD23F", "#7CE0B3"]} bodyStyle={{ padding: "1.25rem 1rem 1.125rem" }}>
          <p style={{ margin: 0, fontSize: "1.0625rem", fontWeight: 700 }}>
            <span style={{ background: "#FFD23F", border: "0.1563rem solid #121212", borderRadius: "0.5rem", padding: "0 0.4375rem", fontSize: "1.875rem", letterSpacing: "-.04em" }}>1,284</span> in 2026
          </p>
          <div aria-live="polite" className="mono" style={{ margin: "0.875rem 0", fontSize: "0.7188rem", fontWeight: 700, background: "#fff", border: "0.1563rem solid #121212", borderRadius: "0.625rem", boxShadow: "0.1875rem 0.1875rem 0 #121212", padding: "0.5rem 0.625rem" }}>
            {heatLabelM}
          </div>
          <p className="sr">Contribution heatmap for the last 18 weeks of 2026.</p>
          <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(18,1fr)", gridTemplateRows: "repeat(7,auto)", gridAutoFlow: "column", gap: "0.1875rem" }}>
            {heat.days.slice(HEAT_M_START, HEAT_M_END).map((c, j) => (
              <span key={j} className="cell" style={c.style} onClick={enter(HEAT_M_START + j)} onMouseEnter={enter(HEAT_M_START + j)} />
            ))}
          </div>
          <div className="mono" style={{ display: "flex", justifyContent: "space-between", marginTop: "0.625rem", fontSize: "0.6875rem", fontWeight: 700 }}>
            <span>Aug</span>
            <span>Sep</span>
            <span>Oct</span>
            <span>Nov</span>
            <span>Dec</span>
          </div>
        </Win>
        <div style={{ display: "grid", gap: "1.375rem", marginTop: "1.75rem" }}>
          {repos.map((r) => (
            <a
              key={r.name}
              href={r.href}
              style={{ textDecoration: "none", color: "#121212", display: "block", background: r.bg, border: "0.1875rem solid #121212", borderRadius: "1rem", boxShadow: "0.3125rem 0.3125rem 0 #121212", padding: "1rem 1.125rem", transform: `rotate(${r.mt}deg)` }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <b className="mono" style={{ fontSize: "0.9375rem" }}>
                  {r.name}
                </b>
                {r.stars !== "0" && (
                  <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: "0.25rem", fontWeight: 700, fontSize: "0.875rem" }}>
                    <StarIcon size={15} />
                    {r.stars}
                  </span>
                )}
              </div>
              <p style={{ margin: "0.5rem 0 0.625rem", fontSize: "0.9375rem", lineHeight: 1.4 }}>{r.mDesc}</p>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem", fontSize: "0.8125rem", fontWeight: 700 }}>
                <span style={{ width: "0.75rem", height: "0.75rem", borderRadius: "50%", border: "0.125rem solid #121212", display: "inline-block", background: r.lc }} />
                {r.lang}
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
