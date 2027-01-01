import { Reveal } from "@/components/reveal";

const roles = [
  {
    name: "EmployLabs",
    role: "Software Engineer Intern",
    date: "Mar – Jul 2026 · Remote",
    color: "#ffd23f",
    points: [
      "I built a multi-agent HR copilot in Python. It uses the Anthropic API to interpret requests, choose from 10 asynchronous tools and remember the conversation. Regex rules catch common requests the model misses.",
      "I gave Zia, the voice recruiter, a memory of past calls using Qdrant vector search. I tracked how far each conversation had progressed and adjusted the mix of Hindi and English for each candidate.",
      "I tested the interview scorer with 15 simulated candidates whose expected results I knew. The scorer was 97% consistent across repeated runs.",
      "I built a three-stage check to separate pay expectations, communication and job skills. In two of six tests, one factor influenced a score it shouldn’t have.",
    ],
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
    points: [
      "I built a live price calculator for custom prints. Changing the quantity, print options or delivery speed updates the total before checkout.",
      "I added a guest cart and a quote request for bulk orders. Each quote gets a reference number the shop can use to follow up.",
      "For Carrership, I worked on both sides of hiring. Candidates can find jobs and track applications, while employers can post openings and review applicants.",
    ],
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
    points: [
      "I built APIs for planning sales routes, recording visits and taking orders. Reps keep their existing schedules until a manager approves a change.",
      "I worked on Kiki, the AI assistant that turns a rep’s voice note into a visit report. If a detail is missing or unclear, the rep can check the draft and fill in the gaps.",
      "I also worked on client Q&A. Reps can ask questions during a visit, and Kiki answers from that client’s documents or says when it can’t find the answer.",
    ],
    tools: ["TypeScript", "Hono", "MongoDB", "OpenAI"],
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
        <div className="experience-list">
          {roles.map(({ name, role, date, color, points, tools, icon }) => (
            <article className="experience-entry" key={name}>
              <header style={{ background: color }}>
                <svg aria-hidden="true" viewBox="0 0 72 72" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
                  {icon}
                </svg>
                <div>
                  <h3>{name}</h3>
                  <p>{role}</p>
                </div>
                {date && <span className="mono">{date}</span>}
              </header>
              <ul className="experience-points">
                {points.map(point => <li key={point}>{point}</li>)}
              </ul>
              <ul className="experience-tools mono" aria-label="Technologies">
                {tools.map(tool => <li key={tool}>{tool}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
