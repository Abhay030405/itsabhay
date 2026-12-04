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
    ? { background: "#121212", color: "#FFD23F", boxShadow: "0.0625rem 0.0625rem 0 #121212", transform: "rotate(-2deg)" }
    : { background: bg, color: fg, boxShadow: "0.1875rem 0.1875rem 0 #121212", transform: `rotate(${rot}deg)` };
const fileStyle = (on: boolean): CSSProperties | undefined => (on ? { background: "#FFD23F", borderColor: "#121212", boxShadow: "0.1875rem 0.1875rem 0 #121212" } : undefined);
const label: CSSProperties = { fontSize: "0.8125rem", fontWeight: 700 };

function FeaturedCard({ f }: { f: HomeProject }) {
  return (
    <Win
      as="article"
      className="lift"
      title={f.url}
      bar={f.bar}
      dots={["#FF7AB6", "#fff", "#7CE0B3"]}
      barRight={<span style={{ background: "#121212", color: "#FFD23F", borderRadius: "62.4375rem", padding: "0.1875rem 0.625rem", fontSize: "0.6875rem" }}>pinned</span>}
      style={tilt(f.tilt, { display: "flex", flexDirection: "column", minWidth: 0, position: "relative", cursor: "pointer" })}
    >
      <div style={{ height: "23.75rem", position: "relative", overflow: "hidden", borderBottom: "0.1875rem solid #121212" }}>{f.id === "ledgerly" ? <LedgerlyCard /> : <PatchworkCard />}</div>
      <div style={{ padding: "2.125rem 2.375rem 2.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <span className="mono" style={{ fontSize: "0.875rem", fontWeight: 700 }}>
            {f.num}
          </span>
          <h3 style={{ margin: 0, fontSize: "clamp(2.25rem,3vw,3rem)", letterSpacing: "-.035em", lineHeight: 1 }}>{f.name}</h3>
          <span className="pill" style={{ marginLeft: "auto" }}>
            {f.typeLabel}
          </span>
          <span className="pill">{f.year}</span>
        </div>
        <p style={{ margin: 0, fontSize: "1.1875rem", lineHeight: 1.45 }}>{f.desc}</p>
        <p style={{ margin: "0.125rem 0 0", alignSelf: "flex-start", background: "#FFD23F", border: "0.1875rem solid #121212", borderRadius: "0.75rem", padding: "0.625rem 0.875rem", fontWeight: 700, fontSize: "1rem", lineHeight: 1.3, boxShadow: "0.1875rem 0.1875rem 0 #121212", transform: "rotate(-.8deg)" }}>
          &gt; {f.result}
        </p>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "0.375rem" }}>
          {f.stack.map((s) => (
            <span key={s} className="pill">
              {s}
            </span>
          ))}
        </div>
        <span aria-hidden="true" style={{ marginTop: "0.875rem", alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "0.625rem", fontWeight: 700, fontSize: "1.0625rem", background: "#2F47D9", color: "#fff", border: "0.1875rem solid #121212", borderRadius: "0.875rem", padding: "0.75rem 1.25rem", boxShadow: "0.25rem 0.25rem 0 #121212", transform: "rotate(1deg)" }}>
          Open case study →
        </span>
      </div>
      <Link href={`/work/${f.id}`} aria-label={`Open case study: ${f.name}`} style={{ position: "absolute", inset: 0, zIndex: 6, borderRadius: "1.0625rem" }} />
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
      <section aria-labelledby="work-h" className="sec hidden lg:block" style={{ paddingTop: "11.875rem" }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "2rem", flexWrap: "wrap", marginBottom: "4.5rem" }}>
            <div>
              <SecHead tag="// 01 — selected work" id="work-h">
                ~/work
              </SecHead>
            </div>
            <p style={{ margin: 0, maxWidth: "27.5rem", fontSize: "1.1875rem", lineHeight: 1.5 }}>
              Six projects, from a CLI that greps 10 GB in two seconds to a whiteboard 200 people can edit at once. Two pinned. The rest live in the file explorer.
            </p>
          </div>
        </Reveal>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(35rem,100%),1fr))", gap: "3.5rem" }}>
          {featured.map((f) => (
            <FeaturedCard key={f.id} f={f} />
          ))}
        </div>

        <Win
          title="finder — ~/abhay/projects"
          bar="#7CE0B3"
          dots={["#FF7AB6", "#FFD23F", "#fff"]}
          barRight={<span>{vis.length + " item" + (vis.length === 1 ? "" : "s")}</span>}
          style={{ marginTop: "5rem" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.875rem", flexWrap: "wrap", padding: "1.5rem 1.75rem", borderBottom: "0.1875rem solid #121212", background: "#FFFCF2" }}>
            <span className="mono" style={{ fontSize: "0.875rem", fontWeight: 700, marginRight: "0.375rem" }}>
              <span style={{ color: "#2F47D9" }}>$</span> ls projects/
            </span>
            {flags.map((g) => (
              <button key={g.id} className="flag" type="button" aria-pressed={filter === g.id} style={flagStyle(filter === g.id, g.bg, g.fg, g.rot)} onClick={() => setFilter(g.id)}>
                {g.label} <span style={{ fontSize: "0.6875rem", border: "0.125rem solid currentColor", borderRadius: "62.4375rem", padding: "0 0.4375rem" }}>{count(g.id)}</span>
              </button>
            ))}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap" }}>
            <div style={{ flex: "1 1 18.75rem", maxWidth: "100%", borderRight: "0.1875rem solid #121212", padding: "1.375rem 1.125rem", display: "flex", flexDirection: "column", gap: "0.375rem" }}>
              <div className="mono" style={{ fontSize: "0.75rem", fontWeight: 700, padding: "0 1rem 0.625rem" }}>
                NAME · YEAR
              </div>
              {vis.map((p) => (
                <button key={p.id} className="file" type="button" aria-pressed={p.id === cur.id} style={fileStyle(p.id === cur.id)} onClick={() => setSel(p.id)}>
                  <FileIcon />
                  <span style={{ flex: 1, fontWeight: 700 }}>{p.file}</span>
                  <span style={{ fontSize: "0.75rem" }}>{p.year}</span>
                </button>
              ))}
              <div className="mono" style={{ marginTop: "auto", padding: "1.125rem 1rem 0.25rem", fontSize: "0.75rem", lineHeight: 1.6, borderTop: "0.1875rem dashed #121212" }}>
                tip: flags filter the list · click a file to open its README
              </div>
            </div>
            <div style={{ flex: "3 1 40rem", minWidth: 0, padding: "2.125rem 2.5rem 2.5rem" }}>
              <div className="mono" style={{ display: "flex", justifyContent: "space-between", gap: "1rem", fontSize: "0.75rem", fontWeight: 700, marginBottom: "1rem" }}>
                <span>README.md — {cur.id}</span>
                <span>{cur.size} · utf-8 · markdown</span>
              </div>
              <h3 style={{ margin: 0, fontSize: "clamp(2.75rem,4vw,4rem)", letterSpacing: "-.045em", lineHeight: 1 }}>
                <span className="mono" style={{ color: "#2F47D9" }}>
                  #{" "}
                </span>
                {cur.name}
              </h3>
              <p style={{ margin: "0.875rem 0 1.625rem", fontSize: "1.1875rem" }}>{cur.desc}</p>
              <div style={{ height: "21.25rem", border: "0.1875rem solid #121212", borderRadius: "1rem", boxShadow: "0.3125rem 0.3125rem 0 #121212", background: "#fff", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ height: "2.375rem", flex: "none", display: "flex", alignItems: "center", gap: "0.4375rem", padding: "0 0.875rem", borderBottom: "0.1875rem solid #121212", background: "#fff" }}>
                  {["#FF7AB6", "#FFD23F", "#7CE0B3"].map((c) => (
                    <span key={c} className="dot" style={{ width: "0.75rem", height: "0.75rem", borderWidth: "0.125rem", background: c }} />
                  ))}
                  <span className="mono" style={{ marginLeft: "0.625rem", fontSize: "0.6875rem", fontWeight: 700, background: "#FFFCF2", border: "0.125rem solid #121212", borderRadius: "62.4375rem", padding: "0.0625rem 0.625rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 }}>
                    {cur.url}
                  </span>
                </div>
                <div style={{ flex: 1, minHeight: 0, position: "relative", overflow: "hidden" }}>
                  <ReadmePreview id={cur.id} />
                </div>
              </div>
              <div style={{ marginTop: "1.75rem", display: "grid", gridTemplateColumns: "6.875rem 1fr", gap: "0.875rem 1.125rem", fontSize: "1rem", alignItems: "center" }}>
                <span className="mono" style={label}>
                  stack
                </span>
                <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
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
                  <b style={{ background: "#FFD23F", padding: "0.125rem 0.5rem", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}>{cur.result}</b>
                </span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem 1.25rem", flexWrap: "wrap", marginTop: "2.25rem", paddingTop: "1.75rem", borderTop: "0.1875rem dashed #121212" }}>
                <Link
                  className="btn"
                  href={`/work/${cur.id}`}
                  style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.625rem", fontWeight: 700, fontSize: "1.125rem", background: "#FF7AB6", color: "#121212", border: "0.1875rem solid #121212", borderRadius: "0.875rem", padding: "0.875rem 1.375rem", boxShadow: "0.3125rem 0.3125rem 0 #121212", transform: "rotate(-1.5deg)" }}
                >
                  Open case study →
                </Link>
                <span className="mono" style={{ fontSize: "0.8125rem" }}>
                  problem · architecture · results — the long read on {cur.name}
                </span>
              </div>
            </div>
          </div>
        </Win>
      </section>

      {/* ───────── mobile ───────── */}
      <section aria-labelledby="m-work-h" className="m mx-auto w-full max-w-[45rem] lg:hidden" style={{ padding: "6rem 1rem 0" }}>
        <SecHead tag="// 01 — selected work" id="m-work-h">
          ~/work
        </SecHead>
        <Win title="finder — projects/" bar="#7CE0B3" dots={["#FF7AB6", "#FFD23F", "#fff"]} barRight={<span>{vis.length} items</span>}>
          <div style={{ padding: "1rem 0.875rem", display: "flex", flexWrap: "wrap", gap: "0.625rem", borderBottom: "0.1875rem solid #121212", background: "#FFFCF2" }}>
            {flags.map((g) => (
              <button key={g.id} className="flag" type="button" aria-pressed={filter === g.id} style={flagStyle(filter === g.id, g.bg, g.fg, g.rot)} onClick={() => setFilter(g.id)}>
                {g.mLabel}
              </button>
            ))}
          </div>
          <div style={{ padding: "0.625rem 0.5rem", display: "flex", flexDirection: "column", gap: "0.25rem", borderBottom: "0.1875rem solid #121212" }}>
            {vis.map((p) => (
              <button key={p.id} className="file" type="button" aria-pressed={p.id === cur.id} style={fileStyle(p.id === cur.id)} onClick={() => setSel(p.id)}>
                <FileIcon size={16} />
                <span style={{ flex: 1, fontWeight: 700 }}>{p.file}</span>
                <span style={{ fontSize: "0.6875rem" }}>{p.year}</span>
              </button>
            ))}
          </div>
          <div style={{ padding: "1.375rem 1rem 1.5rem" }}>
            <div className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700 }}>
              README.md — {cur.id}
            </div>
            <h3 style={{ margin: "0.5rem 0 0.375rem", fontSize: "2.375rem", letterSpacing: "-.045em", lineHeight: 1.05 }}>
              <span className="mono" style={{ color: "#2F47D9" }}>
                #{" "}
              </span>
              {cur.name}
            </h3>
            <p style={{ margin: "0 0 1.125rem", fontSize: "1rem", lineHeight: 1.4 }}>{cur.desc}</p>
            <div style={{ height: "14.125rem", border: "0.1875rem solid #121212", borderRadius: "0.875rem", boxShadow: "0.25rem 0.25rem 0 #121212", background: "#fff", overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <div style={{ height: "1.875rem", flex: "none", display: "flex", alignItems: "center", gap: "0.3125rem", padding: "0 0.625rem", borderBottom: "0.1875rem solid #121212" }}>
                {["#FF7AB6", "#FFD23F", "#7CE0B3"].map((c) => (
                  <span key={c} className="dot" style={{ width: "0.625rem", height: "0.625rem", background: c }} />
                ))}
                <span className="mono" style={{ marginLeft: "0.5rem", fontSize: "0.5938rem", fontWeight: 700, background: "#FFFCF2", border: "0.125rem solid #121212", borderRadius: "62.4375rem", padding: "0 0.5rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", minWidth: 0 }}>
                  {cur.urlMobile}
                </span>
              </div>
              <div style={{ flex: 1, minHeight: 0, position: "relative", overflow: "hidden" }}>
                <ReadmePreviewM id={cur.id} />
              </div>
            </div>
            <div style={{ marginTop: "1.25rem", display: "grid", gridTemplateColumns: "3.875rem 1fr", gap: "0.625rem 0.75rem", fontSize: "0.875rem", alignItems: "start" }}>
              <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700 }}>
                stack
              </span>
              <span>{cur.stack.join(" · ")}</span>
              <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700 }}>
                year
              </span>
              <span>
                {cur.year} · {cur.typeLabel}
              </span>
              <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700 }}>
                result
              </span>
              <span>
                <b style={{ background: "#FFD23F", padding: "0.0625rem 0.3125rem", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}>{cur.result}</b>
              </span>
            </div>
            <Link
              className="btn"
              href={`/work/${cur.id}`}
              style={{ marginTop: "1.5rem", textDecoration: "none", display: "flex", alignItems: "center", justifyContent: "center", gap: "0.625rem", minHeight: "3.25rem", fontWeight: 700, fontSize: "1.0625rem", background: "#FF7AB6", color: "#121212", border: "0.1875rem solid #121212", borderRadius: "0.875rem", padding: "0.75rem 1rem", boxShadow: "0.25rem 0.25rem 0 #121212", transform: "rotate(-1deg)" }}
            >
              Open case study →
            </Link>
          </div>
        </Win>
      </section>
    </div>
  );
}
