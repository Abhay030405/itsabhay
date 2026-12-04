"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { Win } from "@/components/win";
import { AsciiWord } from "./ascii-word";
import { useCopy } from "@/hooks/use-copy";
import {
  INITIAL_SEED,
  ascii,
  burstPts,
  burstShadow,
  chips,
  desktopStickers,
  lineStyle,
  lineStyleMobile,
  mobileStickers,
  seedLabel,
  termOut,
  termOutMobile,
  type Command,
} from "@/data/home";
import { Bar, CopyIcon, HeartIcon, ShuffleIcon, Smiley, StarIcon, tilt } from "./ui";

type Cmd = Exclude<Command, "clear">;

const prompt = <span style={{ color: "#2F47D9", fontWeight: 700 }}>abhay@os</span>;
const statBox = (bg: string, color?: string): CSSProperties => ({ background: bg, color, border: "0.1563rem solid #121212", borderRadius: "0.875rem", padding: "0.875rem" });
const statNum: CSSProperties = { display: "block", fontSize: "2.375rem", letterSpacing: "-.04em", lineHeight: 1.1 };
const statBoxM = (bg: string, color?: string): CSSProperties => ({ background: bg, color, border: "0.1563rem solid #121212", borderRadius: "0.75rem", padding: "0.75rem" });
const statNumM: CSSProperties = { display: "block", fontSize: "2rem", letterSpacing: "-.04em", lineHeight: 1.1 };
const hl = (bg: string, pad = "0.0625rem 0.375rem"): CSSProperties => ({ background: bg, padding: pad, borderRadius: "0.25rem" });

export function Hero() {
  const [history, setHistory] = useState<Cmd[]>(["whoami"]);
  const [seed, setSeed] = useState(INITIAL_SEED);
  const [shuffles, setShuffles] = useState(0);
  const { copied, copy } = useCopy();

  const st = useMemo(() => desktopStickers(seed), [seed]);
  const stM = useMemo(() => mobileStickers(seed), [seed]);

  const run = (c: Command) => {
    if (c === "clear") return setHistory([]);
    setHistory((h) => h.concat([c]).slice(-6));
  };
  const shuffle = () => {
    setSeed((s) => s + 1 + Math.floor(Math.random() * 997));
    setShuffles((n) => n + 1);
  };

  const chipButtons = chips.map((c) => (
    <button key={c.cmd} className="chip" type="button" onClick={() => run(c.cmd)} style={{ background: c.bg, color: c.fg, transform: `rotate(${c.rot}deg)` }}>
      $ {c.cmd}
    </button>
  ));

  return (
    <>
      {/* ───────── desktop (Main.dc.html) ───────── */}
      <section aria-label="Intro" className="sec hidden lg:block" style={{ paddingTop: "6rem", paddingBottom: "10rem" }}>
        <div className="mono enter enter-0" style={{ display: "flex", justifyContent: "space-between", gap: "1.5rem", flexWrap: "wrap", fontSize: "0.8125rem", color: "#4A4A4A" }}>
          <span>Last login: Fri Dec 4 10:00:00 on ttys001 — Bengaluru, IN</span>
          <span>session 06y · pid 2019 · utf-8</span>
        </div>

        <div className="stage" style={{ position: "relative", padding: "9.375rem 6rem 10.625rem" }}>
          <div style={{ display: "flex", gap: "3rem", flexWrap: "wrap", alignItems: "flex-start", position: "relative", zIndex: 2 }}>
            <Win
              className="enter enter-1"
              title="~/abhay — zsh — 120×40"
              bar="#2F47D9"
              barText="#fff"
              dots={["#FF7AB6", "#FFD23F", "#7CE0B3"]}
              barRight={<span>⌘1</span>}
              style={{ flex: "1 1 43.75rem", minWidth: 0, boxShadow: "0.625rem 0.625rem 0 #121212" }}
              bodyStyle={{ padding: "2.5rem 2.75rem 2.25rem" }}
            >
              <div className="mono" style={{ fontSize: "0.9375rem" }}>
                {prompt} <b>~</b> % figlet -f block &quot;abhay&quot;
              </div>
              <h1 style={{ margin: "1.75rem 0 1.75rem", fontWeight: 700 }}>
                <span className="sr">Abhay Agarwal — Full-stack Software Engineer</span>
                <AsciiWord lines={ascii} style={{ fontSize: "clamp(0.625rem,1.7vw,1.5rem)", color: "#121212" }} />
              </h1>
              <p style={{ margin: 0, fontSize: "clamp(1.75rem,2.6vw,2.5rem)", lineHeight: 1.15, fontWeight: 700, letterSpacing: "-.025em", maxWidth: "24ch" }}>
                I design and build fast, reliable web products —{" "}
                <span style={{ background: "#FFD23F", padding: "0 .12em", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}>from database schema to the last pixel.</span>
              </p>
              <div className="mono" style={{ display: "flex", gap: "0.75rem 1.75rem", flexWrap: "wrap", marginTop: "1.875rem", fontSize: "0.875rem" }}>
                <span>
                  <b style={hl("#7CE0B3")}>role</b> Full-stack Software Engineer
                </span>
                <span>
                  <b style={hl("#FF7AB6")}>loc</b> Bengaluru, India
                </span>
                <span>
                  <b style={hl("#FFD23F")}>tz</b> IST · UTC+5:30
                </span>
              </div>
              <div
                aria-live="polite"
                className="mono"
                style={{ marginTop: "1.75rem", paddingTop: "0.75rem", borderTop: "0.1875rem dashed #121212", height: "18.125rem", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end", fontSize: "0.875rem", lineHeight: 1.7 }}
              >
                {history.slice(-3).map((cmd, hi) => (
                  <div key={`${history.length}-${hi}`} style={{ marginTop: "0.75rem" }}>
                    <div>
                      {prompt} <b>~</b> % {cmd}
                    </div>
                    {termOut[cmd].map(([k, t], i) => (
                      <div key={i} style={lineStyle[k]}>
                        {t}
                      </div>
                    ))}
                  </div>
                ))}
                <div style={{ marginTop: "0.75rem" }}>
                  {prompt} <b>~</b> % <span className="caret" />
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.5rem" }}>
                <span className="mono" style={{ fontSize: "0.8125rem", fontWeight: 700, marginRight: "0.25rem" }}>
                  run →
                </span>
                {chipButtons}
              </div>
            </Win>

            <div style={{ flex: "1 1 20rem", minWidth: 0, display: "flex", flexDirection: "column", gap: "3rem" }}>
              <Win title="sysinfo" bar="#FFD23F" dots={["#FF7AB6", "#fff", "#7CE0B3"]} className="lift enter enter-2" style={tilt(1.4)} bodyStyle={{ padding: "1.5rem" }}>
                <div className="mono" style={{ fontSize: "0.8125rem", marginBottom: "1rem" }}>
                  <b style={{ color: "#2F47D9" }}>abhay</b>@<b style={{ color: "#2F47D9" }}>bengaluru</b>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.875rem" }}>
                  <div style={statBox("#7CE0B3")}>
                    <div className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700 }}>UPTIME</div>
                    <b style={statNum}>6 yrs</b>
                  </div>
                  <div style={statBox("#FF7AB6")}>
                    <div className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700 }}>SHIPPED</div>
                    <b style={statNum}>40+</b>
                  </div>
                  <div style={statBox("#fff")}>
                    <div className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700 }}>COMMITS · 2026</div>
                    <b style={statNum}>1,284</b>
                  </div>
                  <div style={statBox("#2F47D9", "#fff")}>
                    <div className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700 }}>STARS</div>
                    <b style={statNum}>4.8k</b>
                  </div>
                </div>
                <div className="mono" style={{ marginTop: "1.125rem", fontSize: "0.8125rem", lineHeight: 2 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "0.625rem" }}>
                    <span>cpu</span>
                    <b>TypeScript · Go · Python</b>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "0.625rem" }}>
                    <span>shell</span>
                    <b>zsh · neovim · tmux</b>
                  </div>
                </div>
              </Win>

              <div className="win lift enter enter-3" style={tilt(-1.2, { overflow: "visible" })}>
                <Bar bg="#FF7AB6" dots={["#FFD23F", "#fff", "#7CE0B3"]} title="tail -f status.log" style={{ borderRadius: "1.0625rem 1.0625rem 0 0" }} />
                <div className="mono" style={{ padding: "1.375rem 1.5rem 1.625rem", fontSize: "0.8438rem", lineHeight: 2.1 }}>
                  <div>
                    <b style={hl("#7CE0B3")}>[ ok ]</b> available for full-time roles
                  </div>
                  <div style={{ paddingLeft: "8ch" }}>
                    <b style={hl("#FFD23F")}>from Jan 2027</b>
                  </div>
                  <div>
                    <b>[ .. ]</b> SWE II @ Northwind Labs
                  </div>
                  <div>
                    <b>[ .. ]</b> maintaining patchwork ★ 4.8k
                  </div>
                  <div>
                    <b style={hl("#FF7AB6")}>[note]</b> replies within 24h, IST
                  </div>
                  <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1.25rem", position: "relative", lineHeight: 1.2 }}>
                    <a
                      className="btn"
                      href="#contact"
                      style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", minHeight: "2.875rem", padding: "0 1rem", background: "#2F47D9", color: "#fff", border: "0.1875rem solid #121212", borderRadius: "0.75rem", fontWeight: 700, boxShadow: "0.1875rem 0.1875rem 0 #121212" }}
                    >
                      ./contact
                    </a>
                    <button
                      className="btn"
                      type="button"
                      onClick={() => copy("hero")}
                      style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", minHeight: "2.875rem", padding: "0 1rem", background: "#fff", border: "0.1875rem solid #121212", borderRadius: "0.75rem", fontWeight: 700, fontSize: "0.8438rem", boxShadow: "0.1875rem 0.1875rem 0 #121212" }}
                    >
                      <CopyIcon />
                      pbcopy email
                    </button>
                    {copied === "hero" && (
                      <span className="toast" role="status" style={{ left: "7.5rem", top: "-2.875rem" }}>
                        Copied!
                      </span>
                    )}
                    <button
                      className="btn"
                      type="button"
                      onClick={shuffle}
                      style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", minHeight: "2.875rem", padding: "0 1rem", background: "#FFD23F", border: "0.1875rem solid #121212", borderRadius: "62.4375rem", font: "700 0.9375rem var(--font-sans)", boxShadow: "0.1875rem 0.1875rem 0 #121212" }}
                    >
                      <ShuffleIcon />
                      Shuffle stickers
                    </button>
                  </div>
                  <div style={{ fontSize: "0.75rem", marginTop: "0.75rem", lineHeight: 1.5 }}>
                    seed #{seedLabel(seed)} · re-stuck {shuffles}×
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="stk" style={{ ...st[0], "--i": 0 } as CSSProperties}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.625rem", background: "#7CE0B3", border: "0.1875rem solid #121212", borderRadius: "62.4375rem", padding: "0.75rem 1.25rem", fontWeight: 700, fontSize: "1.375rem", boxShadow: "0.3125rem 0.3125rem 0 #121212", whiteSpace: "nowrap" }}>
              <span style={{ width: "0.875rem", height: "0.875rem", borderRadius: "50%", background: "#121212" }} />
              Open to work
            </span>
          </div>
          <div className="stk" style={{ ...st[1], "--i": 1 } as CSSProperties}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.625rem", background: "#2F47D9", color: "#fff", border: "0.1875rem solid #121212", borderRadius: "1rem", padding: "0.75rem 1.125rem", fontWeight: 700, fontSize: "1.375rem", boxShadow: "0.3125rem 0.3125rem 0 #121212" }}>
              TypeScript
              <HeartIcon />
            </span>
          </div>
          <div className="stk" style={{ ...st[2], "--i": 2 } as CSSProperties}>
            <span style={{ width: "8.75rem", height: "8.75rem", borderRadius: "50%", background: "#FFD23F", border: "0.1875rem solid #121212", boxShadow: "0.3125rem 0.3125rem 0 #121212", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1 }}>
              <b style={{ fontSize: "3.5rem", letterSpacing: "-.04em" }}>6</b>
              <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700, marginTop: "0.25rem" }}>
                YRS OF CODE
              </span>
            </span>
          </div>
          <div className="stk" style={{ ...st[3], "--i": 3 } as CSSProperties}>
            <Smiley size={130} />
          </div>
          <div className="stk" style={{ ...st[4], "--i": 4 } as CSSProperties}>
            <div style={{ position: "relative", width: "10.625rem", height: "10.625rem" }}>
              <svg aria-hidden="true" width="10.625rem" height="10.625rem" viewBox="0 0 170 170" style={{ position: "absolute", inset: 0 }}>
                <polygon points={burstShadow} fill="#121212" />
                <polygon points={burstPts} fill="#FF7AB6" stroke="#121212" strokeWidth="3" strokeLinejoin="round" />
              </svg>
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1 }}>
                <b style={{ fontSize: "2.375rem", letterSpacing: "-.03em", display: "flex", alignItems: "center", gap: "0.1875rem" }}>
                  4.8k
                  <StarIcon size={24} />
                </b>
                <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700, marginTop: "0.25rem" }}>
                  OSS STARS
                </span>
              </div>
            </div>
          </div>
          <div className="stk" style={{ ...st[5], "--i": 5 } as CSSProperties}>
            <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#fff", border: "0.1875rem solid #121212", borderRadius: "0.75rem", padding: "0.625rem 0.875rem", fontSize: "0.875rem", fontWeight: 700, boxShadow: "0.25rem 0.25rem 0 #121212", whiteSpace: "nowrap" }}>
              <svg aria-hidden="true" width="1.125rem" height="1.125rem" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              BENGALURU · UTC+5:30
            </span>
          </div>
          <div className="stk" style={{ ...st[6], "--i": 6 } as CSSProperties}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#121212", color: "#FFD23F", border: "0.1875rem solid #121212", borderRadius: "0.875rem", padding: "0.625rem 1rem", fontWeight: 700, fontSize: "1.25rem", boxShadow: "0.3125rem 0.3125rem 0 #FF7AB6", whiteSpace: "nowrap" }}>
              40+ shipped
            </span>
          </div>
        </div>
      </section>

      {/* ───────── mobile (Mobile.dc.html) ───────── */}
      <section aria-label="Intro" className="m mx-auto w-full max-w-[45rem] lg:hidden" style={{ padding: "2.25rem 1rem 5.5rem" }}>
        <div className="mono enter enter-0" style={{ fontSize: "0.6875rem", color: "#4A4A4A", marginBottom: "1rem", padding: "0 0.25rem" }}>
          Last login: Fri Dec 4 10:00 on ttys001
        </div>

        <Win className="enter enter-1" title="~/abhay — zsh" bar="#2F47D9" barText="#fff" dots={["#FF7AB6", "#FFD23F", "#7CE0B3"]} style={{ boxShadow: "0.4375rem 0.4375rem 0 #121212" }} bodyStyle={{ padding: "1.375rem 1rem 1.375rem" }}>
          <div className="mono" style={{ fontSize: "0.75rem" }}>
            <b style={{ color: "#2F47D9" }}>abhay@os</b> <b>~</b> % figlet abhay
          </div>
          <h1 style={{ margin: "1.125rem 0", fontWeight: 700 }}>
            <span className="sr">Abhay Agarwal — Full-stack Software Engineer</span>
            <AsciiWord lines={ascii} style={{ fontSize: "0.7813rem", color: "#121212" }} />
          </h1>
          <p style={{ margin: 0, fontSize: "1.5625rem", lineHeight: 1.18, fontWeight: 700, letterSpacing: "-.025em" }}>
            I design and build fast, reliable web products —{" "}
            <span style={{ background: "#FFD23F", padding: "0 0.25rem", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}>from database schema to the last pixel.</span>
          </p>
          <div className="mono" style={{ marginTop: "1rem", fontSize: "0.75rem", lineHeight: 2 }}>
            <div>
              <b style={hl("#7CE0B3", "0.0625rem 0.3125rem")}>role</b> Full-stack Software Engineer
            </div>
            <div>
              <b style={hl("#FF7AB6", "0.0625rem 0.3125rem")}>loc</b> Bengaluru · IST (UTC+5:30)
            </div>
          </div>
          <div
            aria-live="polite"
            className="mono"
            style={{ height: "14.375rem", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end", fontSize: "0.6875rem", lineHeight: 1.65, marginTop: "1rem", paddingTop: "0.625rem", borderTop: "0.1875rem dashed #121212" }}
          >
            {history.slice(-2).map((cmd, hi) => (
              <div key={`${history.length}-${hi}`} style={{ marginTop: "0.5rem" }}>
                <div>
                  <b style={{ color: "#2F47D9" }}>~</b> % {cmd}
                </div>
                {termOutMobile[cmd].map(([k, t], i) => (
                  <div key={i} style={lineStyleMobile[k]}>
                    {t}
                  </div>
                ))}
              </div>
            ))}
            <div style={{ marginTop: "0.5rem" }}>
              <b style={{ color: "#2F47D9" }}>~</b> % <span className="caret" />
            </div>
          </div>
          <div style={{ display: "flex", gap: "0.625rem", flexWrap: "wrap", marginTop: "1.125rem" }}>{chipButtons}</div>
        </Win>

        <div style={{ position: "relative", height: "18.125rem", marginTop: "1.75rem" }}>
          <div className="mstk" style={{ ...stM[0], "--i": 0 } as CSSProperties}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#7CE0B3", border: "0.1875rem solid #121212", borderRadius: "62.4375rem", padding: "0.5625rem 0.9375rem", fontWeight: 700, fontSize: "1.0625rem", boxShadow: "0.25rem 0.25rem 0 #121212", whiteSpace: "nowrap" }}>
              <span style={{ width: "0.6875rem", height: "0.6875rem", borderRadius: "50%", background: "#121212" }} />
              Open to work
            </span>
          </div>
          <div className="mstk" style={{ ...stM[1], "--i": 1 } as CSSProperties}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", background: "#2F47D9", color: "#fff", border: "0.1875rem solid #121212", borderRadius: "0.875rem", padding: "0.5625rem 0.875rem", fontWeight: 700, fontSize: "1.0625rem", boxShadow: "0.25rem 0.25rem 0 #121212" }}>
              TypeScript
              <HeartIcon size={20} />
            </span>
          </div>
          <div className="mstk" style={{ ...stM[2], "--i": 2 } as CSSProperties}>
            <span style={{ width: "6.875rem", height: "6.875rem", borderRadius: "50%", background: "#FFD23F", border: "0.1875rem solid #121212", boxShadow: "0.25rem 0.25rem 0 #121212", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1 }}>
              <b style={{ fontSize: "2.75rem", letterSpacing: "-.04em" }}>6</b>
              <span className="mono" style={{ fontSize: "0.5625rem", fontWeight: 700, marginTop: "0.1875rem" }}>
                YRS OF CODE
              </span>
            </span>
          </div>
          <div className="mstk" style={{ ...stM[3], "--i": 3 } as CSSProperties}>
            <Smiley size={100} />
          </div>
          <div className="mstk" style={{ ...stM[4], "--i": 4 } as CSSProperties}>
            <div style={{ position: "relative", width: "8.125rem", height: "8.125rem" }}>
              <svg aria-hidden="true" width="8.125rem" height="8.125rem" viewBox="0 0 170 170" style={{ position: "absolute", inset: 0 }}>
                <polygon points={burstShadow} fill="#121212" />
                <polygon points={burstPts} fill="#FF7AB6" stroke="#121212" strokeWidth="3" strokeLinejoin="round" />
              </svg>
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1 }}>
                <b style={{ fontSize: "1.8125rem", letterSpacing: "-.03em" }}>4.8k</b>
                <span className="mono" style={{ fontSize: "0.5625rem", fontWeight: 700, marginTop: "0.1875rem" }}>
                  OSS STARS
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="win enter enter-2" style={{ marginTop: "1.25rem", overflow: "visible" }}>
          <Bar bg="#FFD23F" dots={["#FF7AB6", "#fff", "#7CE0B3"]} title="sysinfo · status.log" style={{ borderRadius: "0.9375rem 0.9375rem 0 0" }} />
          <div style={{ padding: "1.125rem 1rem 1.25rem" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
              <div style={statBoxM("#7CE0B3")}>
                <div className="mono" style={{ fontSize: "0.625rem", fontWeight: 700 }}>UPTIME</div>
                <b style={statNumM}>6 yrs</b>
              </div>
              <div style={statBoxM("#FF7AB6")}>
                <div className="mono" style={{ fontSize: "0.625rem", fontWeight: 700 }}>SHIPPED</div>
                <b style={statNumM}>40+</b>
              </div>
              <div style={statBoxM("#fff")}>
                <div className="mono" style={{ fontSize: "0.625rem", fontWeight: 700 }}>COMMITS · 2026</div>
                <b style={statNumM}>1,284</b>
              </div>
              <div style={statBoxM("#2F47D9", "#fff")}>
                <div className="mono" style={{ fontSize: "0.625rem", fontWeight: 700 }}>STARS</div>
                <b style={statNumM}>4.8k</b>
              </div>
            </div>
            <div className="mono" style={{ marginTop: "1rem", fontSize: "0.75rem", lineHeight: 2.1 }}>
              <div>
                <b style={hl("#7CE0B3", "0.0625rem 0.3125rem")}>[ ok ]</b> available from Jan 2027
              </div>
              <div>
                <b>[ .. ]</b> SWE II @ Northwind Labs
              </div>
              <div>
                <b style={hl("#FF7AB6", "0.0625rem 0.3125rem")}>[note]</b> replies within 24h, IST
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.625rem", flexWrap: "wrap", marginTop: "1rem", position: "relative" }}>
              <button
                className="btn"
                type="button"
                onClick={() => copy("hero")}
                style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", minHeight: "2.875rem", padding: "0 0.875rem", background: "#fff", border: "0.1875rem solid #121212", borderRadius: "0.75rem", fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: "0.8125rem", boxShadow: "0.1875rem 0.1875rem 0 #121212" }}
              >
                pbcopy email
              </button>
              {copied === "hero" && (
                <span className="toast" role="status" style={{ left: "3.75rem", top: "-2.75rem" }}>
                  Copied!
                </span>
              )}
              <button
                className="btn"
                type="button"
                onClick={shuffle}
                style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", minHeight: "2.875rem", padding: "0 0.875rem", background: "#FFD23F", border: "0.1875rem solid #121212", borderRadius: "62.4375rem", font: "700 0.9375rem var(--font-sans)", boxShadow: "0.1875rem 0.1875rem 0 #121212" }}
              >
                <ShuffleIcon size={17} />
                Shuffle stickers
              </button>
            </div>
            <div className="mono" style={{ fontSize: "0.6875rem", marginTop: "0.625rem" }}>
              seed #{seedLabel(seed)}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
