import type { CSSProperties, ReactNode } from "react";

type Props = {
  /** Text in the title bar, e.g. "~/abhay — zsh". */
  title: ReactNode;
  /** Title-bar background. Defaults to sunflower. */
  bar?: string;
  /** Title-bar text colour (use #fff on cobalt). */
  barText?: string;
  /** The three traffic-light dot fills. */
  dots?: [string, string, string];
  /** Extra content placed at the right end of the bar. */
  barRight?: ReactNode;
  className?: string;
  style?: CSSProperties;
  bodyClassName?: string;
  bodyStyle?: CSSProperties;
  children: ReactNode;
  as?: "div" | "section" | "article" | "aside";
  id?: string;
  "aria-label"?: string;
};

/** The sticker "window": white panel, 0.1875rem ink border, hard shadow, coloured title bar with three dots. */
export function Win({
  title,
  bar = "#FFD23F",
  barText = "#121212",
  dots = ["#FF7AB6", "#fff", "#7CE0B3"],
  barRight,
  className = "",
  style,
  bodyClassName,
  bodyStyle,
  children,
  as: Tag = "div",
  id,
  ...rest
}: Props) {
  return (
    <Tag id={id} className={`win ${className}`} style={style} aria-label={rest["aria-label"]}>
      <div className="bar" style={{ background: bar, color: barText }}>
        {dots.map((d, i) => (
          <span key={i} className="dot" style={{ background: d }} />
        ))}
        <span style={{ flex: 1, textAlign: "center", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {title}
        </span>
        {barRight}
      </div>
      <div className={bodyClassName} style={bodyStyle}>
        {children}
      </div>
    </Tag>
  );
}
