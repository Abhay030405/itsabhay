"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Holds a fixed-height "screenshot" (the design's 540px hero visual). On wide screens it is fluid,
 * exactly as designed. Below `minWidth` the drawing keeps its desktop layout and is scaled down to fit,
 * so the phone view is the same picture, smaller — never clipped, never overflowing.
 */
export function FitStage({ children, height = 540, minWidth = 980 }: { children: ReactNode; height?: number; minWidth?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(Math.min(1, el.clientWidth / minWidth));
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [minWidth]);

  return (
    <div ref={ref} style={{ height: height * scale, position: "relative", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: `${100 / scale}%`,
          height,
          transform: scale < 1 ? `scale(${scale})` : undefined,
          transformOrigin: "0 0",
          overflow: "hidden",
        }}
      >
        {children}
      </div>
    </div>
  );
}
