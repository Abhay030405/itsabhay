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
      <span className="tag">{"// 03 — campus life"}</span>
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

function PlatformMark({ name }: { name: typeof platforms[number][0] }) {
  const marks = {
    LeetCode: <path d="M17 2 5 14q-2 2 0 4l3 3q2 2 5 0l4-4M9 10q3-3 6-1l2 2m-5 3h9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />,
    GitHub: <path d="M12 1a11 11 0 0 0-3.5 21.4c.5.2.7-.2.7-.5v-2c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.6 1.2 3.3.9.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.2-5.1-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.4.1-3 0 0 .9-.3 3.1 1.1a11 11 0 0 1 5.6 0C17 5 18 5.3 18 5.3c.6 1.6.2 2.7.1 3 .7.8 1.1 1.8 1.1 3 0 4.3-2.6 5.2-5.1 5.5.4.4.7 1 .7 2.1v3c0 .3.2.7.7.5A11 11 0 0 0 12 1Z" />,
    Codeforces: <path d="M1 8h6v13H1zM9 3h6v18H9zM17 11h6v10h-6z" />,
    Kaggle: <path d="M5 1h3.5v12L15 6.5h4.7l-7.5 7.4L20 23h-4.6l-6-6.9-.9.9v6H5Z" />,
  };
  return <svg aria-hidden="true" className="platform-mark" viewBox="0 0 24 24" fill="currentColor">{marks[name]}</svg>;
}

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
                <PlatformMark name={name} />
                <strong>{name}</strong>
                <span className="mono">@{url.split("/").filter(Boolean).at(-1)}</span>
                <span className="profile-arrow" aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
