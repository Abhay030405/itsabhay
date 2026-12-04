import type { CSSProperties } from "react";
import type { HomeProject } from "@/data/home";
import { screens, type ScreenLine } from "@/data/screens";
import { rem } from "@/lib/rem";

/* Faux "screenshots" of each project: an agent log in the sticker style, drawn from data/screens.ts. */

const INK = "#121212";
const B = `0.125rem solid ${INK}`;

const chip = (bg: string, pad: string): CSSProperties => ({ background: bg, color: INK, fontWeight: 700, padding: pad, borderRadius: "0.25rem" });

/** One log line. `size` is the design font size in px (output in rem). */
function Line({ line: [kind, text], size }: { line: ScreenLine; size: number }) {
  const pad = `0 ${rem(size * 0.4)}`;
  const base: CSSProperties = { fontFamily: "var(--font-mono)", fontSize: rem(size), lineHeight: 1.75, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" };
  if (kind === "cmd")
    return (
      <div style={base}>
        <b style={{ color: "#2F47D9" }}>$</b> <b>{text}</b>
      </div>
    );
  if (kind === "dim") return <div style={{ ...base, color: "#4A4A4A" }}>{text}</div>;
  if (kind === "out") return <div style={base}>{text}</div>;
  const bg = kind === "ok" ? "#7CE0B3" : kind === "warn" ? "#FFD23F" : "#FF7AB6";
  const tag = kind === "ok" ? "OK" : kind === "warn" ? "WAIT" : "FAIL";
  return (
    <div style={base}>
      <b style={chip(bg, pad)}>{tag}</b> {text}
    </div>
  );
}

function Badge({ text, size, pos }: { text: string; size: number; pos: CSSProperties }) {
  return (
    <span
      style={{
        position: "absolute",
        ...pos,
        background: "#FFD23F",
        border: `0.1875rem solid ${INK}`,
        borderRadius: "0.75rem",
        padding: `${rem(size * 0.35)} ${rem(size * 0.7)}`,
        fontSize: rem(size),
        fontWeight: 700,
        boxShadow: `0.1875rem 0.1875rem 0 ${INK}`,
        transform: "rotate(-3deg)",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </span>
  );
}

/** The pipeline as a row of small stickers joined by arrows. */
function Flow({ steps, size }: { steps: string[]; size: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: rem(size * 0.4), flexWrap: "nowrap", overflow: "hidden" }}>
      {steps.map((s, i) => (
        <span key={s} style={{ display: "contents" }}>
          {i > 0 && (
            <b aria-hidden="true" style={{ fontSize: rem(size), flex: "none" }}>
              →
            </b>
          )}
          <span className="mono" style={{ flex: "none", fontSize: rem(size), fontWeight: 700, border: B, borderRadius: "0.375rem", padding: `${rem(size * 0.15)} ${rem(size * 0.5)}`, background: i % 2 ? "#fff" : "#FFFCF2", whiteSpace: "nowrap" }}>
            {s}
          </span>
        </span>
      ))}
    </div>
  );
}

/* ───────── featured cards (23.75rem tall) ───────── */

export function FeaturedPreview({ id }: { id: HomeProject["id"] }) {
  const s = screens[id];
  return (
    <div style={{ height: "100%", background: "#FFFCF2", display: "flex", flexDirection: "column", padding: "1.125rem 1.25rem", gap: "0.75rem", position: "relative" }}>
      <Flow steps={s.flow} size={11} />
      <div style={{ flex: 1, minHeight: 0, border: B, borderRadius: "0.75rem", background: "#fff", padding: "0.625rem 0.875rem", overflow: "hidden" }}>
        {s.lines.map((l, i) => (
          <Line key={i} line={l} size={12} />
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "0.625rem" }}>
        {s.stats.map(([k, v, bg]) => (
          <div key={k} style={{ border: B, borderRadius: "0.625rem", padding: "0.375rem 0.625rem", background: bg, minWidth: 0 }}>
            <div className="mono" style={{ fontSize: "0.5625rem", fontWeight: 700 }}>
              {k}
            </div>
            <b style={{ display: "block", fontSize: "1.0625rem", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{v}</b>
          </div>
        ))}
      </div>
      <Badge text={s.badge} size={13} pos={{ right: "1.25rem", top: "2.75rem" }} />
    </div>
  );
}

/* ───────── README panel, desktop (21.25rem window) ───────── */

export function ReadmePreview({ id }: { id: HomeProject["id"] }) {
  const s = screens[id];
  return (
    <div style={{ height: "100%", background: "#FFFCF2", padding: "0.875rem 1.125rem", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
      <Flow steps={s.flow} size={11} />
      <div style={{ flex: 1, minHeight: 0, overflow: "hidden" }}>
        {s.lines.map((l, i) => (
          <Line key={i} line={l} size={12.5} />
        ))}
        <div className="tl" style={{ fontSize: "0.8125rem" }}>
          <b style={{ color: "#2F47D9" }}>$</b> <span className="blink" style={{ display: "inline-block", width: "0.5625rem", height: "0.9375rem", background: "#2F47D9", verticalAlign: "middle" }} />
        </div>
      </div>
      <Badge text={s.badge} size={12} pos={{ right: "0.875rem", bottom: "0.875rem" }} />
    </div>
  );
}

/* ───────── README panel, mobile (14.125rem window) ───────── */

export function ReadmePreviewM({ id }: { id: HomeProject["id"] }) {
  const s = screens[id];
  return (
    <div style={{ height: "100%", background: "#FFFCF2", padding: "0.5rem 0.625rem", display: "flex", flexDirection: "column", gap: "0.375rem" }}>
      <div style={{ flex: 1, minHeight: 0, overflow: "hidden" }}>
        {s.lines.slice(0, 7).map((l, i) => (
          <Line key={i} line={l} size={10} />
        ))}
      </div>
      <Badge text={s.badge} size={10.5} pos={{ right: "0.625rem", bottom: "0.625rem" }} />
    </div>
  );
}
