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

type HomeProject = {
  id: ProjectSlug;
  name: string;
  typeLabel: string;
  team: string;
  desc: string;
  build: string;
  result: string;
  stack: string[];
  bar: string;
};

export const projects: HomeProject[] = [
  {
    id: "bimaaudit", name: "BimaAudit", typeLabel: "Claim auditor", team: "Team of 3",
    desc: "Checks a health insurance payout against the hospital bill and policy, line by line.",
    build: "I built the claim upload flow and linked each chat to its TrueForge session.",
    result: "Flagged a ₹6,750 shortfall in a synthetic claim.",
    stack: ["Python", "React", "TrueForge", "MCP"], bar: "#85ebbf",
  },
  {
    id: "orbi", name: "Orbi", typeLabel: "Voice agent", team: "Solo",
    desc: "Control a Windows PC and an Android phone by voice.",
    build: "I built the voice loop and logged each action in SQLite so retries can’t run it twice.",
    result: "70+ tools, with undo even after a restart.",
    stack: ["Gemini Live", "Electron", "TypeScript", "SQLite"], bar: "#FFD23F",
  },
  {
    id: "moon", name: "Moon", typeLabel: "Coding agent", team: "Team of 4",
    desc: "A VS Code agent that tests edits in a separate copy before asking you to apply them.",
    build: "I built the MCP tools for code search, edits and commands, plus the backup model switch.",
    result: "Switches models in 10–12 seconds without touching your files.",
    stack: ["TrueForge", "MCP", "TypeScript", "tree-sitter"], bar: "#ff9aca",
  },
  {
    id: "talnex", name: "TalNex", typeLabel: "Browser agent", team: "Team of 4",
    desc: "Checks whether a candidate’s live projects do what their résumé claims.",
    build: "I built the résumé reader, a sandbox for running repositories and the recruiter report.",
    result: "Four projects checked in 9–12 minutes for about $0.45.",
    stack: ["Python", "Playwright", "TinyFish", "Go"], bar: "#7ce0b3",
  },
  {
    id: "vaani", name: "Vaani", typeLabel: "Voice + video agent", team: "Solo",
    desc: "A voice and video companion for 20-minute calls in English or Hinglish.",
    build: "I connected speech, voice and avatar services through LiveKit and built a test suite for each release.",
    result: "Calls can continue with a backup voice if the primary service fails.",
    stack: ["LiveKit", "Python", "Anthropic", "Sarvam"], bar: "#a9baff",
  },
  {
    id: "talkative", name: "Mr. Talkative", typeLabel: "RAG system", team: "Solo",
    desc: "An assistant that checks its answers against the documents you give it.",
    build: "I combined vector search and a knowledge graph, then built a loop to check each claim.",
    result: "Unsupported answers trigger a new search and a revised draft.",
    stack: ["LangGraph.js", "Qdrant", "Neo4j", "Cohere"], bar: "#ffbe82",
  },
  {
    id: "autonomail", name: "Autonomail", typeLabel: "Multi-agent", team: "Solo",
    desc: "Turns a campaign brief into tailored email drafts for different customer groups.",
    build: "I built the campaign editor, backend and LangGraph workflow with a human approval step.",
    result: "Campaigns pause for review before any emails go out.",
    stack: ["LangGraph", "FastAPI", "MongoDB", "Gemini"], bar: "#ffa3a0",
  },
  {
    id: "wayfarer", name: "Wayfarer", typeLabel: "3D vision", team: "Team",
    desc: "Turn a phone video into a 3D indoor map you can explore in a browser.",
    build: "We reconstructed the space with Gaussian splatting and used A* to route around obstacles.",
    result: "Indoor directions with AR arrows and scale accurate to about 1%.",
    stack: ["Gaussian Splatting", "COLMAP", "three.js"], bar: "#8de1e7",
  },
  {
    id: "leyline", name: "Leyline", typeLabel: "Mobile mesh", team: "Team of 3",
    desc: "An Android app that relays SOS messages between nearby phones over Bluetooth.",
    build: "I built the simulator, data layer and device services, including battery-aware relaying.",
    result: "Messages can travel across multiple phones without cell service or internet.",
    stack: ["Kotlin", "Android", "Bluetooth LE"], bar: "#c9b5ff",
  },
  {
    id: "deskaway", name: "DeskAway", typeLabel: "Agent platform", team: "Solo",
    desc: "A planned phone app for directing a desktop agent and approving sensitive actions remotely.",
    build: "I designed the message protocol in JSON Schema and generated Python types from it.",
    result: "Protocol defined. The relay, planner and clients are in development.",
    stack: ["Python", ".NET", "Kotlin", "JSON Schema"], bar: "#ffdc71",
  },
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

export const clubRoles = [
  {
    name: "Student Mentorship Club",
    points: [
      "Hosted Q&A sessions on courses, clubs and campus life.",
      "Checked in with mentors to see where students needed help.",
      "Organised Expanding Origins and wrote practice questions to help students prepare for internship and placement interviews.",
    ],
  },
  {
    name: "Computer Coding Club",
    points: [
      "Organised machine learning and AI hackathons on campus and wrote the problem statements.",
      "Guided juniors as they learned to work with ML models.",
      "Worked on the AI and ML components of college projects.",
    ],
  },
];
