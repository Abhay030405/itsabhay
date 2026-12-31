"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { EnvelopeBack, EnvelopeFlap, EnvelopePocket, EnvelopeSeal } from "./envelope";

gsap.registerPlugin(ScrollTrigger);

export function Letter({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const track = frame.current!;
    const stage = track.querySelector<HTMLElement>(".letter-stage")!;
    const paper = stage.querySelector<HTMLElement>(".about-postcard")!;
    const envelope = stage.querySelector<HTMLElement>(".envelope-back")!;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      track.classList.add("opening");
      gsap.set(".envelope-layer", { visibility: "visible" });
      gsap.set(paper, { opacity: 0 });
      // Measure relative to the paper, which may be shorter than the sticky stage.
      const foldedScale = () => envelope.offsetWidth * 0.9 / paper.offsetWidth;
      // Lower the hinge just enough to clear the sticky header as the flap rises.
      const drop = () => Math.max(0, envelope.offsetHeight * 0.65 - envelope.offsetTop);
      const opening = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: () => "top " + getComputedStyle(stage).top,
          end: () => "+=" + (track.offsetHeight - stage.offsetHeight),
          scrub: true,
          invalidateOnRefresh: true,
        },
        defaults: { ease: "power2.inOut" },
      });
      opening
        .to(".envelope-seal", { scale: 0, rotation: 20, duration: 0.28, delay: 0.2 })
        .to(".envelope-rays", { opacity: 0, duration: 0.28 }, "<")
        .to(".envelope-layer", { y: drop, duration: 0.36 })
        .to(".envelope-flap", { rotateX: 180, duration: 0.72 }, "<")
        .set(".envelope-flap", { zIndex: 0 }, "<0.36")
        .set(".envelope-writing", { visibility: "hidden" }, "<")
        .set(paper, {
          scale: foldedScale,
          transformOrigin: "top center",
          y: () => envelope.offsetTop + drop() - paper.offsetTop + envelope.offsetHeight * 0.04,
          // On phones the portrait note stays folded until it clears the pocket.
          clipPath: () => {
            const visible = envelope.offsetHeight * 0.9 / (paper.offsetHeight * foldedScale());
            return "inset(0 0 " + Math.max(0, 100 - visible * 100) + "% 0)";
          },
          opacity: 1,
        }, "<")
        .to(paper, { y: () => Math.max(0, envelope.offsetTop - envelope.offsetHeight * 0.65) - paper.offsetTop, duration: 0.72 }, 1)
        .to(".envelope-layer", { y: () => envelope.offsetHeight * 0.78, duration: 0.68 }, 1.12)
        .to(".envelope-layer", { opacity: 0, duration: 0.4 }, 1.42)
        .set(paper, { zIndex: 4 }, 1.62)
        .to(paper, { scale: 1, y: 0, clipPath: "inset(-10% -10% -15% -10%)", duration: 0.72, ease: "power3.out" }, 1.65)
        .set(".envelope-layer", { visibility: "hidden", y: 0 })
        // Keep the open letter still for the last part of the scroll.
        .to({}, { duration: 1.15 });
      ScrollTrigger.refresh();
      return () => track.classList.remove("opening");
    }, track);
    return () => media.revert();
  }, []);

  return (
    <div ref={frame} className="letter-track">
      <span id="about" aria-hidden="true" />
      <div className="letter-stage">
        <EnvelopeBack />
        <EnvelopeFlap />
        {children}
        <EnvelopePocket />
        <EnvelopeSeal />
      </div>
    </div>
  );
}
