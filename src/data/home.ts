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
    ["ok", "Abhay Agarwal — Full-stack Software Engineer"],
    ["out", "Bengaluru, India · IST (UTC+5:30) · 6 yrs writing code"],
    ["out", "I design and build fast, reliable web products."],
    ["warn", "status: available for full-time roles from Jan 2027"],
  ],
  projects: [
    ["dim", "total 6 · ~/projects"],
    ["out", "ledgerly.md     2025  product      Next.js · tRPC · Postgres"],
    ["out", "patchwork.md    2025  open-source  TypeScript   ★ 4.8k"],
    ["out", "fathom-cli.md   2024  tools        Go"],
    ["out", "relay.md        2024  product      WebSockets · Redis · Yjs"],
    ["out", "atlas.md        2023  tools        Python · Kafka · Lambda"],
    ["out", "tidepool.md     2023  mobile       React Native · Expo"],
  ],
  stack: [
    ["ok", "~/stack"],
    ["out", "├── lang    TypeScript  Go  Python"],
    ["out", "├── front   React  Next.js  Tailwind CSS  Three.js"],
    ["out", "├── back    Node.js  GraphQL  PostgreSQL  Redis"],
    ["out", "└── infra   Docker  AWS"],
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
    ["ok", "Abhay Agarwal — Full-stack Engineer"],
    ["out", "Bengaluru · IST · 6 yrs of code"],
    ["out", "Fast, reliable web products."],
    ["warn", "open to work from Jan 2027"],
  ],
  projects: [
    ["dim", "total 6 · ~/projects"],
    ["out", "ledgerly.md    2025  product"],
    ["out", "patchwork.md   2025  oss  ★ 4.8k"],
    ["out", "fathom-cli.md  2024  tools"],
    ["out", "relay.md       2024  product"],
    ["out", "atlas.md       2023  tools"],
    ["out", "tidepool.md    2023  mobile"],
  ],
  stack: [
    ["ok", "~/stack"],
    ["out", "├── lang   TypeScript Go Python"],
    ["out", "├── front  React Next.js Tailwind"],
    ["out", "├── back   Node.js GraphQL"],
    ["out", "├── data   PostgreSQL Redis"],
    ["out", "└── infra  Docker AWS"],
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

const stackNames = ["TypeScript", "React", "Next.js", "Node.js", "Go", "Python", "PostgreSQL", "Redis", "Docker", "AWS", "GraphQL", "Three.js", "Tailwind CSS"];
const mc = ["#FF7AB6", "#2F47D9", "#7CE0B3", "#FFFCF2"];
export const marquee = stackNames.concat(stackNames).map((name, i) => ({ name, c: mc[i % 4] }));

/* ───────────────────────── projects ───────────────────────── */

export type ProjectType = "product" | "oss" | "tools" | "mobile";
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

export const projects: HomeProject[] = [
  { id: "ledgerly", file: "ledgerly.md", name: "Ledgerly", type: "product", typeLabel: "Product", year: "2025", size: "4.2K", num: "01", desc: "Expense-splitting & reconciliation for remote teams.", result: "Cut month-end reconciliation from 3 days to 40 minutes for 1,200 teams.", stack: ["Next.js", "tRPC", "Postgres"], url: "app.ledgerly.dev/close/oct-2026", urlMobile: "app.ledgerly.dev/close", bar: "#FFD23F", tilt: -1 },
  { id: "patchwork", file: "patchwork.md", name: "Patchwork", type: "oss", typeLabel: "Open source", year: "2025", size: "3.1K", num: "02", desc: "Open-source React diff viewer with syntax-aware merges.", result: "4.8k stars, used by 300+ repos.", stack: ["TypeScript", "React"], url: "github.com/Abhay030405/patchwork", urlMobile: "github.com/Abhay030405/patchwork", bar: "#FF7AB6", tilt: 1.2 },
  { id: "fathom", file: "fathom-cli.md", name: "Fathom CLI", type: "tools", typeLabel: "Tools", year: "2024", size: "2.7K", num: "03", desc: "Blazing-fast structured log search for the terminal.", result: "Searches 10 GB of logs in under 2 seconds.", stack: ["Go"], url: "~/fathom — zsh", urlMobile: "~/fathom — zsh", bar: "#fff", tilt: 0 },
  { id: "relay", file: "relay.md", name: "Relay", type: "product", typeLabel: "Product", year: "2024", size: "3.6K", num: "04", desc: "Realtime collaborative whiteboard with CRDT sync.", result: "200 concurrent editors per board, 60fps.", stack: ["WebSockets", "Redis", "Yjs"], url: "relay.board/q3-planning · 200 editing", urlMobile: "relay.board/q3-planning", bar: "#7CE0B3", tilt: 0 },
  { id: "atlas", file: "atlas-pipeline.md", name: "Atlas Pipeline", type: "tools", typeLabel: "Tools", year: "2023", size: "2.9K", num: "05", desc: "Event ingestion pipeline on AWS.", result: "2M events/day at $0.40 per million.", stack: ["Python", "Kafka", "Lambda"], url: "atlas · us-east-1 · prod", urlMobile: "atlas · us-east-1 · prod", bar: "#fff", tilt: 0 },
  { id: "tidepool", file: "tidepool.md", name: "Tidepool", type: "mobile", typeLabel: "Mobile", year: "2023", size: "2.2K", num: "06", desc: "Habit tracker with streak analytics.", result: "Winner, HackBLR 2023 · 8k downloads.", stack: ["React Native", "Expo"], url: "tidepool · iOS & Android", urlMobile: "tidepool · iOS & Android", bar: "#fff", tilt: 0 },
];
export const featured = [projects[0], projects[1]];

export type Filter = "all" | ProjectType;
export const flags: { id: Filter; label: string; mLabel: string; bg: string; fg: string; rot: number }[] = [
  { id: "all", label: "--type=all", mLabel: "--all", bg: "#FFD23F", fg: "#121212", rot: 1 },
  { id: "product", label: "--type=product", mLabel: "--product", bg: "#FF7AB6", fg: "#121212", rot: -1 },
  { id: "oss", label: "--type=open-source", mLabel: "--oss", bg: "#7CE0B3", fg: "#121212", rot: 1.2 },
  { id: "tools", label: "--type=tools", mLabel: "--tools", bg: "#fff", fg: "#121212", rot: -0.8 },
  { id: "mobile", label: "--type=mobile", mLabel: "--mobile", bg: "#2F47D9", fg: "#fff", rot: 1 },
];

const lh = [38, 55, 47, 72, 60, 88, 66, 94, 80];
export const ledgerBars = (border: number): CSSProperties[] =>
  lh.map((h, i) => ({ flex: 1, height: h + "%", background: i === 7 ? "#FF7AB6" : i % 2 ? "#2F47D9" : "#FFD23F", border: `${(border) / 16}rem solid #121212`, borderRadius: "0.1875rem" }));

function makeAtlasBars(n: number, shift: number, hi: number): CSSProperties[] {
  const ar = rng(42);
  const out: CSSProperties[] = [];
  for (let i = 0; i < n; i++) {
    const h = Math.round(30 + 55 * (0.5 + 0.5 * Math.sin(((i - shift) / n) * Math.PI * 2)) * (0.75 + ar() * 0.25));
    out.push({ flex: 1, height: h + "%", background: i === hi ? "#FF7AB6" : "#2F47D9", border: "0.0938rem solid #121212", borderRadius: "0.125rem" });
  }
  return out;
}
export const atlasBars = makeAtlasBars(24, 6, 14);
export const atlasBarsMobile = makeAtlasBars(18, 5, 10);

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
  { last: false, dir: "lang/", items: ["TypeScript", "Go", "Python"].map(stk) },
  { last: false, dir: "front/", items: ["React", "Next.js", "Tailwind CSS", "Three.js"].map(stk) },
  { last: false, dir: "back/", items: ["Node.js", "GraphQL"].map(stk) },
  { last: false, dir: "data/", items: ["PostgreSQL", "Redis"].map(stk) },
  { last: true, dir: "infra/", items: ["Docker", "AWS"].map(stk) },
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
  { name: "patchwork", desc: "React diff viewer with syntax-aware merges", mDesc: "React diff viewer with syntax-aware merges", lang: "TypeScript", lc: "#2F47D9", stars: "4.8k", bg: "#FFD23F", t: -1, mt: -1 },
  { name: "fathom", desc: "Log search at the speed of grep", mDesc: "Log search at the speed of grep", lang: "Go", lc: "#7CE0B3", stars: "1.1k", bg: "#fff", t: 1, mt: 0.8 },
  { name: "relay-crdt", desc: "Tiny CRDT sync layer for canvases", mDesc: "Tiny CRDT sync layer for canvases", lang: "TypeScript", lc: "#2F47D9", stars: "640", bg: "#7CE0B3", t: -0.6, mt: -0.6 },
  { name: "dotfiles", desc: "zsh, tmux and Neovim — the whole desk, in one command.", mDesc: "zsh, tmux and Neovim — the whole desk.", lang: "Shell", lc: "#FFD23F", stars: "210", bg: "#FF7AB6", t: 1.2, mt: 1 },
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
