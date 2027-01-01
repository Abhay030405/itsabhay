"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { achievements } from "@/data/home";
import { SecHead, StarIcon } from "./ui";

const colors = ["#ffd23f", "#7ce0b3", "#ffa4cf", "#b9c5ff", "#ffac78"];

export function Achievements() {
  const runway = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const host = runway.current!;
    const pinned = stage.current!;
    const list = host.querySelector("ol")!;
    const cards = Array.from(host.querySelectorAll("li"));
    const media = gsap.matchMedia();
    media.add(
      {
        motion: "(prefers-reduced-motion: no-preference) and (min-height: 34em)",
        three: "(min-width: 64em)",
        two: "(min-width: 44em)",
      },
      (context) => {
        const { motion, three, two } = context.conditions!;
        if (!motion) return;
        const cols = three ? 3 : two ? 2 : 1;
        const below = () => list.clientHeight * 1.15;

        // Each row of cards flips over one by one, tilts and drops out; then the next row does the reverse.
        const timeline = gsap.timeline({ defaults: { ease: "none" } });
        gsap.set(cards, { transformPerspective: 2000 });
        cards.forEach((card, i) => {
          card.style.setProperty("--slot", String(i % cols));
          if (i >= cols) gsap.set(card, { y: below, rotation: -7, rotationY: 180 });
        });
        for (let first = cols; first < cards.length; first += cols) {
          const start = timeline.duration() + 0.6;
          for (let slot = 0; slot < cols; slot++) {
            const at = start + slot * 0.6;
            const leaving = cards[first - cols + slot];
            const entering = cards[first + slot];
            timeline
              .fromTo(leaving, { rotationY: 0 }, { rotationY: -180, duration: 1.6, ease: "sine.inOut", immediateRender: false }, at)
              .fromTo(leaving, { y: 0, rotation: 0 }, { y: below, rotation: 7, duration: 1.2, ease: "sine.in", immediateRender: false }, at + 1.5);
            if (!entering) continue;
            timeline
              .fromTo(entering, { y: below, rotation: -7 }, { y: 0, rotation: 0, duration: 1.2, ease: "sine.out", immediateRender: false }, at + 2.7)
              .fromTo(entering, { rotationY: 180 }, { rotationY: 0, duration: 1.6, ease: "sine.inOut", immediateRender: false }, at + 3.8);
          }
        }
        timeline.to({}, { duration: 0.6 });

        host.classList.add("rolling");
        host.style.setProperty("--cols", String(cols));
        host.style.setProperty("--travel", `${timeline.duration() * (cols === 1 ? 9 : 22)}rem`);
        ScrollTrigger.create({
          animation: timeline,
          trigger: host,
          // Start only once the stage has stuck below the site header.
          start: () => `top top+=${parseFloat(getComputedStyle(pinned).top) || 0}`,
          end: "bottom bottom",
          invalidateOnRefresh: true,
          // Let the cards glide after the scroll, so a fast flick still plays as a slow flip.
          scrub: window.matchMedia("(pointer: coarse)").matches ? 0.8 : 1.8,
        });
        ScrollTrigger.refresh();
        return () => {
          host.classList.remove("rolling");
          host.style.removeProperty("--cols");
          host.style.removeProperty("--travel");
          cards.forEach((card) => card.style.removeProperty("--slot"));
        };
      },
    );
    return () => media.revert();
  }, []);

  return (
    <section id="achievements" aria-labelledby="achievements-h">
      <div ref={runway} className="achievement-scroll">
        <div ref={stage} className="achievement-stage">
          <header className="text-center">
            <SecHead tag="// 05 — milestones" id="achievements-h" us="#7ce0b3">
              ~/achievements
            </SecHead>
          </header>
          <ol>
            {achievements.map(({ title, event, detail }, i) => (
              <li key={event} style={{ ["--card-bg" as string]: colors[i % colors.length] }}>
                <div className="achievement-face">
                  <div className="mono flex items-center justify-between font-bold">
                    <span>{String(i + 1).padStart(2, "0")} / {String(achievements.length).padStart(2, "0")}</span>
                    <StarIcon size={32} />
                  </div>
                  <div>
                    <h3>{title}</h3>
                    <strong className="tag">{event}</strong>
                  </div>
                  <p>{detail}</p>
                </div>
                <div className="achievement-face achievement-back" aria-hidden="true">
                  <StarIcon size={96} />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
