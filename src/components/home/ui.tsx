import type { CSSProperties, ReactNode } from "react";
import { rem } from "@/lib/rem";

/** `--r` tilt for `.lift` elements. */
export const tilt = (deg: number, rest?: CSSProperties): CSSProperties => ({ ["--r" as string]: `${deg}deg`, ...rest }) as CSSProperties;

/** `.bar` with three dots, for the few windows whose bar needs styles <Win> doesn't expose. */
export function Bar({
  bg,
  color,
  dots,
  title,
  style,
  titleStyle,
  right,
}: {
  bg: string;
  color?: string;
  dots: [string, string, string];
  title: ReactNode;
  style?: CSSProperties;
  titleStyle?: CSSProperties;
  right?: ReactNode;
}) {
  return (
    <div className="bar" style={{ background: bg, color, ...style }}>
      {dots.map((d, i) => (
        <span key={i} className="dot" style={{ background: d }} />
      ))}
      <span style={{ flex: 1, textAlign: "center", ...titleStyle }}>{title}</span>
      {right}
    </div>
  );
}

/** Section heading: black tag + giant mono h2 with a sticker underscore. */
export function SecHead({ tag, id, children, us, after }: { tag: string; id: string; children: ReactNode; us?: string; after?: ReactNode }) {
  return (
    <>
      <span className="tag">{tag}</span>
      <h2 id={id} className="h2">
        {children}
        <span className="us" style={us ? { background: us } : undefined}>
          _
        </span>
        {after}
      </h2>
    </>
  );
}

export const CopyIcon = ({ size = 16 }: { size?: number }) => (
  <svg aria-hidden="true" width={rem(size)} height={rem(size)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15V5a2 2 0 0 1 2-2h10" />
  </svg>
);
export const ShuffleIcon = ({ size = 18 }: { size?: number }) => (
  <svg aria-hidden="true" width={rem(size)} height={rem(size)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
  </svg>
);
export const DownloadIcon = ({ size = 20 }: { size?: number }) => (
  <svg aria-hidden="true" width={rem(size)} height={rem(size)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
);
export const CodeIcon = ({ size = 20 }: { size?: number }) => (
  <svg aria-hidden="true" width={rem(size)} height={rem(size)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 18l6-6-6-6M8 6l-6 6 6 6" />
  </svg>
);
export const StarIcon = ({ size = 16 }: { size?: number }) => (
  <svg aria-hidden="true" width={rem(size)} height={rem(size)} viewBox="0 0 24 24">
    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="#FFD23F" stroke="#121212" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);
export const ArrowUpRight = ({ size = 18 }: { size?: number }) => (
  <svg aria-hidden="true" width={rem(size)} height={rem(size)} viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17L17 7M8 7h9v9" />
  </svg>
);
export const FileIcon = ({ size = 18 }: { size?: number }) => (
  <svg aria-hidden="true" width={rem(size)} height={rem(size)} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
    <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
    <path d="M14 3v5h5" />
  </svg>
);
export const HeartIcon = ({ size = 26 }: { size?: number }) => (
  <svg aria-hidden="true" width={rem(size)} height={rem(size)} viewBox="0 0 24 24">
    <path d="M12 21s-7.6-4.7-9.6-9.3C1 8.6 3 5 6.4 5c2 0 3.5 1.1 4.6 2.8C12 6.1 13.6 5 15.6 5 19 5 21 8.6 19.6 11.7 17.6 16.3 12 21 12 21z" fill="#FF7AB6" stroke="#121212" strokeWidth="2" />
  </svg>
);

export const Smiley = ({ size, label = true }: { size: number; label?: boolean }) => (
  <svg role={label ? "img" : undefined} aria-label={label ? "Smiley sticker" : undefined} aria-hidden={label ? undefined : true} width={rem(size)} height={rem(size)} viewBox="0 0 140 140">
    <circle cx="74" cy="74" r="62" fill="#121212" />
    <circle cx="68" cy="68" r="62" fill="#FFD23F" stroke="#121212" strokeWidth="4" />
    <ellipse cx="48" cy="56" rx="7" ry="11" fill="#121212" />
    <ellipse cx="88" cy="56" rx="7" ry="11" fill="#121212" />
    <path d="M38 82 Q68 112 98 82" fill="none" stroke="#121212" strokeWidth="6" strokeLinecap="round" />
    <circle cx="34" cy="80" r="7" fill="#FF7AB6" />
    <circle cx="102" cy="80" r="7" fill="#FF7AB6" />
  </svg>
);

/** Laughing smiley used on the contact window. */
export const Grin = ({ size, style }: { size: number; style?: CSSProperties }) => (
  <svg aria-hidden="true" width={rem(size)} height={rem(size)} viewBox="0 0 140 140" style={style}>
    <circle cx="74" cy="74" r="62" fill="#121212" />
    <circle cx="68" cy="68" r="62" fill="#FFD23F" stroke="#121212" strokeWidth="4" />
    <path d="M40 58 q8 -10 16 0 M80 58 q8 -10 16 0" fill="none" stroke="#121212" strokeWidth="6" strokeLinecap="round" />
    <path d="M38 80 Q68 112 98 80" fill="#FF7AB6" stroke="#121212" strokeWidth="5" strokeLinejoin="round" />
  </svg>
);

export const Barcode = () => (
  <svg aria-hidden="true" width="6rem" height="2.75rem" viewBox="0 0 120 56">
    {[
      [0, 4], [8, 2], [14, 6], [24, 2], [30, 4], [38, 2], [44, 8], [56, 2], [62, 4], [70, 6], [80, 2], [86, 4], [94, 2], [100, 6], [110, 2], [116, 4],
    ].map(([x, w]) => (
      <rect key={x} x={x} y="0" width={w} height="56" fill="#121212" />
    ))}
  </svg>
);
