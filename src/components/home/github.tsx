"use client";

import { useState } from "react";
import { Win } from "@/components/win";
import { Reveal } from "@/components/reveal";
import { profile } from "@/data/profile";
import { HEAT_M_END, HEAT_M_START, heat, repos } from "@/data/home";
import { CodeIcon, SecHead, StarIcon, tilt } from "./ui";

const legend = ["#EDE6D3", "#7CE0B3", "#FFD23F", "#FF7AB6", "#2F47D9"];
const BookIcon = () => (
  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
      <section aria-labelledby="gh-h" className="sec hidden lg:block" style={{ paddingTop: 190 }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 32, flexWrap: "wrap", marginBottom: 72 }}>
            <div>
              <SecHead tag="// 04 — open source" id="gh-h">
                ~/github
              </SecHead>
            </div>
            <a
              className="btn"
              href={profile.links.github}
              style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 700, fontSize: 17, background: "#fff", border: "3px solid #121212", borderRadius: 14, padding: "12px 18px", boxShadow: "5px 5px 0 #121212" }}
            >
              <CodeIcon />
              github.com/Abhay030405
            </a>
          </div>
        </Reveal>
        <Win title="gh contributions Abhay030405 --year 2026" bar="#2F47D9" barText="#fff" dots={["#FF7AB6", "#FFD23F", "#7CE0B3"]} bodyStyle={{ padding: "40px 44px 36px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, flexWrap: "wrap", marginBottom: 28 }}>
            <p style={{ margin: 0, fontSize: 26, fontWeight: 700, letterSpacing: "-.02em" }}>
              <span style={{ background: "#FFD23F", border: "3px solid #121212", borderRadius: 10, padding: "0 10px", fontSize: 44, letterSpacing: "-.04em" }}>1,284</span> contributions in 2026
            </p>
            <div aria-live="polite" className="mono" style={{ fontSize: 14, fontWeight: 700, background: "#fff", border: "3px solid #121212", borderRadius: 12, boxShadow: "3px 3px 0 #121212", padding: "10px 16px", minWidth: 360, transform: "rotate(-1deg)" }}>
              {heatLabel}
            </div>
          </div>
          <p className="sr">Contribution heatmap for 2026: 1,284 contributions, busiest on weekdays.</p>
          <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "40px 1fr", gap: 10 }}>
            <div />
            <div className="mono" style={{ display: "grid", gridTemplateColumns: "repeat(53,1fr)", gap: 4, fontSize: 12, fontWeight: 700 }}>
              {heat.months.map((m) => (
                <span key={m.t} style={{ gridColumn: m.gridColumn }}>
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
            <div style={{ display: "grid", gridTemplateColumns: "repeat(53,1fr)", gridTemplateRows: "repeat(7,auto)", gridAutoFlow: "column", gap: 4 }}>
              {heat.days.map((c, i) => (
                <span key={i} className="cell" style={c.style} onMouseEnter={enter(i)} />
              ))}
            </div>
          </div>
          <div className="mono" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 14, marginTop: 22, fontSize: 13 }}>
            <span>longest streak 23 days · most active: Tuesdays</span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              Less{" "}
              {legend.map((c, i) => (
                <span key={c} style={{ width: 16, height: 16, borderRadius: 4, background: c, border: `1.5px solid ${i ? "#121212" : "#CFC5A8"}` }} />
              ))}{" "}
              More
            </span>
          </div>
        </Win>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(290px,100%),1fr))", gap: 44, marginTop: 56 }}>
          {repos.map((r) => (
            <a
              key={r.name}
              className="lift"
              href={r.href}
              style={tilt(r.t, { textDecoration: "none", color: "#121212", display: "flex", flexDirection: "column", background: r.bg, border: "3px solid #121212", borderRadius: 18, boxShadow: "6px 6px 0 #121212", padding: 24, minHeight: 210 })}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <BookIcon />
                <b className="mono" style={{ fontSize: 17 }}>
                  {r.name}
                </b>
                <span className="mono" style={{ marginLeft: "auto", fontSize: 11, fontWeight: 700, border: "2px solid #121212", borderRadius: 999, padding: "1px 8px" }}>
                  pinned
                </span>
              </div>
              <p style={{ margin: "16px 0 20px", fontSize: 17, lineHeight: 1.4, flex: 1 }}>{r.desc}</p>
              <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 14, fontWeight: 700 }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <span style={{ width: 14, height: 14, borderRadius: "50%", border: "2px solid #121212", display: "inline-block", background: r.lc }} />
                  {r.lang}
                </span>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
                  <StarIcon />
                  {r.stars}
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section aria-labelledby="m-gh-h" className="m mx-auto w-full max-w-[720px] lg:hidden" style={{ padding: "96px 16px 0" }}>
        <SecHead tag="// 04 — open source" id="m-gh-h">
          ~/github
        </SecHead>
        <Win title="gh contributions · 18 wks" bar="#2F47D9" barText="#fff" dots={["#FF7AB6", "#FFD23F", "#7CE0B3"]} bodyStyle={{ padding: "20px 16px 18px" }}>
          <p style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>
            <span style={{ background: "#FFD23F", border: "2.5px solid #121212", borderRadius: 8, padding: "0 7px", fontSize: 30, letterSpacing: "-.04em" }}>1,284</span> in 2026
          </p>
          <div aria-live="polite" className="mono" style={{ margin: "14px 0", fontSize: 11.5, fontWeight: 700, background: "#fff", border: "2.5px solid #121212", borderRadius: 10, boxShadow: "3px 3px 0 #121212", padding: "8px 10px" }}>
            {heatLabelM}
          </div>
          <p className="sr">Contribution heatmap for the last 18 weeks of 2026.</p>
          <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "repeat(18,1fr)", gridTemplateRows: "repeat(7,auto)", gridAutoFlow: "column", gap: 3 }}>
            {heat.days.slice(HEAT_M_START, HEAT_M_END).map((c, j) => (
              <span key={j} className="cell" style={c.style} onClick={enter(HEAT_M_START + j)} onMouseEnter={enter(HEAT_M_START + j)} />
            ))}
          </div>
          <div className="mono" style={{ display: "flex", justifyContent: "space-between", marginTop: 10, fontSize: 11, fontWeight: 700 }}>
            <span>Aug</span>
            <span>Sep</span>
            <span>Oct</span>
            <span>Nov</span>
            <span>Dec</span>
          </div>
        </Win>
        <div style={{ display: "grid", gap: 22, marginTop: 28 }}>
          {repos.map((r) => (
            <a
              key={r.name}
              href={r.href}
              style={{ textDecoration: "none", color: "#121212", display: "block", background: r.bg, border: "3px solid #121212", borderRadius: 16, boxShadow: "5px 5px 0 #121212", padding: "16px 18px", transform: `rotate(${r.mt}deg)` }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <b className="mono" style={{ fontSize: 15 }}>
                  {r.name}
                </b>
                <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 4, fontWeight: 700, fontSize: 14 }}>
                  <StarIcon size={15} />
                  {r.stars}
                </span>
              </div>
              <p style={{ margin: "8px 0 10px", fontSize: 15, lineHeight: 1.4 }}>{r.mDesc}</p>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700 }}>
                <span style={{ width: 12, height: 12, borderRadius: "50%", border: "2px solid #121212", display: "inline-block", background: r.lc }} />
                {r.lang}
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
