"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { rem } from "@/lib/rem";

/**
 * Holds a fixed-height "screenshot" (the design's 33.75rem hero visual). On wide screens it is fluid,
 * exactly as designed. Below `minWidth` the drawing keeps its desktop layout and is scaled down to fit,
 * so the phone view is the same picture, smaller — never clipped, never overflowing.
 * `height` and `minWidth` are design measurements (px at the default 16px root) and are output in rem,
 * so the stage also follows the visitor's browser font-size setting.
 */
export function FitStage({ children, height = 540, minWidth = 980 }: { children: ReactNode; height?: number; minWidth?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      // minWidth is in design units; convert with the live root font size before comparing to real pixels
      const rootPx = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      setScale(Math.min(1, el.clientWidth / ((minWidth * rootPx) / 16)));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [minWidth]);

  return (
    <div ref={ref} style={{ height: rem(height * scale), position: "relative", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: `${100 / scale}%`,
          height: rem(height),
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
