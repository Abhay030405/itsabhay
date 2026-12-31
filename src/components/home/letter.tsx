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
          scrub: 0.35,
          invalidateOnRefresh: true,
        },
        defaults: { ease: "sine.inOut" },
      });
      opening
        // Place the paper inside the pocket before the flap starts to lift.
        .set(paper, {
          scale: foldedScale,
          transformOrigin: "top center",
          y: () => envelope.offsetTop - paper.offsetTop + envelope.offsetHeight * 0.04,
          // On phones the portrait note stays folded until it clears the pocket.
          clipPath: () => {
            const visible = envelope.offsetHeight * 0.9 / (paper.offsetHeight * foldedScale());
            return "inset(0 0 " + Math.max(0, 100 - visible * 100) + "% 0)";
          },
          opacity: 1,
        }, 0)
        .to(".envelope-seal", { scale: 0, rotation: 20, duration: 0.32 }, 0.1)
        .to(".envelope-rays", { opacity: 0, duration: 0.32 }, "<")
        .to(".envelope-layer", { y: drop, duration: 0.62 }, 0.35)
        .to(paper, { y: () => envelope.offsetTop + drop() - paper.offsetTop + envelope.offsetHeight * 0.04, duration: 0.62 }, "<")
        .to(".envelope-flap", { rotateX: 180, duration: 0.96 }, 0.35)
        // Switch sides only when the flap is edge-on.
        .set(".envelope-flap", { zIndex: 0 }, "<50%")
        .set(".envelope-writing", { visibility: "hidden" }, "<")
        .to(paper, { y: () => Math.max(0, envelope.offsetTop - envelope.offsetHeight * 0.65) - paper.offsetTop, duration: 0.76 }, 0.97)
        .to(".envelope-layer", { y: () => envelope.offsetHeight * 0.78, duration: 0.85 }, 1.05)
        .to(".envelope-layer", { opacity: 0, duration: 0.55 }, 1.35)
        .to(paper, { scale: 1, clipPath: "inset(-10% -10% -15% -10%)", duration: 0.94 }, 1.5)
        .to(paper, { y: 0, duration: 0.71 }, 1.73)
        .set(".envelope-layer", { visibility: "hidden", y: 0 })
        // Keep the open letter still for the last part of the scroll.
        .to({}, { duration: 1.08 });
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
