import Link from "next/link";
import type { CSSProperties } from "react";
import { demos } from "@/data/demos";
import { projects, type Project } from "@/data/projects";
import { ProjectArt } from "@/components/home/previews";
import { highlight } from "./highlight";
import { ProjectPicker } from "./project-picker";

type StudyProps = { p: Project; prev: Project; next: Project };

function ProjectNav({ p, prev, next }: StudyProps) {
  return (
    <nav className="study-nav" aria-label="Project navigation">
      <Link href="/#work">← Projects</Link>
      <ProjectPicker key={p.id}>
        {projects.map(project => (
          <Link key={project.id} href={`/work/${project.id}`} aria-current={project.id === p.id ? "page" : undefined}>
            <span className="mono">{project.num}</span> {project.name}
          </Link>
        ))}
      </ProjectPicker>
      <span className="mono">{p.num} / {projects.length}</span>
      <Link href={`/work/${prev.id}`} aria-label={`Previous project, ${prev.name}`}>←</Link>
      <Link href={`/work/${next.id}`} aria-label={`Next project, ${next.name}`}>→</Link>
    </nav>
  );
}

export function CaseStudy({ p, prev, next }: StudyProps) {
  const demo = demos[p.id];
  const team = p.id === "wayfarer";
  return (
    <article className="study sec" style={{ "--study-color": p.accent } as CSSProperties}>
      <ProjectNav p={p} prev={prev} next={next} />
      <header className="study-hero">
        <div>
          <div className="mono study-meta">{p.typeLabel} · {p.when}</div>
          <h1>{p.name}</h1>
          <p className="study-lead">{p.oneliner}</p>
          <p className="study-role"><strong>{team ? "Our approach" : "My contribution"}</strong> {p.role}</p>
          <div className="study-links">
            {demo && <a href={demo} target="_blank" rel="noopener">▶ Watch demo ↗</a>}
            <a href={p.srcHref} target="_blank" rel="noopener">View on GitHub ↗</a>
          </div>
        </div>
        <aside>
          <ProjectArt id={p.id} />
          <div>
            <strong className="mono">{p.id === "deskaway" ? "Build status" : "Outcome"}</strong>
            <p>{p.result}</p>
          </div>
        </aside>
      </header>
      <div className="study-facts">
        <p><strong>Team</strong>{p.team === "Just me" ? "Solo project" : p.team}</p>
        <p><strong>Built with</strong>{p.stack.join(" · ")}</p>
      </div>
      <section className="study-flow">
        <h2>{p.id === "deskaway" ? "Planned workflow" : "How it works"}</h2>
        <ol>
          {p.steps.map(([title, text], i) => (
            <li key={title}>
              <span className="mono">0{i + 1}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <div className="study-notes">
        <details>
          <summary>Engineering decisions</summary>
          {p.decisions.map(({ choice, over, trade }) => (
            <div key={choice}>
              <h3>{choice}</h3>
              <p>{trade}</p>
              <small>Alternative considered · {over}</small>
            </div>
          ))}
        </details>
        <details>
          <summary>Code sample</summary>
          <p>{p.codeNote}</p>
          <pre tabIndex={0} aria-label={p.codeFile}><code>{p.code.map((line, i) => (
            <span key={i}>{highlight(line, p.lang).map(({ t, s }, j) => <span key={j} style={s}>{t}</span>)}{"\n"}</span>
          ))}</code></pre>
          <small className="mono">{p.codeFile}</small>
        </details>
      </div>
      <nav className="study-end" aria-label="More projects">
        <Link href={`/work/${prev.id}`}><small>← Previous</small>{prev.name}</Link>
        <Link href={`/work/${next.id}`}><small>Next →</small>{next.name}</Link>
      </nav>
    </article>
  );
}
