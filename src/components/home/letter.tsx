"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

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
        .to(".envelope-flap", { rotateX: 180, duration: 0.72 })
        .set(".envelope-flap", { zIndex: 0 }, "<0.36")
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
        }, "<")
        .to(paper, { y: () => Math.max(0, envelope.offsetTop - envelope.offsetHeight * 0.65) - paper.offsetTop, duration: 0.72 }, 1)
        .to(".envelope-layer", { yPercent: 74, duration: 0.68 }, 1.12)
        .to(".envelope-layer", { opacity: 0, duration: 0.4 }, 1.42)
        .set(paper, { zIndex: 4 }, 1.62)
        .to(paper, { scale: 1, y: 0, clipPath: "inset(-10% -10% -15% -10%)", duration: 0.72, ease: "power3.out" }, 1.65)
        .set(".envelope-layer", { visibility: "hidden", yPercent: 0 })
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
        <div className="envelope-layer envelope-back" aria-hidden="true" />
        <div className="envelope-layer envelope-flap" aria-hidden="true">
          <svg viewBox="0 0 480 280">
            <path d="M1 1h478L258 169q-18 14-36 0Z" fill="#ffdc78" stroke="#392616" strokeWidth="2" />
          </svg>
        </div>
        {children}
        <div className="envelope-layer envelope-front" aria-hidden="true">
          <svg viewBox="0 0 480 280" stroke="#392616" strokeWidth="2" strokeLinejoin="round">
            <path d="M1 1 240 168 479 1v278H1Z" fill="#ffbe42" />
            <path d="M1 279 221 120q19-14 38 0l220 159Z" fill="#ffcf55" />
            <path d="M18 264h444" strokeDasharray="12 8" />
          </svg>
        </div>
        <div className="envelope-layer envelope-badge" aria-hidden="true">
          <svg viewBox="0 0 480 280">
            <g className="envelope-seal" stroke="#392616" strokeWidth="3">
              <circle cx="240" cy="167" r="34" fill="#ff7ab6" />
              <path d="M240 186c-38-23-12-47 0-28 12-19 38 5 0 28Z" fill="#fffaf0" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
}
