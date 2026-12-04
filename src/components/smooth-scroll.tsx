"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

/**
 * Inertial page scrolling (Lenis), driven by GSAP's ticker so ScrollTrigger reveals stay in sync.
 * - Mouse wheel and trackpad get eased scrolling; touch devices keep native scrolling.
 * - Links to a section of the current page (e.g. /#work on home) glide there. Lenis already honours
 *   `scroll-padding-top` from globals.css, so the sticky header is cleared without an extra offset.
 * - Inner scroll areas (code panes, lists) scroll natively.
 * - prefers-reduced-motion: Lenis turns smoothing off (respectReducedMotion is on by default).
 */
export function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: false,
      lerp: 0.1,
      wheelMultiplier: 1,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Runs in the capture phase, before Next's <Link> handler. preventDefault() makes Link skip its
    // instant jump, while the link's own onClick (e.g. closing the mobile menu) still runs.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!(a instanceof HTMLAnchorElement) || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname || !url.hash) return;
      const el = document.getElementById(decodeURIComponent(url.hash.slice(1)));
      if (!el) return;
      e.preventDefault();
      if (url.hash !== location.hash) history.pushState(history.state, "", url.hash);
      // Next frame: lets the mobile menu close and un-pause Lenis first.
      requestAnimationFrame(() => lenis.scrollTo(el));
    };
    window.addEventListener("click", onClick, true);

    return () => {
      window.removeEventListener("click", onClick, true);
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);
  return null;
}
