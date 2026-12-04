/**
 * Home page data — ported from the renderVals() of Main.dc.html (desktop) and Mobile.dc.html (mobile).
 * Everything here is deterministic so server and client render identically.
 */
import type { CSSProperties } from "react";
import type { ProjectSlug } from "@/data/profile";

/* ───────────────────────── seeded helpers ───────────────────────── */

/** mulberry32 — the design's seeded RNG. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Star-burst polygon points. */
export function burst(cx: number, cy: number, ro: number, ri: number, n: number) {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? ri : ro;
    const a = (Math.PI * i) / n - Math.PI / 2;
    pts.push((cx + r * Math.cos(a)).toFixed(1) + "," + (cy + r * Math.sin(a)).toFixed(1));
  }
  return pts.join(" ");
}
export const burstPts = burst(82, 82, 80, 62, 14);
export const burstShadow = burst(88, 88, 80, 62, 14);

export const INITIAL_SEED = 7;
export const seedLabel = (seed: number) => ("0000" + (seed % 10000)).slice(-4);

/** Desktop sticker positions (percent left, px top/bottom) for a seed. */
export function desktopStickers(seed: number): CSSProperties[] {
  const r = rng(seed * 9973 + 11);
  const base: { l: number; t?: number; b?: number; side?: 1 }[] = [
    { l: 3, t: 30 },
    { l: 30, t: 56 },
    { l: 0, t: 420, side: 1 },
    { l: 52, b: 30 },
    { l: 72, t: 6 },
    { l: 8, b: 56 },
    { l: 80, b: 44 },
  ];
  return base.map((b) => {
    let l = b.l + (r() * 6 - 3);
    if (b.side) l = Math.max(-1, Math.min(1.5, l));
    l = Math.max(-1, Math.min(84, l));
    const off = Math.round(r() * 50 - 25);
    const rot = Math.round(r() * 30 - 15);
    const s: CSSProperties = { left: l.toFixed(1) + "%", transform: `rotate(${rot}deg)` };
    if (b.b !== undefined) s.bottom = (Math.max(0, b.b + off)) / 16 + "rem";
    else s.top = (Math.max(0, (b.t ?? 0) + off)) / 16 + "rem";
    return s;
  });
}

/** Mobile sticker positions (px) for a seed. */
export function mobileStickers(seed: number): CSSProperties[] {
  const r = rng(seed * 7919 + 3);
  const base = [
    { l: 0, t: 8 },
    { l: 160, t: 0 },
    { l: 6, t: 150 },
    { l: 250, t: 150 },
    { l: 130, t: 110 },
  ];
  return base.map((b) => {
    const l = Math.max(0, Math.min(240, b.l + Math.round(r() * 30 - 15)));
    const t = Math.max(0, Math.min(170, b.t + Math.round(r() * 40 - 20)));
    return { left: (l) / 16 + "rem", top: (t) / 16 + "rem", transform: `rotate(${Math.round(r() * 30 - 15)}deg)` };
  });
}

/* ───────────────────────── hero terminal ───────────────────────── */

export const ascii = [
  " █████  ██████  ██   ██  █████  ██    ██",
  "██   ██ ██   ██ ██   ██ ██   ██  ██  ██ ",
  "███████ ██████  ███████ ███████   ████  ",
  "██   ██ ██   ██ ██   ██ ██   ██    ██   ",
  "██   ██ ██████  ██   ██ ██   ██    ██   ",
];

export type LineKind = "out" | "dim" | "ok" | "warn";
export type Command = "help" | "whoami" | "projects" | "stack" | "contact" | "clear";
type Out = Record<Exclude<Command, "clear">, [LineKind, string][]>;

export const termOut: Out = {
  help: [
    ["dim", "available commands:"],
    ["out", "  whoami     who is behind this shell"],
    ["out", "  projects   ls ~/projects"],
    ["out", "  stack      tools I reach for"],
    ["out", "  contact    ways to reach me"],
    ["out", "  clear      wipe the screen"],
  ],
  whoami: [
    ["ok", "Abhay Agarwal — AI Engineer"],
    ["out", "Bengaluru, India · IST (UTC+5:30)"],
    ["out", "I build agents that act: voice, browser, coding, RAG."],
    ["warn", "status: available for full-time roles from Jan 2027"],
  ],
  projects: [
    ["dim", "total 9 · ~/projects"],
    ["out", "orbi.md         2026  voice    Gemini Live · Electron"],
    ["out", "moon.md         2026  agents   TrueForge · MCP · VS Code"],
    ["out", "talnex.md       2026  agents   Playwright · TinyFish"],
    ["out", "vaani.md        2026  voice    LiveKit · Anthropic"],
    ["out", "talkative.md    2026  ml       LangGraph · Qdrant · Neo4j"],
    ["out", "autonomail.md   2026  agents   LangGraph · FastAPI"],
    ["out", "wayfarer.md     2026  ml       Gaussian splatting · three.js"],
    ["out", "leyline.md      2026  mobile   Kotlin · Bluetooth LE"],
    ["out", "deskaway.md     2026  agents   early build"],
  ],
  stack: [
    ["ok", "~/stack"],
    ["out", "├── lang    Python  TypeScript  Kotlin"],
    ["out", "├── agents  LangGraph  MCP  LiveKit  Playwright"],
    ["out", "├── models  Claude  Gemini  DeepSeek  Ragas evals"],
    ["out", "├── data    PostgreSQL  Qdrant  Neo4j  Redis"],
    ["out", "└── ship    FastAPI  Next.js  Docker"],
  ],
  contact: [
    ["out", "mail      itsabhay@abhay.si"],
    ["out", "github    github.com/Abhay030405"],
    ["out", "linkedin  linkedin.com/in/abhay-agarwal-mnnit"],
    ["warn", "resume    Download résumé (PDF)"],
  ],
};

export const termOutMobile: Out = {
  help: [
    ["dim", "available commands:"],
    ["out", "  whoami    who is behind this"],
    ["out", "  projects  ls ~/projects"],
    ["out", "  stack     tools I reach for"],
    ["out", "  contact   ways to reach me"],
    ["out", "  clear     wipe the screen"],
  ],
  whoami: [
    ["ok", "Abhay Agarwal — AI Engineer"],
    ["out", "Bengaluru · IST"],
    ["out", "Agents that act, safely."],
    ["warn", "open to work from Jan 2027"],
  ],
  projects: [
    ["dim", "total 9 · ~/projects"],
    ["out", "orbi.md        voice"],
    ["out", "moon.md        agents"],
    ["out", "talnex.md      agents"],
    ["out", "vaani.md       voice"],
    ["out", "talkative.md   ml"],
    ["out", "autonomail.md  agents"],
    ["out", "wayfarer.md    ml"],
    ["out", "leyline.md     mobile"],
    ["out", "deskaway.md    agents"],
  ],
  stack: [
    ["ok", "~/stack"],
    ["out", "├── lang   Python TS Kotlin"],
    ["out", "├── agent  LangGraph MCP"],
    ["out", "├── voice  LiveKit Gemini"],
    ["out", "├── data   Qdrant Neo4j"],
    ["out", "└── ship   FastAPI Docker"],
  ],
  contact: [
    ["out", "mail     itsabhay@abhay.si"],
    ["out", "github   github.com/Abhay030405"],
    ["out", "linkedin in/abhay-agarwal-mnnit"],
    ["warn", "resume   PDF"],
  ],
};

export const lineStyle: Record<LineKind, CSSProperties> = {
  out: { whiteSpace: "pre", color: "#121212" },
  dim: { whiteSpace: "pre", color: "#4A4A4A" },
  ok: { whiteSpace: "pre", width: "fit-content", background: "#7CE0B3", color: "#121212", padding: "0 0.5rem", borderRadius: "0.3125rem", fontWeight: 700 },
  warn: { whiteSpace: "pre", width: "fit-content", background: "#FFD23F", color: "#121212", padding: "0 0.5rem", borderRadius: "0.3125rem", fontWeight: 700 },
};
export const lineStyleMobile: Record<LineKind, CSSProperties> = {
  out: { whiteSpace: "pre", overflow: "hidden", textOverflow: "ellipsis", color: "#121212" },
  dim: { whiteSpace: "pre", color: "#4A4A4A" },
  ok: { whiteSpace: "pre", width: "fit-content", maxWidth: "100%", overflow: "hidden", background: "#7CE0B3", padding: "0 0.375rem", borderRadius: "0.25rem", fontWeight: 700 },
  warn: { whiteSpace: "pre", width: "fit-content", maxWidth: "100%", overflow: "hidden", background: "#FFD23F", padding: "0 0.375rem", borderRadius: "0.25rem", fontWeight: 700 },
};

export const chips: { cmd: Command; bg: string; fg: string; rot: number }[] = [
  { cmd: "help", bg: "#FFD23F", fg: "#121212", rot: -1.5 },
  { cmd: "whoami", bg: "#FF7AB6", fg: "#121212", rot: 1 },
  { cmd: "projects", bg: "#7CE0B3", fg: "#121212", rot: -0.5 },
  { cmd: "stack", bg: "#2F47D9", fg: "#fff", rot: 1.5 },
  { cmd: "contact", bg: "#fff", fg: "#121212", rot: -1 },
  { cmd: "clear", bg: "#121212", fg: "#FFD23F", rot: 0.8 },
];

/* ───────────────────────── marquee ───────────────────────── */

const stackNames = ["Python", "TypeScript", "LangGraph", "MCP", "LiveKit", "Gemini Live", "Claude", "Qdrant", "Neo4j", "PostgreSQL", "FastAPI", "Next.js", "Docker"];
const mc = ["#FF7AB6", "#2F47D9", "#7CE0B3", "#FFFCF2"];
export const marquee = stackNames.concat(stackNames).map((name, i) => ({ name, c: mc[i % 4] }));

/* ───────────────────────── projects ───────────────────────── */

export type ProjectType = "agents" | "voice" | "ml" | "mobile";
export type HomeProject = {
  id: ProjectSlug;
  file: string;
  name: string;
  type: ProjectType;
  typeLabel: string;
  year: string;
  size: string;
  num: string;
  desc: string;
  result: string;
  stack: string[];
  url: string;
  urlMobile: string;
  bar: string;
  tilt: number;
};

/** Home cards and the file explorer. Long-form versions live in projects.ts. */
export const projects: HomeProject[] = [
  { id: "orbi", file: "orbi.md", name: "Orbi", type: "voice", typeLabel: "Voice agent", year: "2026", size: "6.8K", num: "01", desc: "A voice agent that runs your Windows PC and Android phone — and stays correct when the connection drops.", result: "70+ tools, exactly-once actions, undo that survives a restart.", stack: ["Gemini Live", "Electron", "TypeScript", "SQLite"], url: "orbi · \"hey orbi\" · listening", urlMobile: "orbi · listening", bar: "#FFD23F", tilt: -0.6 },
  { id: "moon", file: "moon.md", name: "Moon", type: "agents", typeLabel: "Coding agent", year: "2026", size: "7.4K", num: "02", desc: "A VS Code coding agent that works in a hidden copy and lands only when you say yes.", result: "Automatic failover to a backup model in ~10–12 s, files untouched.", stack: ["TrueForge", "MCP", "TypeScript", "tree-sitter"], url: "moon · agent mode · review 3 hunks", urlMobile: "moon · review", bar: "#FF7AB6", tilt: 0.6 },
  { id: "talnex", file: "talnex.md", name: "TalNex", type: "agents", typeLabel: "Browser agent", year: "2026", size: "7.9K", num: "03", desc: "An agent that uses a project's live link like a real person and proves what works.", result: "A full proof report in 9–12 min for about $0.45.", stack: ["Python", "Playwright", "TinyFish", "Go"], url: "talnex · proof card", urlMobile: "talnex · proof", bar: "#7CE0B3", tilt: -0.4 },
  { id: "vaani", file: "vaani.md", name: "Vaani", type: "voice", typeLabel: "Voice + video agent", year: "2026", size: "6.1K", num: "04", desc: "A face-to-face AI companion for 20-minute conversations in English or Hinglish.", result: "Real-time voice + avatar, plain-code safety rules, evals on every run.", stack: ["LiveKit", "Python", "Anthropic", "Sarvam"], url: "vaani · live call · 20:00", urlMobile: "vaani · live", bar: "#2F47D9", tilt: 0.5 },
  { id: "talkative", file: "talkative.md", name: "Mr. Talkative", type: "ml", typeLabel: "RAG system", year: "2026", size: "5.6K", num: "05", desc: "A RAG system that checks every answer against its sources before you see it.", result: "Vector + graph retrieval with a self-correcting critique loop.", stack: ["LangGraph.js", "Qdrant", "Neo4j", "Cohere"], url: "talkative · POST /query", urlMobile: "talkative · query", bar: "#FFD23F", tilt: -0.5 },
  { id: "autonomail", file: "autonomail.md", name: "Autonomail", type: "agents", typeLabel: "Multi-agent", year: "2026", size: "5.2K", num: "06", desc: "Six AI agents that plan, write and run email campaigns — a human approves every send.", result: "Live at autonomail.dev.", stack: ["LangGraph", "FastAPI", "MongoDB", "Gemini"], url: "autonomail.dev · pending approval", urlMobile: "autonomail.dev", bar: "#FF7AB6", tilt: 0.4 },
  { id: "wayfarer", file: "wayfarer.md", name: "Wayfarer", type: "ml", typeLabel: "3D vision", year: "2026", size: "5.9K", num: "07", desc: "A phone video in, a photoreal walkable 3D twin with indoor navigation out.", result: "Metric scale to ~1%, A* routes and on-site AR arrows.", stack: ["Gaussian Splatting", "COLMAP", "three.js"], url: "wayfarer · ?scene=home", urlMobile: "wayfarer · twin", bar: "#7CE0B3", tilt: -0.6 },
  { id: "leyline", file: "leyline.md", name: "Leyline", type: "mobile", typeLabel: "Mobile mesh", year: "2026", size: "4.3K", num: "08", desc: "An offline SOS app that hops emergency messages phone to phone over Bluetooth.", result: "SOS with no internet and no cell signal.", stack: ["Kotlin", "Android", "Bluetooth LE"], url: "leyline · SOS · 3 hops", urlMobile: "leyline · SOS", bar: "#2F47D9", tilt: 0.5 },
  { id: "deskaway", file: "deskaway.md", name: "DeskAway", type: "agents", typeLabel: "Agent platform", year: "2026", size: "3.8K", num: "09", desc: "Run your desktop from your phone: an agent plans, you approve what can't be undone.", result: "Early build — the wire protocol is defined.", stack: ["Python", ".NET", "Kotlin", "JSON Schema"], url: "deskaway · awaiting approval", urlMobile: "deskaway", bar: "#FFD23F", tilt: -0.4 },
];
export const featured = [projects[0], projects[1]];

export type Filter = "all" | ProjectType;
export const flags: { id: Filter; label: string; mLabel: string; bg: string; fg: string; rot: number }[] = [
  { id: "all", label: "--type=all", mLabel: "--all", bg: "#FFD23F", fg: "#121212", rot: 1 },
  { id: "agents", label: "--type=agents", mLabel: "--agents", bg: "#FF7AB6", fg: "#121212", rot: -1 },
  { id: "voice", label: "--type=voice", mLabel: "--voice", bg: "#7CE0B3", fg: "#121212", rot: 1.2 },
  { id: "ml", label: "--type=rag-vision", mLabel: "--ml", bg: "#fff", fg: "#121212", rot: -0.8 },
  { id: "mobile", label: "--type=mobile", mLabel: "--mobile", bg: "#2F47D9", fg: "#fff", rot: 1 },
];

/* ───────────────────────── about / stack tree ───────────────────────── */

const fills = ["#FFD23F", "#FF7AB6", "#fff", "#2F47D9", "#7CE0B3"];
const rots = [-3, 2, -1, 3, -2, 1];
export type TreeItem = { name: string; bg: string; fg: string; rot: number };
let k = 0;
const stk = (name: string): TreeItem => {
  const bg = fills[k % fills.length];
  const rot = rots[k % 6];
  k++;
  return { name, bg, fg: bg === "#2F47D9" ? "#fff" : "#121212", rot };
};
export const tree: { last: boolean; dir: string; items: TreeItem[] }[] = [
  { last: false, dir: "lang/", items: ["Python", "TypeScript", "Kotlin"].map(stk) },
  { last: false, dir: "agents/", items: ["LangGraph", "MCP", "LiveKit", "Playwright"].map(stk) },
  { last: false, dir: "models/", items: ["Claude", "Gemini", "Ragas"].map(stk) },
  { last: false, dir: "data/", items: ["PostgreSQL", "Qdrant", "Neo4j", "Redis"].map(stk) },
  { last: true, dir: "ship/", items: ["FastAPI", "Next.js", "Docker"].map(stk) },
];

/* ───────────────────────── experience + upstream ───────────────────────── */

export const experience = [
  { hash: "9f3c2a1", when: "2024 — Now", org: "Northwind Labs", tag: "HEAD → main", role: "Software Engineer II", note: "Led the move to edge rendering; p95 TTFB down 62%.", kind: "FULL-TIME", c: "#FFD23F", tc: "#121212", tilt: -0.6, mTilt: -0.7 },
  { hash: "4b7e0d9", when: "2023 — 2024", org: "Brightline Fintech", tag: "", role: "Software Engineer", note: "Built the payments reconciliation service handling ₹40 Cr / month.", kind: "FULL-TIME", c: "#FF7AB6", tc: "#121212", tilt: 0.5, mTilt: 0.6 },
  { hash: "c21a8f4", when: "2022 — 2023", org: "Open Source", tag: "tag: oss", role: "Contributor, Vite & tRPC", note: "30+ merged PRs, maintainer of Patchwork.", kind: "OPEN SOURCE", c: "#7CE0B3", tc: "#121212", tilt: -0.4, mTilt: -0.5 },
  { hash: "07d5e3b", when: "2019 — 2023", org: "Delhi Technological University", tag: "tag: v1.0", role: "B.Tech, Computer Science", note: "Graduated with an 8.9 CGPA.", kind: "EDUCATION", c: "#2F47D9", tc: "#FFFFFF", tilt: 0.6, mTilt: 0.7 },
];

export const prs = [
  { repo: "vitejs/vite", num: "18342", title: "fix(hmr): preserve CSS module order during partial updates", status: "merged", month: "Sep 2026", add: "142", del: "38", t: -0.5, mt: -0.6 },
  { repo: "vitejs/vite", num: "18511", title: "feat(css): Lightning CSS sourcemaps in dev", status: "open · in review", month: "Nov 2026", add: "230", del: "40", t: 0.5, mt: 0.5 },
  { repo: "vercel/next.js", num: "71230", title: "fix(app-router): revalidateTag race when called in parallel", status: "merged", month: "Aug 2026", add: "64", del: "12", t: -0.4, mt: -0.4 },
  { repo: "trpc/trpc", num: "6120", title: "feat(client): abortable subscriptions over SSE", status: "merged", month: "Apr 2026", add: "410", del: "72", t: 0.6, mt: 0.6 },
  { repo: "TanStack/query", num: "8011", title: "fix: structural sharing for Map and Set results", status: "merged", month: "Mar 2026", add: "88", del: "20", t: -0.5, mt: -0.5 },
];
/** Mobile shows the first four. */
export const prsMobile = prs.slice(0, 4);

/* ───────────────────────── github ───────────────────────── */

export const repos = [
  { name: "Orbi-voice-agent-inside-your-PC", desc: "Voice agent that runs your Windows PC and Android phone", mDesc: "Voice agent for your PC and phone", lang: "TypeScript", lc: "#2F47D9", stars: "0", bg: "#FFD23F", t: -1, mt: -1 },
  { name: "moon-vscode-extension", desc: "VS Code coding agent on TrueForge — lands only when you say yes", mDesc: "VS Code coding agent on TrueForge", lang: "TypeScript", lc: "#2F47D9", stars: "0", bg: "#fff", t: 1, mt: 0.8 },
  { name: "Talnex-HACKIIITD", desc: "Browser agent that tests live links and issues proof cards", mDesc: "Browser agent that proves demos work", lang: "Python", lc: "#7CE0B3", stars: "1", bg: "#7CE0B3", t: -0.6, mt: -0.6 },
  { name: "Real-time-AI-video-call-agent", desc: "Vaani: a real-time AI video companion in English and Hinglish", mDesc: "Vaani: real-time AI video companion", lang: "Python", lc: "#7CE0B3", stars: "0", bg: "#FF7AB6", t: 1.2, mt: 1 },
].map((r) => ({ ...r, href: "https://github.com/Abhay030405/" + r.name }));

export type HeatDay = { style: CSSProperties; label: string; mLabel: string };

function buildHeat() {
  let a = 7;
  const rand = () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const start = Date.UTC(2025, 11, 28);
  const today = Date.UTC(2026, 11, 4);
  const days: { d: Date; in26: boolean; fut: boolean; c: number }[] = [];
  for (let i = 0; i < 371; i++) {
    const d = new Date(start + i * 864e5);
    const in26 = d.getUTCFullYear() === 2026;
    const fut = d.getTime() > today;
    let c = 0;
    if (in26 && !fut) {
      const wd = d.getUTCDay();
      const base = wd === 0 || wd === 6 ? 0.35 : 1;
      const b = Math.max(0.2, Math.sin(i / 8) * 0.55 + 0.75);
      c = rand() < 0.1 ? 0 : Math.floor(Math.pow(rand(), 1.3) * 12 * base * b);
    }
    days.push({ d, in26, fut, c });
  }
  const live = days.filter((x) => x.in26 && !x.fut);
  const S = live.reduce((s, x) => s + x.c, 0);
  live.forEach((x) => {
    x.c = Math.floor((x.c * 1284) / S);
  });
  let rem = 1284 - live.reduce((s, x) => s + x.c, 0);
  const sorted = live.slice().sort((p, q) => q.c - p.c);
  let n = 0;
  while (rem > 0) {
    sorted[n % 60].c++;
    rem--;
    n++;
  }
  const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const W = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const cols = ["#EDE6D3", "#7CE0B3", "#FFD23F", "#FF7AB6", "#2F47D9"];
  const out: HeatDay[] = days.map((x) => {
    const lv = x.c === 0 ? 0 : x.c < 3 ? 1 : x.c < 6 ? 2 : x.c < 9 ? 3 : 4;
    const style: CSSProperties = !x.in26
      ? { visibility: "hidden" }
      : x.fut
        ? { background: "transparent", border: "0.0938rem dashed #CFC5A8" }
        : { background: cols[lv], border: "0.0938rem solid " + (lv ? "#121212" : "#CFC5A8") };
    const when = W[x.d.getUTCDay()] + ", " + M[x.d.getUTCMonth()] + " " + x.d.getUTCDate();
    const count = x.c + " contribution" + (x.c === 1 ? "" : "s");
    return {
      style,
      label: !x.in26 ? "" : x.fut ? when + " · not yet" : count + " on " + when,
      mLabel: !x.in26 ? "" : x.fut ? when + " · not yet" : count + " · " + when,
    };
  });
  const months = M.map((t, mi) => {
    const w = Math.floor((Date.UTC(2026, mi, 1) - start) / 864e5 / 7);
    return { t, gridColumn: `${w + 1} / span 4` };
  });
  return { days: out, months };
}
export const heat = buildHeat();
/** Mobile shows 18 weeks: weeks 31–48. */
export const HEAT_M_START = 31 * 7;
export const HEAT_M_END = 49 * 7;

/* ───────────────────────── writing ───────────────────────── */

export const posts = [
  { title: "Edge rendering without the footguns", meta: "OCT 2026 · 8 MIN", bg: "#fff", rot: -0.8 },
  { title: "CRDTs for people who hate CRDTs", meta: "JUL 2026 · 12 MIN", bg: "#7CE0B3", rot: 0.6 },
  { title: "What I learned shipping a CLI in Go", meta: "MAR 2026 · 6 MIN", bg: "#FF7AB6", rot: -0.4 },
];
