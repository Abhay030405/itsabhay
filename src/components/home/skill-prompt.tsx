"use client";

import { useEffect, useRef } from "react";

const results = [
  "Built six email agents with LangGraph.",
  "Connected Moon to VS Code tools via MCP.",
  "Built a RAG agent that checks citations.",
];

export function SkillPrompt() {
  const output = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = output.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number;

    function start() {
      window.clearTimeout(timer);
      let index = 0;
      let count = results[0].length;
      let deleting = true;
      node.textContent = results[0];
      if (reduced.matches) return;

      function tick() {
        count += deleting ? -1 : 1;
        node.textContent = results[index].slice(0, count);
        if (count === 0) {
          index = (index + 1) % results.length;
          deleting = false;
        } else if (count === results[index].length) {
          deleting = true;
          timer = window.setTimeout(tick, 2200);
          return;
        }
        timer = window.setTimeout(tick, deleting ? 30 : 65);
      }

      timer = window.setTimeout(tick, 3200);
    }

    start();
    reduced.addEventListener("change", start);
    return () => {
      window.clearTimeout(timer);
      reduced.removeEventListener("change", start);
    };
  }, []);

  return (
    <div className="hero-prompt mono">
      <span className="sr">{results.join(" ")}</span>
      <span aria-hidden="true"><b className="text-cobalt">abhay@os</b> ~ $</span>
      <span className="hero-typing" aria-hidden="true">
        {results.map((skill) => <span key={skill} className="invisible">{skill}<span className="caret" /></span>)}
        <span><span ref={output}>{results[0]}</span><span className="caret" /></span>
      </span>
    </div>
  );
}
