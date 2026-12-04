"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { Win } from "@/components/win";
import { Reveal } from "@/components/reveal";
import { featured, flags, projects, type Filter, type HomeProject } from "@/data/home";
import { LedgerlyCard, PatchworkCard, ReadmePreview, ReadmePreviewM } from "./previews";
import { FileIcon, SecHead, tilt } from "./ui";

const flagStyle = (on: boolean, bg: string, fg: string, rot: number): CSSProperties =>
  on
    ? { background: "#121212", color: "#FFD23F", boxShadow: "1px 1px 0 #121212", transform: "rotate(-2deg)" }
    : { background: bg, color: fg, boxShadow: "3px 3px 0 #121212", transform: `rotate(${rot}deg)` };
const fileStyle = (on: boolean): CSSProperties | undefined => (on ? { background: "#FFD23F", borderColor: "#121212", boxShadow: "3px 3px 0 #121212" } : undefined);
const label: CSSProperties = { fontSize: 13, fontWeight: 700 };

function FeaturedCard({ f }: { f: HomeProject }) {
  return (
    <Win
      as="article"
      className="lift"
      title={f.url}
      bar={f.bar}
      dots={["#FF7AB6", "#fff", "#7CE0B3"]}
      barRight={<span style={{ background: "#121212", color: "#FFD23F", borderRadius: 999, padding: "3px 10px", fontSize: 11 }}>pinned</span>}
      style={tilt(f.tilt, { display: "flex", flexDirection: "column", minWidth: 0, position: "relative", cursor: "pointer" })}
    >
      <div style={{ height: 380, position: "relative", overflow: "hidden", borderBottom: "3px solid #121212" }}>{f.id === "ledgerly" ? <LedgerlyCard /> : <PatchworkCard />}</div>
      <div style={{ padding: "34px 38px 40px", display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <span className="mono" style={{ fontSize: 14, fontWeight: 700 }}>
            {f.num}
          </span>
          <h3 style={{ margin: 0, fontSize: "clamp(36px,3vw,48px)", letterSpacing: "-.035em", lineHeight: 1 }}>{f.name}</h3>
          <span className="pill" style={{ marginLeft: "auto" }}>
            {f.typeLabel}
          </span>
          <span className="pill">{f.year}</span>
        </div>
        <p style={{ margin: 0, fontSize: 19, lineHeight: 1.45 }}>{f.desc}</p>
        <p style={{ margin: "2px 0 0", alignSelf: "flex-start", background: "#FFD23F", border: "3px solid #121212", borderRadius: 12, padding: "10px 14px", fontWeight: 700, fontSize: 16, lineHeight: 1.3, boxShadow: "3px 3px 0 #121212", transform: "rotate(-.8deg)" }}>
          &gt; {f.result}
        </p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
          {f.stack.map((s) => (
            <span key={s} className="pill">
              {s}
            </span>
          ))}
        </div>
        <span aria-hidden="true" style={{ marginTop: 14, alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 700, fontSize: 17, background: "#2F47D9", color: "#fff", border: "3px solid #121212", borderRadius: 14, padding: "12px 20px", boxShadow: "4px 4px 0 #121212", transform: "rotate(1deg)" }}>
          Open case study →
        </span>
      </div>
      <Link href={`/work/${f.id}`} aria-label={`Open case study: ${f.name}`} style={{ position: "absolute", inset: 0, zIndex: 6, borderRadius: 17 }} />
    </Win>
  );
}

export function Work() {
  const [filter, setFilter] = useState<Filter>("all");
  const [sel, setSel] = useState<HomeProject["id"]>("ledgerly");

  const vis = projects.filter((p) => filter === "all" || p.type === filter);
  const cur = vis.find((p) => p.id === sel) ?? vis[0];
  const count = (id: Filter) => (id === "all" ? projects.length : projects.filter((p) => p.type === id).length);

  return (
    <div id="work">
      {/* ───────── desktop ───────── */}
      <section aria-labelledby="work-h" className="sec hidden lg:block" style={{ paddingTop: 190 }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 32, flexWrap: "wrap", marginBottom: 72 }}>
            <div>
              <SecHead tag="// 01 — selected work" id="work-h">
                ~/work
              </SecHead>
            </div>
            <p style={{ margin: 0, maxWidth: 440, fontSize: 19, lineHeight: 1.5 }}>
              Six projects, from a CLI that greps 10 GB in two seconds to a whiteboard 200 people can edit at once. Two pinned. The rest live in the file explorer.
            </p>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(560px,100%),1fr))", gap: 56 }}>
          {featured.map((f) => (
            <FeaturedCard key={f.id} f={f} />
          ))}
        </div>

        <Win
          title="finder — ~/abhay/projects"
          bar="#7CE0B3"
          dots={["#FF7AB6", "#FFD23F", "#fff"]}
          barRight={<span>{vis.length + " item" + (vis.length === 1 ? "" : "s")}</span>}
          style={{ marginTop: 80 }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap", padding: "24px 28px", borderBottom: "3px solid #121212", background: "#FFFCF2" }}>
            <span className="mono" style={{ fontSize: 14, fontWeight: 700, marginRight: 6 }}>
              <span style={{ color: "#2F47D9" }}>$</span> ls projects/
            </span>
            {flags.map((g) => (
              <button key={g.id} className="flag" type="button" aria-pressed={filter === g.id} style={flagStyle(filter === g.id, g.bg, g.fg, g.rot)} onClick={() => setFilter(g.id)}>
                {g.label} <span style={{ fontSize: 11, border: "2px solid currentColor", borderRadius: 999, padding: "0 7px" }}>{count(g.id)}</span>
              </button>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 300px", maxWidth: "100%", borderRight: "3px solid #121212", padding: "22px 18px", display: "flex", flexDirection: "column", gap: 6 }}>
              <div className="mono" style={{ fontSize: 12, fontWeight: 700, padding: "0 16px 10px" }}>
                NAME · YEAR
              </div>
              {vis.map((p) => (
                <button key={p.id} className="file" type="button" aria-pressed={p.id === cur.id} style={fileStyle(p.id === cur.id)} onClick={() => setSel(p.id)}>
                  <FileIcon />
                  <span style={{ flex: 1, fontWeight: 700 }}>{p.file}</span>
                  <span style={{ fontSize: 12 }}>{p.year}</span>
                </button>
              ))}
              <div className="mono" style={{ marginTop: "auto", padding: "18px 16px 4px", fontSize: 12, lineHeight: 1.6, borderTop: "3px dashed #121212" }}>
                tip: flags filter the list · click a file to open its README
              </div>
            </div>
            <div style={{ flex: "3 1 640px", minWidth: 0, padding: "34px 40px 40px" }}>
              <div className="mono" style={{ display: "flex", justifyContent: "space-between", gap: 16, fontSize: 12, fontWeight: 700, marginBottom: 16 }}>
                <span>README.md — {cur.id}</span>
                <span>{cur.size} · utf-8 · markdown</span>
              </div>
              <h3 style={{ margin: 0, fontSize: "clamp(44px,4vw,64px)", letterSpacing: "-.045em", lineHeight: 1 }}>
                <span className="mono" style={{ color: "#2F47D9" }}>
                  #{" "}
                </span>
                {cur.name}
              </h3>
              <p style={{ margin: "14px 0 26px", fontSize: 19 }}>{cur.desc}</p>
              <div style={{ height: 340, border: "3px solid #121212", borderRadius: 16, boxShadow: "5px 5px 0 #121212", background: "#fff", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ height: 38, flex: "none", display: "flex", alignItems: "center", gap: 7, padding: "0 14px", borderBottom: "3px solid #121212", background: "#fff" }}>
                  {["#FF7AB6", "#FFD23F", "#7CE0B3"].map((c) => (
                    <span key={c} className="dot" style={{ width: 12, height: 12, borderWidth: 2, background: c }} />
                  ))}
                  <span className="mono" style={{ marginLeft: 10, fontSize: 11, fontWeight: 700, background: "#FFFCF2", border: "2px solid #121212", borderRadius: 999, padding: "1px 10px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 }}>
                    {cur.url}
                  </span>
                </div>
                <div style={{ flex: 1, minHeight: 0, position: "relative", overflow: "hidden" }}>
                  <ReadmePreview id={cur.id} />
                </div>
              </div>
              <div style={{ marginTop: 28, display: "grid", gridTemplateColumns: "110px 1fr", gap: "14px 18px", fontSize: 16, alignItems: "center" }}>
                <span className="mono" style={label}>
                  stack
                </span>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {cur.stack.map((s) => (
                    <span key={s} className="pill">
                      {s}
                    </span>
                  ))}
                </div>
                <span className="mono" style={label}>
                  year
                </span>
                <span>
                  {cur.year} · {cur.typeLabel}
                </span>
                <span className="mono" style={label}>
                  result
                </span>
                <span>
                  <b style={{ background: "#FFD23F", padding: "2px 8px", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}>{cur.result}</b>
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "16px 20px", flexWrap: "wrap", marginTop: 36, paddingTop: 28, borderTop: "3px dashed #121212" }}>
                <Link
                  className="btn"
                  href={`/work/${cur.id}`}
                  style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 10, fontWeight: 700, fontSize: 18, background: "#FF7AB6", color: "#121212", border: "3px solid #121212", borderRadius: 14, padding: "14px 22px", boxShadow: "5px 5px 0 #121212", transform: "rotate(-1.5deg)" }}
                >
                  Open case study →
                </Link>
                <span className="mono" style={{ fontSize: 13 }}>
                  problem · architecture · results — the long read on {cur.name}
                </span>
              </div>
            </div>
          </div>
        </Win>
      </section>

      {/* ───────── mobile ───────── */}
      <section aria-labelledby="m-work-h" className="m mx-auto w-full max-w-[720px] lg:hidden" style={{ padding: "96px 16px 0" }}>
        <SecHead tag="// 01 — selected work" id="m-work-h">
          ~/work
        </SecHead>
        <Win title="finder — projects/" bar="#7CE0B3" dots={["#FF7AB6", "#FFD23F", "#fff"]} barRight={<span>{vis.length} items</span>}>
          <div style={{ padding: "16px 14px", display: "flex", flexWrap: "wrap", gap: 10, borderBottom: "3px solid #121212", background: "#FFFCF2" }}>
            {flags.map((g) => (
              <button key={g.id} className="flag" type="button" aria-pressed={filter === g.id} style={flagStyle(filter === g.id, g.bg, g.fg, g.rot)} onClick={() => setFilter(g.id)}>
                {g.mLabel}
              </button>
            ))}
          </div>
          <div style={{ padding: "10px 8px", display: "flex", flexDirection: "column", gap: 4, borderBottom: "3px solid #121212" }}>
            {vis.map((p) => (
              <button key={p.id} className="file" type="button" aria-pressed={p.id === cur.id} style={fileStyle(p.id === cur.id)} onClick={() => setSel(p.id)}>
                <FileIcon size={16} />
                <span style={{ flex: 1, fontWeight: 700 }}>{p.file}</span>
                <span style={{ fontSize: 11 }}>{p.year}</span>
              </button>
            ))}
          </div>
          <div style={{ padding: "22px 16px 24px" }}>
            <div className="mono" style={{ fontSize: 11, fontWeight: 700 }}>
              README.md — {cur.id}
            </div>
            <h3 style={{ margin: "8px 0 6px", fontSize: 38, letterSpacing: "-.045em", lineHeight: 1.05 }}>
              <span className="mono" style={{ color: "#2F47D9" }}>
                #{" "}
              </span>
              {cur.name}
            </h3>
            <p style={{ margin: "0 0 18px", fontSize: 16, lineHeight: 1.4 }}>{cur.desc}</p>
            <div style={{ height: 226, border: "3px solid #121212", borderRadius: 14, boxShadow: "4px 4px 0 #121212", background: "#fff", overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <div style={{ height: 30, flex: "none", display: "flex", alignItems: "center", gap: 5, padding: "0 10px", borderBottom: "3px solid #121212" }}>
                {["#FF7AB6", "#FFD23F", "#7CE0B3"].map((c) => (
                  <span key={c} className="dot" style={{ width: 10, height: 10, background: c }} />
                ))}
                <span className="mono" style={{ marginLeft: 8, fontSize: 9.5, fontWeight: 700, background: "#FFFCF2", border: "2px solid #121212", borderRadius: 999, padding: "0 8px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 }}>
                  {cur.urlMobile}
                </span>
              </div>
              <div style={{ flex: 1, minHeight: 0, position: "relative", overflow: "hidden" }}>
                <ReadmePreviewM id={cur.id} />
              </div>
            </div>
            <div style={{ marginTop: 20, display: "grid", gridTemplateColumns: "62px 1fr", gap: "10px 12px", fontSize: 14, alignItems: "start" }}>
              <span className="mono" style={{ fontSize: 12, fontWeight: 700 }}>
                stack
              </span>
              <span>{cur.stack.join(" · ")}</span>
              <span className="mono" style={{ fontSize: 12, fontWeight: 700 }}>
                year
              </span>
              <span>
                {cur.year} · {cur.typeLabel}
              </span>
              <span className="mono" style={{ fontSize: 12, fontWeight: 700 }}>
                result
              </span>
              <span>
                <b style={{ background: "#FFD23F", padding: "1px 5px", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}>{cur.result}</b>
              </span>
            </div>
            <Link
              className="btn"
              href={`/work/${cur.id}`}
              style={{ marginTop: 24, textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, minHeight: 52, fontWeight: 700, fontSize: 17, background: "#FF7AB6", color: "#121212", border: "3px solid #121212", borderRadius: 14, padding: "12px 16px", boxShadow: "4px 4px 0 #121212", transform: "rotate(-1deg)" }}
            >
              Open case study →
            </Link>
          </div>
        </Win>
      </section>
    </div>
  );
}
