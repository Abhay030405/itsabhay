/**
 * Home page data — ported from the renderVals() of Main.dc.html (desktop) and Mobile.dc.html (mobile).
 * Everything here is deterministic so server and client render identically.
 */
import type { ProjectSlug } from "@/data/profile";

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

/* ───────────────────────── github ───────────────────────── */

export const repos = [
  { name: "Orbi-voice-agent-inside-your-PC", desc: "Voice agent that runs your Windows PC and Android phone", mDesc: "Voice agent for your PC and phone", lang: "TypeScript", lc: "#2F47D9", stars: "0", bg: "#FFD23F", t: -1, mt: -1 },
  { name: "moon-vscode-extension", desc: "VS Code coding agent on TrueForge — lands only when you say yes", mDesc: "VS Code coding agent on TrueForge", lang: "TypeScript", lc: "#2F47D9", stars: "0", bg: "#fff", t: 1, mt: 0.8 },
  { name: "Talnex-HACKIIITD", desc: "Browser agent that tests live links and issues proof cards", mDesc: "Browser agent that proves demos work", lang: "Python", lc: "#7CE0B3", stars: "1", bg: "#7CE0B3", t: -0.6, mt: -0.6 },
  { name: "Real-time-AI-video-call-agent", desc: "Vaani: a real-time AI video companion in English and Hinglish", mDesc: "Vaani: real-time AI video companion", lang: "Python", lc: "#7CE0B3", stars: "0", bg: "#FF7AB6", t: 1.2, mt: 1 },
].map((r) => ({ ...r, href: "https://github.com/Abhay030405/" + r.name }));

/* ───────────────────────── achievements ───────────────────────── */

/** Hackathon results from the résumé in public/resume.pdf. */
export const achievements = [
  {
    title: "Second Runner-up",
    event: "Forge-a-thon",
    detail: "Techfest IIT Bombay 2026, for an auditor that checks claims against policy rules.",
  },
  {
    title: "Top 4 Finalist",
    event: "HackIIITD",
    detail: "IIIT Delhi, among 7,000+ participants, for TalNex, an AI validator for résumé projects.",
  },
  {
    title: "First Runner-up",
    event: "HACKATRON",
    detail: "IIITM Gwalior, for a cloud-based platform that makes it easy to deploy applications.",
  },
  {
    title: "Winner",
    event: "Softablitz",
    detail: "Application Club, MNNIT, for Orbi, a hands-free voice agent that controls Windows PCs.",
  },
  {
    title: "Winner",
    event: "Codesangam 2026",
    detail: "CC Club, MNNIT, for a leaf image restoration model that recovers disease details.",
  },
  {
    title: "Winner",
    event: "Codesangam 2025",
    detail: "CC Club, MNNIT, for a machine learning model that detects potholes on roads.",
  },
] as const;
