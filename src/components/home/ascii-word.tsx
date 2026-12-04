import type { CSSProperties } from "react";

/**
 * Renders figlet-style "█" art as a grid of fixed cells instead of text glyphs.
 * The subsetted web font has no U+2588, and fallback fonts draw it at a different
 * width, which smears the letters. Cells are 0.6em × 1.05em — a monospace cell —
 * so it sizes exactly like the design's text version via the parent font-size.
 */
export function AsciiWord({ lines, style }: { lines: readonly string[]; style?: CSSProperties }) {
  const cols = Math.max(...lines.map((l) => [...l].length));
  return (
    <span
      aria-hidden="true"
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${cols}, 0.6em)`,
        gridAutoRows: "1.05em",
        width: "max-content",
        maxWidth: "100%",
        ...style,
      }}
    >
      {lines.flatMap((line, r) =>
        [...line.padEnd(cols, " ")].map((ch, c) => (
          <span
            key={`${r}-${c}`}
            style={ch === " " ? undefined : { background: "currentColor", boxShadow: "0.12em 0.12em 0 #FFD23F" }}
          />
        )),
      )}
    </span>
  );
}
