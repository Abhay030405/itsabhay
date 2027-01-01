"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";
import { projectSlugs } from "@/data/profile";
import "@/styles/boot.css";

/** Total time from navigation start until the loader starts leaving. */
const BOOT_MS = 2000;
/** How long the exit wipe takes before the loader is removed (matches boot.css). */
const EXIT_MS = 1200;
/** How long the page-entrance classes stay on <html> (matches the longest delay in boot.css). */
const ENTER_MS = 2400;

const lines = [
  ["$", "./boot.sh --theme=sticker-terminal"],
  ["ok", `mounting ~/work · ${projectSlugs.length} case studies`],
  ["ok", "loading achievements"],
  ["ok", "peeling stickers…"],
] as const;

/**
 * Full-screen boot screen shown on every full page load (not on in-app navigation).
 * It is server-rendered, and the progress bar and counter are pure CSS, so it is visible
 * and animating from the first paint, before JavaScript runs. Once hydrated, it waits until
 * BOOT_MS after navigation start, then wipes away and the page plays its entrance.
 */
export function BootLoader() {
  const [phase, setPhase] = useState<"boot" | "out" | "done">("boot");

  useEffect(() => {
    const root = document.documentElement;
    Lenis.get(root)?.stop();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers: number[] = [];
    timers.push(
      window.setTimeout(() => {
        setPhase("out");
        root.classList.remove("is-booting");
        root.classList.add("is-entering");
        Lenis.get(root)?.start();
        timers.push(window.setTimeout(() => setPhase("done"), reduce ? 0 : EXIT_MS));
        timers.push(window.setTimeout(() => root.classList.remove("is-entering"), ENTER_MS));
      }, Math.max(0, BOOT_MS - performance.now())),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  if (phase === "done") return null;

  return (
    <div className={`boot${phase === "out" ? " boot--out" : ""}`} aria-hidden="true">
      <div className="boot-panel boot-panel--cobalt" />
      <div className="boot-panel boot-panel--pink" />
      <div className="boot-panel boot-panel--sun" />
      <div className="boot-panel boot-panel--paper">
        <span className="boot-stk boot-stk--1">TypeScript ♥</span>
        <span className="boot-stk boot-stk--2">● open to work</span>
        <span className="boot-stk boot-stk--3">
          <b>6</b>
          <small>YRS OF CODE</small>
        </span>
        <span className="boot-stk boot-stk--4">:)</span>

        <div className="boot-center">
          <span className="boot-logo mono">
            <i />
            abhay.si
          </span>
          <div className="win boot-win">
            <div className="bar" style={{ background: "#FFD23F" }}>
              <span className="dot" style={{ background: "#FF7AB6" }} />
              <span className="dot" style={{ background: "#fff" }} />
              <span className="dot" style={{ background: "#7CE0B3" }} />
              <span className="boot-title mono">~/abhay.si — boot.sh</span>
            </div>
            <div className="boot-body mono">
              {lines.map(([tag, text], i) => (
                <div key={text} className="boot-line" style={{ animationDelay: `${0.2 + i * 0.3}s` }}>
                  {tag === "$" ? (
                    <>
                      <b style={{ color: "#2F47D9" }}>abhay@os</b> ~ % {text}
                    </>
                  ) : (
                    <>
                      <span className="boot-ok">[ ok ]</span> {text}
                    </>
                  )}
                </div>
              ))}
              <div className="boot-progress">
                <div className="boot-track">
                  <div className="boot-fill" />
                </div>
                <span className="boot-pct" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
