"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-triggered reveal. Children (or any descendant marked `data-reveal`) rise in
 * once when they enter the viewport. Under prefers-reduced-motion nothing animates.
 *
 *   <Reveal>…</Reveal>                       reveals the wrapper itself
 *   <Reveal stagger>…[data-reveal]…</Reveal> staggers marked descendants
 */
export function Reveal({
  children,
  stagger = false,
  className,
  delay = 0,
}: {
  children: ReactNode;
  stagger?: boolean;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = stagger ? el.querySelectorAll<HTMLElement>("[data-reveal]") : [el];
      gsap.fromTo(
        targets,
        { autoAlpha: 0, y: 48, rotate: stagger ? -1 : 0 },
        {
          autoAlpha: 1,
          y: 0,
          rotate: 0,
          duration: 0.8,
          ease: "expo.out",
          stagger: 0.08,
          delay,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        },
      );
    });
    return () => mm.revert();
  }, [stagger, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
