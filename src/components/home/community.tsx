import { clubRoles } from "@/data/home";
import { profile } from "@/data/profile";

function ClubBadge({ coding }: { coding: boolean }) {
  return (
    <svg className="club-badge" viewBox="0 0 100 100" aria-hidden="true" fill="white" stroke="#121212" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
      <circle cx="50" cy="50" r="47" fill={coding ? "#7ce0b3" : "#ffd23f"} />
      {coding ? (
        <>
          <rect x="17" y="24" width="66" height="52" rx="7" />
          <path d="M17 37h66M26 31h1m7 0h1" />
          <path d="m37 49-9 8 9 8m26-16 9 8-9 8M54 46l-8 22" stroke="#2f47d9" />
        </>
      ) : (
        <>
          <path d="M45 42h29q8 0 8 8v16q0 8-8 8v9L61 74H45q-8 0-8-8V50q0-8 8-8Z" fill="#ff7ab6" />
          <path d="M26 24h31q9 0 9 9v18q0 9-9 9H40L26 71V60q-9 0-9-9V33q0-9 9-9Z" />
          <path d="M30 41h1m10 0h1m10 0h1" strokeWidth="6" />
        </>
      )}
    </svg>
  );
}

export function Responsibilities() {
  return (
    <section className="sec clubs" id="responsibilities" aria-labelledby="clubs-h">
      <span className="tag">{"// 05 — campus life"}</span>
      <h2 id="clubs-h">Positions of <span>Responsibility</span></h2>
      <div className="club-grid">
        {clubRoles.map(({ name, points }, i) => (
          <article key={name}>
            <header>
              <ClubBadge coding={i === 1} />
              <div>
                <span className="mono">Lead</span>
                <h3>{name}</h3>
              </div>
            </header>
            <ul>{points.map(point => <li key={point}>{point}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}

const platforms = [
  ["LeetCode", profile.links.leetcode],
  ["GitHub", profile.links.github],
  ["Codeforces", profile.links.codeforces],
  ["Kaggle", profile.links.kaggle],
] as const;

export function CodingProfiles() {
  return (
    <section id="profiles" aria-labelledby="profiles-h">
      <div className="sec profile-strip">
        <header>
          <span className="mono">{"// 06 — links"}</span>
          <h2 id="profiles-h">Coding profiles</h2>
        </header>
        <ul>
          {platforms.map(([name, url]) => (
            <li key={name}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                <strong>{name}</strong>
                <span className="mono">@{url.split("/").filter(Boolean).at(-1)}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
