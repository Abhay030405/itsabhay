"use client";

import Link from "next/link";
import Lenis from "lenis";
import { useLayoutEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { demos } from "@/data/demos";
import { projects } from "@/data/home";
import { ProjectArt } from "./previews";

const last = projects.length - 1;
// Leave extra room after the final selection so wheel momentum doesn't push it off screen.
const leadIn = 0.25;
const intervals = last + leadIn + 1.5;
const number = (i: number) => String(i + 1).padStart(2, "0");

export function Work() {
  const [active, setActive] = useState(0);
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const steps = useRef<{ start: number; distance: number } | null>(null);

  useLayoutEffect(() => {
    const host = track.current!;
    const panel = stage.current!;
    const motion = matchMedia("(prefers-reduced-motion: no-preference)");

    function followScroll() {
      if (!steps.current) return;
      const { start, distance } = steps.current;
      const index = Math.round((window.scrollY - start) / distance);
      setActive(Math.max(0, Math.min(last, index)));
    }

    function measure() {
      // Short screens keep the controls and let the whole card scroll naturally.
      const top = parseFloat(getComputedStyle(panel).top);
      const canPin = motion.matches && panel.offsetHeight + top <= window.innerHeight + 1;
      const changed = canPin !== host.classList.contains("project-pinned");
      host.classList.toggle("project-pinned", canPin);
      const distance = (host.offsetHeight - panel.offsetHeight) / intervals;
      steps.current = canPin ? {
        start: host.getBoundingClientRect().top + window.scrollY - top + leadIn * distance,
        distance,
      } : null;
      followScroll();
      if (changed) ScrollTrigger.refresh();
    }

    const observer = new ResizeObserver(measure);
    observer.observe(panel);
    observer.observe(document.body);
    motion.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", followScroll, { passive: true });
    measure();
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", followScroll);
    };
  }, []);

  function select(index: number) {
    const next = (index + projects.length) % projects.length;
    if (steps.current) {
      const { start, distance } = steps.current;
      const target = start + next * distance;
      const lenis = Lenis.get(document.documentElement);
      if (lenis) lenis.scrollTo(target, { immediate: true });
      else window.scrollTo({ top: target, behavior: "instant" });
    } else if (stage.current && stage.current.getBoundingClientRect().top < parseFloat(getComputedStyle(stage.current).top) - 1) {
      // The project picker can sit below the fold on shorter screens.
      track.current?.scrollIntoView({ block: "start", behavior: "instant" });
    }
    setActive(next);
  }

  return (
    <section id="work" ref={track} aria-labelledby="work-h" style={{ ["--intervals" as string]: intervals }}>
      <div className="project-stage" ref={stage}>
        <div
          className="project-inner"
          onKeyDown={(event) => {
            if (event.target instanceof HTMLSelectElement || event.altKey || event.metaKey || event.ctrlKey) return;
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              select(active + (event.key === "ArrowLeft" ? -1 : 1));
            }
          }}
        >
          <header className="project-heading">
            <h2 id="work-h">Projects<span aria-hidden="true">.</span></h2>
            <div className="project-arrows">
              <span className="project-hint">Scroll to browse ↓</span>
              <span className="mono" aria-live="polite">
                <span className="sr">{projects[active].name} </span>
                {number(active)} / {number(last)}
              </span>
              <button className="btn" aria-label="Previous project" onClick={() => select(active - 1)}>←</button>
              <button className="btn" aria-label="Next project" onClick={() => select(active + 1)}>→</button>
            </div>
          </header>
          <div
            className="project-deck"
            onTouchStart={({ touches }) => {
              touch.current = touches.length === 1 ? { x: touches[0].clientX, y: touches[0].clientY } : null;
            }}
            onTouchCancel={() => { touch.current = null; }}
            onTouchEnd={({ changedTouches, currentTarget }) => {
              if (!touch.current) return;
              const dx = changedTouches[0].clientX - touch.current.x;
              const dy = changedTouches[0].clientY - touch.current.y;
              touch.current = null;
              if (Math.abs(dx) > currentTarget.clientWidth * 0.12 && Math.abs(dx) > 1.5 * Math.abs(dy)) select(active - Math.sign(dx));
            }}
          >
            {projects.map((project, i) => {
              const offset = i - active;
              return (
                <article
                  key={project.id}
                  className="project-sheet"
                  inert={offset !== 0}
                  data-position={offset === 0 ? "current" : offset < 0 ? "past" : "future"}
                  style={{ ["--accent" as string]: project.bar, opacity: Math.abs(offset) > 1 ? 0 : 1 }}
                >
                  <ProjectArt id={project.id} />
                  <div className="project-brief">
                    <div className="project-kicker mono">{project.typeLabel} · {project.team}</div>
                    <h3>{project.name}</h3>
                    <p className="project-purpose">{project.desc}</p>
                    <p><strong>{project.id === "wayfarer" ? "Approach" : "My part"}</strong> {project.build}</p>
                    <p><strong>{project.id === "deskaway" ? "Status" : "Result"}</strong> {project.result}</p>
                    <ul aria-label="Technology stack">
                      {project.stack.map((tool) => <li className="mono" key={tool}>{tool}</li>)}
                    </ul>
                    <div className="project-actions">
                      <Link className="btn project-link" href={`/work/${project.id}`} aria-label={`Read the ${project.name} case study`}>
                        Read case study <span aria-hidden="true">↗</span>
                      </Link>
                      {demos[project.id] && (
                        <a href={demos[project.id]} target="_blank" rel="noopener" aria-label={`Watch the ${project.name} demo`}>
                          Demo <span aria-hidden="true">↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="project-index" role="group" aria-label="Choose a project">
            {projects.map((p, i) => (
              <button key={p.id} aria-pressed={i === active} onClick={() => select(i)}>
                {p.name}
              </button>
            ))}
          </div>
          <div className="project-shortcuts">
            <select aria-label="Choose a project" value={active} onChange={(event) => select(Number(event.target.value))}>
              {projects.map((p, i) => <option key={p.id} value={i}>{number(i)} · {p.name}</option>)}
            </select>
            <a href="#achievements">Skip projects ↓</a>
          </div>
        </div>
      </div>
    </section>
  );
}
