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
const statBox = (bg: string, color?: string): CSSProperties => ({ background: bg, color, border: "2.5px solid #121212", borderRadius: 14, padding: 14 });
const statNum: CSSProperties = { display: "block", fontSize: 38, letterSpacing: "-.04em", lineHeight: 1.1 };
const statBoxM = (bg: string, color?: string): CSSProperties => ({ background: bg, color, border: "2.5px solid #121212", borderRadius: 12, padding: 12 });
const statNumM: CSSProperties = { display: "block", fontSize: 32, letterSpacing: "-.04em", lineHeight: 1.1 };
const hl = (bg: string, pad = "1px 6px"): CSSProperties => ({ background: bg, padding: pad, borderRadius: 4 });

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
      <section aria-label="Intro" className="sec hidden lg:block" style={{ paddingTop: 96, paddingBottom: 160 }}>
        <div className="mono enter enter-0" style={{ display: "flex", justifyContent: "space-between", gap: 24, flexWrap: "wrap", fontSize: 13, color: "#4A4A4A" }}>
          <span>Last login: Fri Dec 4 10:00:00 on ttys001 — Bengaluru, IN</span>
          <span>session 06y · pid 2019 · utf-8</span>
        </div>

        <div className="stage" style={{ position: "relative", padding: "150px 96px 170px" }}>
          <div style={{ display: "flex", gap: 48, flexWrap: "wrap", alignItems: "flex-start", position: "relative", zIndex: 2 }}>
            <Win
              className="enter enter-1"
              title="~/abhay — zsh — 120×40"
              bar="#2F47D9"
              barText="#fff"
              dots={["#FF7AB6", "#FFD23F", "#7CE0B3"]}
              barRight={<span>⌘1</span>}
              style={{ flex: "1 1 700px", minWidth: 0, boxShadow: "10px 10px 0 #121212" }}
              bodyStyle={{ padding: "40px 44px 36px" }}
            >
              <div className="mono" style={{ fontSize: 15 }}>
                {prompt} <b>~</b> % figlet -f block &quot;abhay&quot;
              </div>
              <h1 style={{ margin: "28px 0 28px", fontWeight: 700 }}>
                <span className="sr">Abhay — Full-stack Software Engineer</span>
                <AsciiWord lines={ascii} style={{ fontSize: "clamp(10px,1.7vw,24px)", color: "#121212" }} />
              </h1>
              <p style={{ margin: 0, fontSize: "clamp(28px,2.6vw,40px)", lineHeight: 1.15, fontWeight: 700, letterSpacing: "-.025em", maxWidth: "24ch" }}>
                I design and build fast, reliable web products —{" "}
                <span style={{ background: "#FFD23F", padding: "0 .12em", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}>from database schema to the last pixel.</span>
              </p>
              <div className="mono" style={{ display: "flex", gap: "12px 28px", flexWrap: "wrap", marginTop: 30, fontSize: 14 }}>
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
                style={{ marginTop: 28, paddingTop: 12, borderTop: "3px dashed #121212", height: 290, overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end", fontSize: 14, lineHeight: 1.7 }}
              >
                {history.slice(-3).map((cmd, hi) => (
                  <div key={`${history.length}-${hi}`} style={{ marginTop: 12 }}>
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
                <div style={{ marginTop: 12 }}>
                  {prompt} <b>~</b> % <span className="caret" />
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
                <span className="mono" style={{ fontSize: 13, fontWeight: 700, marginRight: 4 }}>
                  run →
                </span>
                {chipButtons}
              </div>
            </Win>

            <div style={{ flex: "1 1 320px", minWidth: 0, display: "flex", flexDirection: "column", gap: 48 }}>
              <Win title="sysinfo" bar="#FFD23F" dots={["#FF7AB6", "#fff", "#7CE0B3"]} className="lift enter enter-2" style={tilt(1.4)} bodyStyle={{ padding: 24 }}>
                <div className="mono" style={{ fontSize: 13, marginBottom: 16 }}>
                  <b style={{ color: "#2F47D9" }}>abhay</b>@<b style={{ color: "#2F47D9" }}>bengaluru</b>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
                  <div style={statBox("#7CE0B3")}>
                    <div className="mono" style={{ fontSize: 11, fontWeight: 700 }}>UPTIME</div>
                    <b style={statNum}>6 yrs</b>
                  </div>
                  <div style={statBox("#FF7AB6")}>
                    <div className="mono" style={{ fontSize: 11, fontWeight: 700 }}>SHIPPED</div>
                    <b style={statNum}>40+</b>
                  </div>
                  <div style={statBox("#fff")}>
                    <div className="mono" style={{ fontSize: 11, fontWeight: 700 }}>COMMITS · 2026</div>
                    <b style={statNum}>1,284</b>
                  </div>
                  <div style={statBox("#2F47D9", "#fff")}>
                    <div className="mono" style={{ fontSize: 11, fontWeight: 700 }}>STARS</div>
                    <b style={statNum}>4.8k</b>
                  </div>
                </div>
                <div className="mono" style={{ marginTop: 18, fontSize: 13, lineHeight: 2 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                    <span>cpu</span>
                    <b>TypeScript · Go · Python</b>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                    <span>shell</span>
                    <b>zsh · neovim · tmux</b>
                  </div>
                </div>
              </Win>

              <div className="win lift enter enter-3" style={tilt(-1.2, { overflow: "visible" })}>
                <Bar bg="#FF7AB6" dots={["#FFD23F", "#fff", "#7CE0B3"]} title="tail -f status.log" style={{ borderRadius: "17px 17px 0 0" }} />
                <div className="mono" style={{ padding: "22px 24px 26px", fontSize: 13.5, lineHeight: 2.1 }}>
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
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 20, position: "relative", lineHeight: 1.2 }}>
                    <a
                      className="btn"
                      href="#contact"
                      style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", minHeight: 46, padding: "0 16px", background: "#2F47D9", color: "#fff", border: "3px solid #121212", borderRadius: 12, fontWeight: 700, boxShadow: "3px 3px 0 #121212" }}
                    >
                      ./contact
                    </a>
                    <button
                      className="btn"
                      type="button"
                      onClick={() => copy("hero")}
                      style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 46, padding: "0 16px", background: "#fff", border: "3px solid #121212", borderRadius: 12, fontWeight: 700, fontSize: 13.5, boxShadow: "3px 3px 0 #121212" }}
                    >
                      <CopyIcon />
                      pbcopy email
                    </button>
                    {copied === "hero" && (
                      <span className="toast" role="status" style={{ left: 120, top: -46 }}>
                        Copied!
                      </span>
                    )}
                    <button
                      className="btn"
                      type="button"
                      onClick={shuffle}
                      style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 46, padding: "0 16px", background: "#FFD23F", border: "3px solid #121212", borderRadius: 999, font: "700 15px var(--font-sans)", boxShadow: "3px 3px 0 #121212" }}
                    >
                      <ShuffleIcon />
                      Shuffle stickers
                    </button>
                  </div>
                  <div style={{ fontSize: 12, marginTop: 12, lineHeight: 1.5 }}>
                    seed #{seedLabel(seed)} · re-stuck {shuffles}×
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="stk" style={{ ...st[0], "--i": 0 } as CSSProperties}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#7CE0B3", border: "3px solid #121212", borderRadius: 999, padding: "12px 20px", fontWeight: 700, fontSize: 22, boxShadow: "5px 5px 0 #121212", whiteSpace: "nowrap" }}>
              <span style={{ width: 14, height: 14, borderRadius: "50%", background: "#121212" }} />
              Open to work
            </span>
          </div>
          <div className="stk" style={{ ...st[1], "--i": 1 } as CSSProperties}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 10, background: "#2F47D9", color: "#fff", border: "3px solid #121212", borderRadius: 16, padding: "12px 18px", fontWeight: 700, fontSize: 22, boxShadow: "5px 5px 0 #121212" }}>
              TypeScript
              <HeartIcon />
            </span>
          </div>
          <div className="stk" style={{ ...st[2], "--i": 2 } as CSSProperties}>
            <span style={{ width: 140, height: 140, borderRadius: "50%", background: "#FFD23F", border: "3px solid #121212", boxShadow: "5px 5px 0 #121212", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1 }}>
              <b style={{ fontSize: 56, letterSpacing: "-.04em" }}>6</b>
              <span className="mono" style={{ fontSize: 12, fontWeight: 700, marginTop: 4 }}>
                YRS OF CODE
              </span>
            </span>
          </div>
          <div className="stk" style={{ ...st[3], "--i": 3 } as CSSProperties}>
            <Smiley size={130} />
          </div>
          <div className="stk" style={{ ...st[4], "--i": 4 } as CSSProperties}>
            <div style={{ position: "relative", width: 170, height: 170 }}>
              <svg aria-hidden="true" width="170" height="170" viewBox="0 0 170 170" style={{ position: "absolute", inset: 0 }}>
                <polygon points={burstShadow} fill="#121212" />
                <polygon points={burstPts} fill="#FF7AB6" stroke="#121212" strokeWidth="3" strokeLinejoin="round" />
              </svg>
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1 }}>
                <b style={{ fontSize: 38, letterSpacing: "-.03em", display: "flex", alignItems: "center", gap: 3 }}>
                  4.8k
                  <StarIcon size={24} />
                </b>
                <span className="mono" style={{ fontSize: 12, fontWeight: 700, marginTop: 4 }}>
                  OSS STARS
                </span>
              </div>
            </div>
          </div>
          <div className="stk" style={{ ...st[5], "--i": 5 } as CSSProperties}>
            <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", border: "3px solid #121212", borderRadius: 12, padding: "10px 14px", fontSize: 14, fontWeight: 700, boxShadow: "4px 4px 0 #121212", whiteSpace: "nowrap" }}>
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              BENGALURU · UTC+5:30
            </span>
          </div>
          <div className="stk" style={{ ...st[6], "--i": 6 } as CSSProperties}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#121212", color: "#FFD23F", border: "3px solid #121212", borderRadius: 14, padding: "10px 16px", fontWeight: 700, fontSize: 20, boxShadow: "5px 5px 0 #FF7AB6", whiteSpace: "nowrap" }}>
              40+ shipped
            </span>
          </div>
        </div>
      </section>

      {/* ───────── mobile (Mobile.dc.html) ───────── */}
      <section aria-label="Intro" className="m mx-auto w-full max-w-[720px] lg:hidden" style={{ padding: "36px 16px 88px" }}>
        <div className="mono enter enter-0" style={{ fontSize: 11, color: "#4A4A4A", marginBottom: 16, padding: "0 4px" }}>
          Last login: Fri Dec 4 10:00 on ttys001
        </div>

        <Win className="enter enter-1" title="~/abhay — zsh" bar="#2F47D9" barText="#fff" dots={["#FF7AB6", "#FFD23F", "#7CE0B3"]} style={{ boxShadow: "7px 7px 0 #121212" }} bodyStyle={{ padding: "22px 16px 22px" }}>
          <div className="mono" style={{ fontSize: 12 }}>
            <b style={{ color: "#2F47D9" }}>abhay@os</b> <b>~</b> % figlet abhay
          </div>
          <h1 style={{ margin: "18px 0", fontWeight: 700 }}>
            <span className="sr">Abhay — Full-stack Software Engineer</span>
            <AsciiWord lines={ascii} style={{ fontSize: 12.5, color: "#121212" }} />
          </h1>
          <p style={{ margin: 0, fontSize: 25, lineHeight: 1.18, fontWeight: 700, letterSpacing: "-.025em" }}>
            I design and build fast, reliable web products —{" "}
            <span style={{ background: "#FFD23F", padding: "0 4px", WebkitBoxDecorationBreak: "clone", boxDecorationBreak: "clone" }}>from database schema to the last pixel.</span>
          </p>
          <div className="mono" style={{ marginTop: 16, fontSize: 12, lineHeight: 2 }}>
            <div>
              <b style={hl("#7CE0B3", "1px 5px")}>role</b> Full-stack Software Engineer
            </div>
            <div>
              <b style={hl("#FF7AB6", "1px 5px")}>loc</b> Bengaluru · IST (UTC+5:30)
            </div>
          </div>
          <div
            aria-live="polite"
            className="mono"
            style={{ height: 230, overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end", fontSize: 11, lineHeight: 1.65, marginTop: 16, paddingTop: 10, borderTop: "3px dashed #121212" }}
          >
            {history.slice(-2).map((cmd, hi) => (
              <div key={`${history.length}-${hi}`} style={{ marginTop: 8 }}>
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
            <div style={{ marginTop: 8 }}>
              <b style={{ color: "#2F47D9" }}>~</b> % <span className="caret" />
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 18 }}>{chipButtons}</div>
        </Win>

        <div style={{ position: "relative", height: 290, marginTop: 28 }}>
          <div className="mstk" style={{ ...stM[0], "--i": 0 } as CSSProperties}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#7CE0B3", border: "3px solid #121212", borderRadius: 999, padding: "9px 15px", fontWeight: 700, fontSize: 17, boxShadow: "4px 4px 0 #121212", whiteSpace: "nowrap" }}>
              <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#121212" }} />
              Open to work
            </span>
          </div>
          <div className="mstk" style={{ ...stM[1], "--i": 1 } as CSSProperties}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#2F47D9", color: "#fff", border: "3px solid #121212", borderRadius: 14, padding: "9px 14px", fontWeight: 700, fontSize: 17, boxShadow: "4px 4px 0 #121212" }}>
              TypeScript
              <HeartIcon size={20} />
            </span>
          </div>
          <div className="mstk" style={{ ...stM[2], "--i": 2 } as CSSProperties}>
            <span style={{ width: 110, height: 110, borderRadius: "50%", background: "#FFD23F", border: "3px solid #121212", boxShadow: "4px 4px 0 #121212", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1 }}>
              <b style={{ fontSize: 44, letterSpacing: "-.04em" }}>6</b>
              <span className="mono" style={{ fontSize: 9, fontWeight: 700, marginTop: 3 }}>
                YRS OF CODE
              </span>
            </span>
          </div>
          <div className="mstk" style={{ ...stM[3], "--i": 3 } as CSSProperties}>
            <Smiley size={100} />
          </div>
          <div className="mstk" style={{ ...stM[4], "--i": 4 } as CSSProperties}>
            <div style={{ position: "relative", width: 130, height: 130 }}>
              <svg aria-hidden="true" width="130" height="130" viewBox="0 0 170 170" style={{ position: "absolute", inset: 0 }}>
                <polygon points={burstShadow} fill="#121212" />
                <polygon points={burstPts} fill="#FF7AB6" stroke="#121212" strokeWidth="3" strokeLinejoin="round" />
              </svg>
              <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", lineHeight: 1 }}>
                <b style={{ fontSize: 29, letterSpacing: "-.03em" }}>4.8k</b>
                <span className="mono" style={{ fontSize: 9, fontWeight: 700, marginTop: 3 }}>
                  OSS STARS
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="win enter enter-2" style={{ marginTop: 20, overflow: "visible" }}>
          <Bar bg="#FFD23F" dots={["#FF7AB6", "#fff", "#7CE0B3"]} title="sysinfo · status.log" style={{ borderRadius: "15px 15px 0 0" }} />
          <div style={{ padding: "18px 16px 20px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={statBoxM("#7CE0B3")}>
                <div className="mono" style={{ fontSize: 10, fontWeight: 700 }}>UPTIME</div>
                <b style={statNumM}>6 yrs</b>
              </div>
              <div style={statBoxM("#FF7AB6")}>
                <div className="mono" style={{ fontSize: 10, fontWeight: 700 }}>SHIPPED</div>
                <b style={statNumM}>40+</b>
              </div>
              <div style={statBoxM("#fff")}>
                <div className="mono" style={{ fontSize: 10, fontWeight: 700 }}>COMMITS · 2026</div>
                <b style={statNumM}>1,284</b>
              </div>
              <div style={statBoxM("#2F47D9", "#fff")}>
                <div className="mono" style={{ fontSize: 10, fontWeight: 700 }}>STARS</div>
                <b style={statNumM}>4.8k</b>
              </div>
            </div>
            <div className="mono" style={{ marginTop: 16, fontSize: 12, lineHeight: 2.1 }}>
              <div>
                <b style={hl("#7CE0B3", "1px 5px")}>[ ok ]</b> available from Jan 2027
              </div>
              <div>
                <b>[ .. ]</b> SWE II @ Northwind Labs
              </div>
              <div>
                <b style={hl("#FF7AB6", "1px 5px")}>[note]</b> replies within 24h, IST
              </div>
            </div>
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 16, position: "relative" }}>
              <button
                className="btn"
                type="button"
                onClick={() => copy("hero")}
                style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 46, padding: "0 14px", background: "#fff", border: "3px solid #121212", borderRadius: 12, fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 13, boxShadow: "3px 3px 0 #121212" }}
              >
                pbcopy email
              </button>
              {copied === "hero" && (
                <span className="toast" role="status" style={{ left: 60, top: -44 }}>
                  Copied!
                </span>
              )}
              <button
                className="btn"
                type="button"
                onClick={shuffle}
                style={{ display: "inline-flex", alignItems: "center", gap: 8, minHeight: 46, padding: "0 14px", background: "#FFD23F", border: "3px solid #121212", borderRadius: 999, font: "700 15px var(--font-sans)", boxShadow: "3px 3px 0 #121212" }}
              >
                <ShuffleIcon size={17} />
                Shuffle stickers
              </button>
            </div>
            <div className="mono" style={{ fontSize: 11, marginTop: 10 }}>
              seed #{seedLabel(seed)}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
