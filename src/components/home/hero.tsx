import { Win } from "@/components/win";
import { profile } from "@/data/profile";
import { AsciiName } from "./ascii-word";
import { ComputerSticker } from "./computer-sticker";

const starPoints = Array.from({ length: 28 }, (_, i) => {
  const angle = (i * Math.PI) / 14;
  const radius = i % 2 ? 38 : 49;
  return [50 + radius * Math.sin(angle), 50 - radius * Math.cos(angle)].join(",");
}).join(" ");

function SkillStickers() {
  return (
    <ul className="hero-skills" aria-label="Skills">
      <li className="skill-python">Python</li>
      <li className="skill-mcp">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <polygon points={starPoints} fill="#ff7ab6" stroke="#121212" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
        MCP
      </li>
      <li className="skill-fastapi">
        <svg viewBox="0 0 20 24" aria-hidden="true">
          <path d="M12 1 2 14h7l-1 9 10-13h-7Z" fill="currentColor" stroke="currentColor" strokeLinejoin="round" />
        </svg>
        FastAPI
      </li>
    </ul>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-name" className="sec hero-intro">
      <div className="stage enter enter-1">
        <Win
          title={profile.location}
          bar="#2F47D9"
          barText="#fff"
          dots={["#FF7AB6", "#FFD23F", "#7CE0B3"]}
          bodyClassName="hero-body"
        >
          <div className="hero-prompt mono" aria-hidden="true">
            <b className="text-cobalt">abhay@os</b> ~ % whoami <span className="caret" />
          </div>
          <h1 id="hero-name">
            <span className="sr">{profile.name}</span>
            <AsciiName />
          </h1>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-status">
            <span className="pulse" aria-hidden="true" />
            {profile.statusLong}
          </p>
          <div className="hero-actions">
            <a className="chip" href="#work"><span aria-hidden="true">$</span> View projects</a>
            <a className="chip" href="/resume.pdf" target="_blank" rel="noopener"><span aria-hidden="true">$</span> View resume</a>
            <a className="chip" href="#contact"><span aria-hidden="true">$</span> Contact me</a>
          </div>
          <p className="hero-summary">
            I build AI agents that control devices by voice, test websites, and write code for review.
          </p>
          <ComputerSticker />
        </Win>
        <SkillStickers />
      </div>
    </section>
  );
}
