"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SecHead, StarIcon } from "./ui";

const samples = [
  ["1st place", "Campus Hackathon", "Built a study planner with two teammates in a single weekend."],
  ["100 stars", "Open source", "Reached the first hundred stars on a small command-line tool."],
  ["Top 10", "Design Sprint", "Prototyped a campus map with step-free directions."],
  ["1,000 users", "Product launch", "Helped a thousand students share their lecture notes."],
  ["First talk", "Developer meetup", "Gave a live demo on building a search engine from scratch."],
  ["50 merges", "Contributions", "Landed fifty pull requests across community projects."],
  ["Best demo", "AI Build Night", "Turned meeting transcripts into a searchable project timeline."],
  ["30 days", "Creative coding", "Published a new interactive sketch every day for a month."],
  ["12 teams", "Mentorship", "Coached first-time hackers through their first project demos."],
  ["10K installs", "Developer tools", "Passed ten thousand installs on a code editor extension."],
];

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
          const direction = i % 2 === 0 ? 1 : -1;
          const angle = direction * (100 * ease(phase) - 50);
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
        <SecHead tag="// 04 — milestones" id="achievements-h" us="#7ce0b3">
          ~/achievements
        </SecHead>
      </header>
      <div ref={runway} className="achievement-scroll" style={{ ["--steps" as string]: samples.length - 1 }}>
        <ol>
          {samples.map(([title, category, detail], i) => (
            <li key={title} style={{ background: colors[i % colors.length] }}>
              <div className="mono flex items-center justify-between font-bold">
                <span>sample_{String(i + 1).padStart(2, "0")} / {samples.length}</span>
                <StarIcon size={32} />
              </div>
              <div>
                <h3>{title}</h3>
                <strong className="tag">{category}</strong>
              </div>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
