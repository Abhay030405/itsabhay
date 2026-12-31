"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { achievements } from "@/data/home";
import { SecHead, StarIcon } from "./ui";

const colors = ["#ffd23f", "#7ce0b3", "#ffa4cf", "#b9c5ff", "#ffac78"];

export function Achievements() {
  const runway = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const host = runway.current!;
    const cards = Array.from(host.querySelectorAll("li"));
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference) and (min-height: 34em)", () => {
      host.classList.add("rolling");
      const position = { index: 0 };
      const ease = gsap.parseEase("power1.inOut");

      function render() {
        cards.forEach((card, i) => {
          const offset = position.index - i;
          const phase = gsap.utils.clamp(0, 1, 0.5 + offset / 3.7);
          const angle = 100 * ease(phase) - 50;
          // Compensate for perspective so the horizontal spacing stays even.
          const depth = 1 - Math.cos(angle * Math.PI / 180);
          const shift = offset * (1 + depth / 4);
          card.style.transform = `translate(-50%, -50%) translateX(calc(${shift * 100}% * var(--pitch))) rotateX(${angle}deg)`;
          card.style.zIndex = String(cards.length - Math.round(Math.abs(offset)));
        });
      }

      render();
      gsap.to(position, {
        index: cards.length - 1,
        ease: "none",
        onUpdate: render,
        scrollTrigger: {
          trigger: host,
          start: "top top",
          end: "bottom bottom",
          scrub: window.matchMedia("(pointer: coarse)").matches ? true : 1.5,
        },
      });
      ScrollTrigger.refresh();
      return () => {
        host.classList.remove("rolling");
        cards.forEach((card) => {
          card.style.removeProperty("transform");
          card.style.removeProperty("z-index");
        });
      };
    });
    return () => media.revert();
  }, []);

  return (
    <section id="achievements" aria-labelledby="achievements-h">
      <header className="text-center">
        <SecHead tag="// 05 — milestones" id="achievements-h" us="#7ce0b3">
          ~/achievements
        </SecHead>
      </header>
      <div ref={runway} className="achievement-scroll" style={{ ["--steps" as string]: achievements.length - 1 }}>
        <ol>
          {achievements.map(({ title, event, detail }, i) => (
            <li key={event} style={{ background: colors[i % colors.length] }}>
              <div className="mono flex items-center justify-between font-bold">
                <span>{String(i + 1).padStart(2, "0")} / {String(achievements.length).padStart(2, "0")}</span>
                <StarIcon size={32} />
              </div>
              <div>
                <h3>{title}</h3>
                <strong className="tag">{event}</strong>
              </div>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
