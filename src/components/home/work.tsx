"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { Reveal } from "@/components/reveal";
import { projects, type HomeProject } from "@/data/home";
import { FeaturedPreview, ReadmePreviewM } from "./previews";
import { SecHead } from "./ui";

const INK = "#121212";

function Icon({ d }: { d: string }) {
  return (
    <svg aria-hidden="true" width="1.125rem" height="1.125rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

const navBtn: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  width: "2.25rem",
  height: "2.25rem",
  flex: "none",
  color: INK,
  border: `0.1563rem solid ${INK}`,
  borderRadius: "50%",
  background: "#fff",
  cursor: "pointer",
};

export function Work() {
  const [sel, setSel] = useState<HomeProject["id"]>("orbi");
  const cur = projects.find((p) => p.id === sel) ?? projects[0];
  const idx = projects.findIndex((p) => p.id === cur.id);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];

  return (
    <div id="work">
      <section aria-labelledby="work-h" className="sec home-work">
        <Reveal>
          <div className="home-work-head">
            <SecHead tag="// 03 — selected work" id="work-h">
              Projects
            </SecHead>
            <p>Nine projects. Click a tab to see what I built, what it does, and the result. Open the case study when you want the full story.</p>
          </div>
        </Reveal>

        <div className="home-chrome">
          <div className="home-chrome-tabs">
            <div className="home-chrome-lights" aria-hidden="true">
              <span className="dot" style={{ background: "#FF7AB6" }} />
              <span className="dot" style={{ background: "#FFD23F" }} />
              <span className="dot" style={{ background: "#7CE0B3" }} />
            </div>
            <div className="home-chrome-tablist" role="tablist" aria-label="Projects">
              {projects.map((p) => {
                const on = p.id === cur.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    role="tab"
                    id={`work-tab-${p.id}`}
                    aria-selected={on}
                    aria-controls="work-panel"
                    className="home-chrome-tab"
                    title={p.name}
                    style={on ? { background: "#FFFCF2" } : { background: p.bar, color: p.bar === "#2F47D9" ? "#fff" : INK }}
                    onClick={() => setSel(p.id)}
                  >
                    <span className="home-chrome-fav" style={{ background: on ? p.bar : "#FFFCF2", color: INK }}>
                      {p.name.slice(0, 1)}
                    </span>
                    <span className="home-chrome-tab-name">{p.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="home-chrome-toolbar">
            <button type="button" aria-label={`Previous project: ${prev.name}`} style={navBtn} onClick={() => setSel(prev.id)}>
              <Icon d="M15 6l-6 6 6 6" />
            </button>
            <button type="button" aria-label={`Next project: ${next.name}`} style={navBtn} onClick={() => setSel(next.id)}>
              <Icon d="M9 6l6 6-6 6" />
            </button>
            <div className="home-chrome-omnibox">
              <Icon d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12v10H6z" />
              <span className="home-chrome-url">
                abhay.si/work/<b>{cur.id}</b>
              </span>
              <span className="home-chrome-chip">{cur.typeLabel}</span>
            </div>
          </div>

          <div className="home-chrome-page" id="work-panel" role="tabpanel" aria-labelledby={`work-tab-${cur.id}`}>
            <div className="home-chrome-preview home-chrome-preview-d">
              <FeaturedPreview id={cur.id} />
            </div>
            <div className="home-chrome-preview home-chrome-preview-m">
              <ReadmePreviewM id={cur.id} />
            </div>

            <div className="home-chrome-copy">
              <p className="mono home-chrome-kicker">
                Project {cur.num} of {String(projects.length).padStart(2, "0")} · {cur.typeLabel} · {cur.year}
              </p>
              <h3>{cur.name}</h3>
              <p className="home-chrome-desc">{cur.desc}</p>
              <p className="home-chrome-result">{cur.result}</p>
              <div className="home-chrome-stack">
                {cur.stack.map((s) => (
                  <span key={s} className="pill">
                    {s}
                  </span>
                ))}
              </div>
              <Link className="btn home-chrome-open" href={`/work/${cur.id}`}>
                Read the full {cur.name} case study →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
