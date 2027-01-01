/**
 * The "screenshot" drawn for each project: an agent log, the pipeline it runs and three numbers.
 * Each log is a sample run built from what the project's own README and code say it does.
 * Used by the case-study hero (hero-visuals.tsx).
 */
import type { ProjectSlug } from "./profile";

/** cmd = a typed command, dim = system note, out = plain output, ok / warn / err = status chips. */
export type ScreenLine = ["cmd" | "dim" | "out" | "ok" | "warn" | "err", string];

export type Screen = {
  /** Text in the window's address pill. */
  title: string;
  lines: ScreenLine[];
  /** The tilted sticker on top of the screenshot. */
  badge: string;
  /** The pipeline, left to right. */
  flow: string[];
  /** [label, value, background] */
  stats: [string, string, string][];
};

export const screens: Record<ProjectSlug, Screen> = {
  orbi: {
    title: "orbi · desktop voice agent · windows",
    lines: [
      ["dim", "wake word heard: \"hey orbi\" (sherpa-onnx, on device)"],
      ["cmd", "open docker, open vs code and set the volume to 30"],
      ["out", "plan  open_app(docker) → open_app(code) → set_volume(30)"],
      ["ok", "open_app docker   ledger #412  verified: window focused"],
      ["ok", "open_app code     ledger #413  verified: window focused"],
      ["ok", "set_volume 30     ledger #414  verified: volume = 30"],
      ["warn", "link dropped · resuming session · outbox holds 1 call"],
      ["out", "retry set_volume(30) → same idempotency key → skipped"],
      ["cmd", "undo that"],
      ["ok", "volume back to 55 · undo recorded in ledger"],
    ],
    badge: "exactly-once tool calls",
    flow: ["Wake word", "Gemini Live", "Gatekeeper", "Tools", "Ledger"],
    stats: [
      ["TOOLS", "70+", "#FFD23F"],
      ["DEVICES", "PC + phone", "#7CE0B3"],
      ["API KEYS", "0", "#fff"],
    ],
  },
  moon: {
    title: "moon · vs code agent · trueforge",
    lines: [
      ["cmd", "/agent add rate limiting to the login route"],
      ["dim", "scout: picked 4 files from the project map (tree-sitter)"],
      ["out", "read   app/auth/routes.py · app/limits.py"],
      ["out", "edit   2 files in the hidden copy"],
      ["out", "run    pytest -q  (hidden copy)"],
      ["ok", "tests passed · 3 hunks ready for review"],
      ["warn", "main model: no reply in 12 s → switched to backup"],
      ["dim", "circuit breaker open · probing main model in background"],
      ["ok", "review: accept 3 / 3 hunks · apply with backup"],
    ],
    badge: "lands only when you say yes",
    flow: ["VS Code", "TrueForge loop", "MCP tools", "Hidden copy", "Diff review"],
    stats: [
      ["MAIN", "Claude", "#FFD23F"],
      ["BACKUP", "DeepSeek", "#7CE0B3"],
      ["FAILOVER", "~10–12 s", "#fff"],
    ],
  },
  talnex: {
    title: "talnex · proof card · live browser agent",
    lines: [
      ["dim", "claims read: resume bullets → one claim per feature"],
      ["out", "plan   sign up → add expense → export CSV"],
      ["out", "browse tinyfish session #27 · screenshot every step"],
      ["ok", "works           sign up and log in"],
      ["ok", "works           add an expense"],
      ["warn", "partly works    export to CSV"],
      ["dim", "could not test  payment checkout (never pays live)"],
      ["out", "copy check · originality · coding profiles"],
      ["ok", "proof report ready · 9–12 min · ~$0.45"],
    ],
    badge: "proof, not promises",
    flow: ["Claims", "Test plan", "Browser agent", "Proof checks", "Proof card"],
    stats: [
      ["PER RESUME", "~$0.45", "#FFD23F"],
      ["MODEL CALLS", "~480", "#7CE0B3"],
      ["TIME", "9–12 min", "#fff"],
    ],
  },
  vaani: {
    title: "vaani · livekit room · ap-south-1",
    lines: [
      ["dim", "room joined · avatar on · 20:00 session clock started"],
      ["out", "stt     sarvam · english + hinglish"],
      ["out", "rules   crisis / age / wrap-up check (plain code, no AI)"],
      ["out", "brain   anthropic · skill: open conversation"],
      ["out", "voice   cartesia (backup: sarvam bulbul)"],
      ["warn", "brain slow → filler clip \"hmm...\" while waiting"],
      ["ok", "turn done · timing + cost per vendor logged"],
      ["dim", "memory: session log + redis cache · \"forget that\" honoured"],
    ],
    badge: "face-to-face, in Hinglish",
    flow: ["Speech in", "Rules check", "Brain", "Voice", "Avatar"],
    stats: [
      ["SESSION", "20 min", "#FFD23F"],
      ["LANGUAGES", "EN · Hinglish", "#7CE0B3"],
      ["SKILLS", "5", "#fff"],
    ],
  },
  talkative: {
    title: "talkative · self-correcting RAG api",
    lines: [
      ["cmd", "POST /query  \"who approved the Q3 vendor change?\""],
      ["dim", "classify: relational · multi-hop → 2 sub-queries"],
      ["out", "retrieve  qdrant dense + sparse ∥ neo4j graph"],
      ["out", "fuse      weighted RRF → cohere rerank → top 8"],
      ["out", "generate  answer with inline citations [1][3]"],
      ["err", "critique  1 claim not grounded → rewrite query"],
      ["out", "retry     re-retrieve with missing-context hints"],
      ["ok", "critique passed · faithful + relevant · cached"],
    ],
    badge: "checks itself before it answers",
    flow: ["Classify", "Hybrid retrieve", "Rerank", "Generate", "Critique"],
    stats: [
      ["STORES", "Qdrant + Neo4j", "#FFD23F"],
      ["EVAL", "Ragas", "#7CE0B3"],
      ["CACHE", "Redis", "#fff"],
    ],
  },
  autonomail: {
    title: "autonomail.dev · campaign engine",
    lines: [
      ["cmd", "start campaign \"spring launch\""],
      ["ok", "parse_brief          product · audience · goal"],
      ["ok", "segmentation         RFM micro-segments, scored"],
      ["ok", "strategy             send times · A/B variants"],
      ["ok", "content_generation   subject + body per variant"],
      ["warn", "approval             PENDING_APPROVAL · waiting for you"],
      ["dim", "graph paused · state checkpointed in MongoDB"],
      ["ok", "approved → execution · sends scheduled"],
    ],
    badge: "a human approves every send",
    flow: ["Brief", "Segments", "Strategy", "Content", "Approval", "Send"],
    stats: [
      ["GRAPH NODES", "6", "#FFD23F"],
      ["RETRIES", "3 / node", "#7CE0B3"],
      ["LLM", "Gemini 2.5", "#fff"],
    ],
  },
  wayfarer: {
    title: "wayfarer · walkable digital twin",
    lines: [
      ["cmd", "python pipeline/wayfarer.py walk.mp4 --name home"],
      ["out", "frames   sharp-frame picker (Laplacian blur reject)"],
      ["out", "sfm      COLMAP · GPU SIFT · loop closure"],
      ["out", "train    gaussian splatting (gsplat)"],
      ["out", "scale    ArUco marker · ~1% error"],
      ["out", "navgrid  floor RANSAC · walls · walkable cells"],
      ["out", "pois     COCO detector → beds, sofas, TVs in 3D"],
      ["ok", "twin ready · PSNR/SSIM/LPIPS shipped with scene"],
    ],
    badge: "Google Maps, but indoors",
    flow: ["Phone video", "COLMAP", "Splatting", "Navgrid", "Web twin"],
    stats: [
      ["SCALE", "~1%", "#FFD23F"],
      ["SOG vs PLY", "~11× smaller", "#7CE0B3"],
      ["ROUTING", "A*", "#fff"],
    ],
  },
  leyline: {
    title: "leyline · offline BLE mesh SOS",
    lines: [
      ["warn", "SOS raised from quick-settings tile"],
      ["out", "location  fix attached · packet signed (keystore)"],
      ["out", "chunk     MTU − 3 → ~180 byte chunks"],
      ["out", "relay     hop 1 → hop 2 → hop 3 (no internet)"],
      ["dim", "battery 12% on node C → stops relaying for others"],
      ["ok", "delivered · alarm + notification on rescuer phone"],
      ["dim", "mesh-sim: virtual nodes replay the same packet on a laptop"],
    ],
    badge: "works with zero bars",
    flow: ["SOS tile", "Sign", "Chunk", "BLE hops", "Rescuer"],
    stats: [
      ["NETWORK", "none needed", "#FFD23F"],
      ["CHUNK", "~180 B", "#7CE0B3"],
      ["LANGUAGE", "Kotlin", "#fff"],
    ],
  },
  bimaaudit: {
    title: "bimaaudit · synthetic claim",
    lines: [
      ["cmd", "audit sample-settlement-pdf"],
      ["out", "Hospital bill       ₹78,000"],
      ["out", "Insurer paid        ₹37,350"],
      ["dim", "Room deduction applies to surgery, excludes pharmacy"],
      ["out", "After co-pay        ₹44,100"],
      ["warn", "Shortfall           ₹6,750"],
      ["ok", "Draft ready for review · nothing sent"],
    ],
    badge: "demo claim",
    flow: ["Upload", "Bill", "Policy", "Audit", "Review"],
    stats: [
      ["PAID", "₹37,350", "#fff"],
      ["PAYABLE", "₹44,100", "#7CE0B3"],
      ["GAP", "₹6,750", "#FFD23F"],
    ],
  },
  deskaway: {
    title: "deskaway · run your desktop from your phone",
    lines: [
      ["cmd", "task: \"tidy downloads into folders by type\""],
      ["out", "agent   task → ordered checklist"],
      ["out", "tier    how reversible is each step?"],
      ["warn", "step 4 can't be undone → approval sent to phone"],
      ["out", "desktop executes · journal records every step"],
      ["err", "step 6 failed → replan from step 6"],
      ["dim", "status: early build — protocol defined, rest in progress"],
    ],
    badge: "in design",
    flow: ["Phone", "Relay", "Planner", "Approval", "Windows host"],
    stats: [
      ["REPOS", "8", "#FFD23F"],
      ["CLIENTS", ".NET · Kotlin", "#7CE0B3"],
      ["STATUS", "early", "#fff"],
    ],
  },
};
