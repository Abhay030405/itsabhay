"use client";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal } from "@/components/reveal";

const roles = [
  {
    name: "EmployLabs",
    role: "Software Engineer Intern",
    date: "Mar – Jul 2026 · Remote",
    color: "#ffd23f",
    summary: "Built a recruiting assistant that uses past conversations to tailor follow-up calls to each candidate.",
    detail: "I tested the interview scorer with 15 simulated candidates. Across repeated runs, the scores were consistent 97% of the time.",
    tools: ["Python", "Anthropic API", "Qdrant"],
    icon: (
      <>
        <path fill="white" d="M13 11h47q8 0 8 8v29q0 8-8 8H39L23 69V56H13q-8 0-8-8V19q0-8 8-8Z" />
        <path d="M17 31v6m9-13v20m10-26v31m10-22v14m10-10v6" strokeWidth="5" />
      </>
    ),
  },
  {
    name: "PrintDigiworld",
    role: "Freelance Backend Developer",
    color: "#ff92c6",
    summary: "Created a live price calculator and checkout for custom prints. Customers see the total change as they adjust quantities, print options or delivery speed.",
    detail: "I added a guest cart and a separate quote flow for bulk orders. Each request gets a reference number so the shop can follow up.",
    tools: ["PHP", "Laravel", "MySQL"],
    icon: (
      <>
        <path fill="white" d="M17 25V5h39v20" />
        <rect x="5" y="20" width="62" height="34" rx="7" fill="#fffcf2" />
        <path d="M14 41h44" />
        <path fill="white" d="M18 41h36l4 25H14Z" />
        <path d="M26 50h19m-20 7h13" />
        <circle cx="55" cy="30" r="4" fill="#7ce0b3" />
      </>
    ),
  },
  {
    name: "FieldHawk",
    role: "Freelance Backend Developer",
    color: "#7ce0b3",
    summary: "Developed APIs that let sales reps plan routes, log customer visits and record orders at each stop.",
    detail: "I worked on the approval flow for route changes. Reps keep their current schedule until a manager approves the new one. When leave is approved, only affected visits need a new date.",
    tools: ["TypeScript", "Hono", "MongoDB"],
    icon: (
      <>
        <path fill="white" d="m5 24 19-7 23 8 20-6v40l-20 7-23-8-19 7Z" />
        <path d="M24 18v40m23-33v40" />
        <path d="M13 51q5-21 21-10t22 6" strokeDasharray="3 6" />
        <path fill="#ff7ab6" d="M63 19q0 9-16 26Q31 28 31 19a16 16 0 1 1 32 0Z" />
        <circle cx="47" cy="19" r="5" fill="white" />
      </>
    ),
  },
];

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-h" className="experience">
      <div className="sec">
        <Reveal className="experience-heading">
          <h2 id="experience-h">Experience</h2>
          <a className="chip" href="/resume.pdf" target="_blank" rel="noopener">
            View resume <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
        <Reveal stagger className="experience-list">
          {roles.map(({ name, role, date, color, summary, detail, tools, icon }) => (
            <details key={name} data-reveal className="experience-ticket" onToggle={() => ScrollTrigger.refresh()}>
              <summary>
                <span className="ticket-stub" style={{ background: color }} aria-hidden="true">
                  <svg viewBox="0 0 72 72" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
                    {icon}
                  </svg>
                </span>
                <span className="ticket-role">
                  <strong>{name}</strong>
                  <span>{role}</span>
                  {date && <span className="mono">{date}</span>}
                </span>
                <span className="ticket-summary">{summary}</span>
                <span className="ticket-toggle" aria-hidden="true" />
              </summary>
              <div className="ticket-detail">
                <p>{detail}</p>
                <ul aria-label="Technologies">
                  {tools.map((tool) => <li className="mono" key={tool}>{tool}</li>)}
                </ul>
              </div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
