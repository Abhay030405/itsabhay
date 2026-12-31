"use client";

import { useState } from "react";
import { Win } from "@/components/win";
import { ascii, chips, lineStyle, termOut, type Command } from "@/data/home";
import { profile } from "@/data/profile";
import { useCopy } from "@/hooks/use-copy";
import { AsciiWord } from "./ascii-word";
import { ComputerSticker } from "./computer-sticker";
import { CopyIcon } from "./ui";

function Terminal() {
  const [command, setCommand] = useState<Command>("help");

  return (
    <details className="hero-terminal mono">
      <summary>Interactive terminal</summary>
      <AsciiWord lines={ascii} style={{ fontSize: "min(2vw, 0.75rem)", marginBlock: "1.5rem" }} />
      <div className="flex flex-wrap gap-3">
        {chips.map(({ cmd, bg, fg, rot }) => (
          <button
            key={cmd}
            type="button"
            className="chip"
            style={{ background: bg, color: fg, transform: `rotate(${rot}deg)` }}
            onClick={() => setCommand(cmd)}
          >
            $ {cmd}
          </button>
        ))}
      </div>
      <div className="mt-5 leading-relaxed" aria-live="polite">
        {command !== "clear" && termOut[command].map(([kind, text], i) => (
          <div key={i} style={{ ...lineStyle[kind], whiteSpace: "pre-wrap", maxWidth: "100%" }}>
            {text}
          </div>
        ))}
        <b className="text-cobalt">abhay@os</b> ~ % <span className="caret" />
      </div>
    </details>
  );
}

export function Hero() {
  const { copied, copy } = useCopy();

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
          <p className="hero-status">
            <span className="pulse" aria-hidden="true" />
            {profile.statusLong}
          </p>
          <div className="hero-identity">
            <h1 id="hero-name">{profile.firstName} <span>{profile.lastName}</span></h1>
            <ComputerSticker />
          </div>
          <p className="hero-role">{profile.role}</p>
          <p className="hero-summary">
            I build AI agents that control devices by voice, test websites, and write code for review.
          </p>
          <div className="hero-actions">
            <a className="btn" href="#work">View projects <span aria-hidden="true">↓</span></a>
            <a className="btn" href={`mailto:${profile.email}`}>Email me</a>
            <button className="btn" type="button" onClick={() => copy("hero")}>
              <CopyIcon />
              <span aria-live="polite">{copied === "hero" ? "Copied!" : "Copy email"}</span>
            </button>
          </div>
          <Terminal />
        </Win>
      </div>
    </section>
  );
}
