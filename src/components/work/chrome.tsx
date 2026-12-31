import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { projects, type Project } from "@/data/projects";

const INK = "#121212";

function Icon({ d, size = "1.125rem" }: { d: string; size?: string }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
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
  textDecoration: "none",
  border: `0.1563rem solid ${INK}`,
  borderRadius: "50%",
  background: "#fff",
};

/** Sticker-style Chrome window: project tabs on top, address bar, then the open case study. */
export function Chrome({ p, prev, next, children }: { p: Project; prev: Project; next: Project; children: ReactNode }) {
  return (
    <div className="chrome-wrap">
      <div className="chrome">
        <div className="chrome-chrome">
          <div className="chrome-tabs">
            <div className="chrome-lights" aria-hidden="true">
              <span className="dot" style={{ background: "#FF7AB6" }} />
              <span className="dot" style={{ background: "#FFD23F" }} />
              <span className="dot" style={{ background: "#7CE0B3" }} />
            </div>
            <nav aria-label="Projects" className="chrome-tablist">
              {projects.map((t) => {
                const on = t.id === p.id;
                return (
                  <Link
                    key={t.id}
                    href={`/work/${t.id}`}
                    scroll={false}
                    className="chrome-tab"
                    aria-current={on ? "page" : undefined}
                    title={t.name}
                    style={on ? { background: "#FFFCF2" } : { background: t.accent, color: t.fg }}
                  >
                    <span className="chrome-fav" style={{ background: on ? t.accent : "#FFFCF2", color: INK }}>
                      {t.name.slice(0, 1)}
                    </span>
                    <span className="chrome-tab-name">{t.name}</span>
                  </Link>
                );
              })}
            </nav>
            <Link href="/#work" className="chrome-new" aria-label="Back to all projects" title="All projects">
              +
            </Link>
          </div>

          <div className="chrome-toolbar">
            <Link href={`/work/${prev.id}`} scroll={false} className="chrome-nav" aria-label={`Previous project: ${prev.name}`} style={navBtn}>
              <Icon d="M15 6l-6 6 6 6" />
            </Link>
            <Link href={`/work/${next.id}`} scroll={false} className="chrome-nav" aria-label={`Next project: ${next.name}`} style={navBtn}>
              <Icon d="M9 6l6 6-6 6" />
            </Link>
            <Link href={`/work/${p.id}`} className="chrome-nav" aria-label={`Reload ${p.name}`} style={navBtn}>
              <Icon d="M21 12a9 9 0 1 1-2.2-5.9M21 4v6h-6" />
            </Link>
            <div className="chrome-omnibox">
              <Icon d="M7 11V8a5 5 0 0 1 10 0v3M6 11h12v10H6z" size="0.9375rem" />
              <span className="chrome-url">
                abhay.si/work/<b>{p.id}</b>
              </span>
              <span className="chrome-chip">{p.typeLabel}</span>
            </div>
          </div>
        </div>

        <div className="chrome-page">{children}</div>
      </div>
    </div>
  );
}
