/** Experience page data — ported verbatim from Experience.dc.html renderVals()/data(). */

export type MetaItem = { k: string; v: string };
export type Metric = { big: string; label: string; sub: string };
export type Quote = { text: string; name: string; title: string; initials: string };
export type DiffLine = ["c" | "+" | "-", string];

type ProjectBase = { name: string; year: string; desc: string; result: string };
export type ShippedProject =
  | (ProjectBase & { kind: "bars"; bars: number[]; hi: number[]; caption: string })
  | (ProjectBase & { kind: "nodes"; nodes: string[]; caption: string })
  | (ProjectBase & { kind: "diff"; lines: DiffLine[] })
  | (ProjectBase & { kind: "spark"; pts: number[]; badge: string; caption: string; fill: string });

export type Role = {
  slug: string;
  hash: string;
  org: string;
  short: string;
  role: string;
  when: string;
  kind: string;
  branch: string;
  initials: string;
  /** Accent colour + text colour on it. */
  c: string;
  tc: string;
  meta: MetaItem[];
  summary: string;
  metrics: Metric[];
  owned: string[];
  projects: ShippedProject[];
  stack: string[];
  learned: string;
  quote: Quote;
};

export const roles: Role[] = [
  {
    slug: "northwind-labs", hash: "9f3c2a1", org: "Northwind Labs", short: "Northwind", role: "Software Engineer II", when: "2024 — Now", kind: "FULL-TIME", branch: "main", initials: "NW", c: "#FFD23F", tc: "#121212",
    meta: [
      { k: "DATES", v: "Mar 2024 — Present · 2 yrs 9 mos" },
      { k: "LOCATION", v: "Bengaluru · hybrid, 3 days in office" },
      { k: "TEAM", v: "Web Platform · 8 engineers" },
      { k: "REPORTED TO", v: "Priya Nair, Engineering Manager" },
    ],
    summary:
      "Northwind Labs runs B2B storefronts for about 600 mid-market brands. I joined Web Platform to own rendering performance and ended up leading the move from a Node SSR monolith to edge rendering on the Next.js App Router and Cloudflare Workers — phased behind flags, service by service, without a single storefront outage.",
    metrics: [
      { big: "−62%", label: "p95 TTFB", sub: "840 ms → 320 ms, all regions" },
      { big: "14", label: "services migrated", sub: "5 phased releases · 0 downtime" },
      { big: "−40%", label: "on-call incidents", sub: "23 → 14 pages a week" },
    ],
    owned: [
      "Designed and led the edge-rendering migration: 14 services moved off the SSR monolith in five flag-gated releases.",
      "Built Cachekeeper, a tag-based invalidation layer (revalidateTag + Redis pub/sub) — merchant price edits go live in under 3 seconds.",
      "Wrote the perf-budget CI check: every PR gets a Lighthouse and WebPageTest run; regressions over 5% block the merge.",
      "Rebuilt on-call from scratch — runbooks, Grafana SLO boards, alert dedupe — and cut weekly pages by 40%.",
      "Migrated 210 design-system components to Tailwind tokens, shrinking shipped CSS from 186 KB to 41 KB.",
      "Mentored three engineers (two promoted) and ran the weekly frontend architecture review.",
    ],
    projects: [
      { name: "Edge Storefront", year: "2025", desc: "Next.js App Router on Cloudflare Workers with streamed product pages and per-region caches.", result: "TTFB 840 → 320 ms", kind: "bars", bars: [92, 88, 95, 84, 40, 36, 33, 30], hi: [4, 5, 6, 7], caption: "p95 TTFB · before | after" },
      { name: "Cachekeeper", year: "2025", desc: "Tag-based cache invalidation service fanning out merchant edits to every edge PoP.", result: "edits live in < 3 s", kind: "nodes", nodes: ["Admin", "Redis", "Edge KV"], caption: "pub/sub · 310 PoPs" },
      { name: "Perf Budget Bot", year: "2024", desc: "GitHub check that posts Lighthouse deltas on every PR and blocks real regressions.", result: "1,900 PRs checked", kind: "diff", lines: [["c", "perf-budget · PR #4412"], ["+", "LCP   1.9s → 1.4s"], ["+", "CLS   0.08 → 0.01"], ["-", "bundle +312 KB  blocked"], ["c", "status: changes requested"]] },
    ],
    stack: ["Next.js", "TypeScript", "Cloudflare Workers", "Redis", "PostgreSQL", "Grafana", "Playwright", "Tailwind CSS"],
    learned:
      "Migrations are a people problem with a technical tail. The feature flags and the Friday demo did more for this project than any clever cache key.",
    quote: { text: "Abhay ships like a senior engineer and communicates like a lead. Our rendering migration landed two weeks early.", name: "Priya Nair", title: "Engineering Manager, Northwind Labs", initials: "PN" },
  },
  {
    slug: "brightline-fintech", hash: "4b7e0d9", org: "Brightline Fintech", short: "Brightline", role: "Software Engineer", when: "2023 — 2024", kind: "FULL-TIME", branch: "brightline", initials: "BF", c: "#FF7AB6", tc: "#121212",
    meta: [
      { k: "DATES", v: "Jul 2023 — Feb 2024 · 8 mos" },
      { k: "LOCATION", v: "Gurugram · on-site" },
      { k: "TEAM", v: "Payments Core · 6 engineers" },
      { k: "REPORTED TO", v: "Karan Mehta, Staff Engineer" },
    ],
    summary:
      "Brightline handles UPI and card payouts for roughly 2,000 small merchants. Finance was reconciling every payout against bank statements in spreadsheets, three days a month. I built the service that does it automatically — parsing bank files, matching them to the ledger, and surfacing only the handful of real mismatches to a human.",
    metrics: [
      { big: "₹40 Cr", label: "reconciled every month", sub: "3 banks + Razorpay settlements" },
      { big: "99.2%", label: "auto-match rate", sub: "up from 71% with the old scripts" },
      { big: "22 min", label: "nightly batch", sub: "down from 3 h 10 m" },
    ],
    owned: [
      "Built the reconciliation service in Go and Postgres, matching ₹40 Cr a month across three banks and Razorpay settlement files.",
      "Designed idempotent double-entry ledger writes with per-merchant advisory locks — zero duplicate payouts since launch.",
      "Wrote parsers for 11 bank statement formats: MT940, four CSV dialects and a PDF path with an OCR fallback.",
      "Shipped the Mismatch Desk, where finance resolves exceptions in four clicks instead of a shared spreadsheet.",
      "Cut the nightly batch from 3 h 10 m to 22 minutes by streaming files and bulk-loading with COPY.",
      "Owned PCI-DSS evidence collection for the payouts surface during the 2023 audit.",
    ],
    projects: [
      { name: "Reconcile Engine", year: "2023", desc: "Streaming matcher that pairs payouts with bank lines using amount, UTR and fuzzy timestamps.", result: "99.2% auto-matched", kind: "nodes", nodes: ["Bank files", "Matcher", "Ledger"], caption: "₹40 Cr / month" },
      { name: "Mismatch Desk", year: "2024", desc: "Internal React tool for finance ops to review, annotate and close reconciliation exceptions.", result: "3 days → 40 min close", kind: "spark", pts: [71, 74, 80, 85, 88, 93, 96, 98, 99, 99], badge: "99.2%", caption: "auto-match rate · 10 weeks", fill: "#FF7AB6" },
      { name: "Statement Parsers", year: "2023", desc: "Typed parser suite with golden-file tests for every bank format we ever received.", result: "11 formats, 0 drift", kind: "diff", lines: [["c", "parse hdfc_2023-11.mt940"], ["+", ":61: 231104 C 48,200.00"], ["+", "utr=HDFC23110488 matched"], ["-", ":86: unknown tag skipped"], ["c", "2,314 lines · 0 errors"]] },
    ],
    stack: ["Go", "PostgreSQL", "Kafka", "React", "TypeScript", "AWS S3 + SQS", "Docker"],
    learned: "Money code wants boring code. Every clever shortcut I took in week one, I paid back with interest during the audit.",
    quote: { text: "The recon service is the one system nobody gets paged for. That is the highest compliment I can give.", name: "Karan Mehta", title: "Staff Engineer, Brightline Fintech", initials: "KM" },
  },
  {
    slug: "open-source", hash: "c21a8f4", org: "Open Source", short: "Open Source", role: "Contributor, Vite & tRPC", when: "2022 — 2023", kind: "OPEN SOURCE", branch: "feature/oss", initials: "OS", c: "#7CE0B3", tc: "#121212",
    meta: [
      { k: "DATES", v: "2022 — 2023 · still merging" },
      { k: "LOCATION", v: "Remote · github.com/Abhay030405" },
      { k: "TEAM", v: "Vite & tRPC upstream · 46 Patchwork contributors" },
      { k: "ROLE", v: "Contributor · maintainer of Patchwork" },
    ],
    summary:
      "It started with a docs fix in tRPC during my final year and turned into a steady habit: reproducing gnarly HMR bugs in Vite, fixing them, and writing them up. Patchwork grew out of frustration with line-based diffs in code review — it is now the side project I maintain with 46 other people.",
    metrics: [
      { big: "34", label: "merged upstream PRs", sub: "7 repos · Vite, tRPC, Next.js" },
      { big: "4.8k", label: "stars on Patchwork", sub: "used by 300+ repos" },
      { big: "1.2M", label: "npm downloads a year", sub: "31 releases · 46 contributors" },
    ],
    owned: [
      "34 merged PRs across 7 upstream repos, including the Vite HMR CSS-order fix (#18342) and abortable SSE subscriptions in tRPC (#6120).",
      "Created and maintain Patchwork — triage, releases, roadmap — 31 releases and 1.2M npm downloads a year.",
      "Triaged 52 issues, mostly flaky HMR reports, each with a minimal reproduction repo.",
      "Authored two RFCs: a per-environment CSS pipeline for Vite (accepted) and a typed SSE reconnect strategy for tRPC.",
      "Wrote the tRPC v10 → v11 links migration guide, now linked from the official docs.",
      "Gave the talk “Diffing ASTs in the browser” at React India 2026.",
    ],
    projects: [
      { name: "Patchwork", year: "2025", desc: "React diff viewer with syntax-aware merges — hunks follow the AST, not the line numbers.", result: "★ 4.8k · 300+ repos", kind: "diff", lines: [["c", "src/merge.ts"], ["-", "const out = diffLines(a, b)"], ["+", "const ta = tokenize(a)"], ["+", "return align(ta, tb).render()"], ["c", "conflict auto-resolved"]] },
      { name: "vite #18342", year: "2026", desc: "Preserve CSS module order during partial HMR updates — fixed a flash of unstyled content.", result: "reported by 40+ users", kind: "bars", bars: [30, 42, 38, 55, 48, 70, 62, 88], hi: [7], caption: "HMR updates / s · large app" },
      { name: "trpc #6120", year: "2026", desc: "Abortable subscriptions over server-sent events, shipped in tRPC v11.2.", result: "+410 −72 · merged", kind: "nodes", nodes: ["client", "SSE", "router"], caption: "AbortSignal end-to-end" },
    ],
    stack: ["TypeScript", "React", "Vite", "tRPC", "Rollup", "Vitest", "GitHub Actions"],
    learned: "A good reproduction is worth more than a good patch. Maintainers merge what they can understand in five minutes.",
    quote: { text: "Abhay’s PRs arrive with a repro, a test and a changelog line. Reviewing them is the easy part of my week.", name: "Mei Tanaka", title: "Co-maintainer, Patchwork", initials: "MT" },
  },
  {
    slug: "dtu", hash: "07d5e3b", org: "Delhi Technological University", short: "DTU", role: "B.Tech, Computer Science", when: "2019 — 2023", kind: "EDUCATION", branch: "tag: v1.0", initials: "DTU", c: "#2F47D9", tc: "#FFFFFF",
    meta: [
      { k: "DATES", v: "Aug 2019 — May 2023 · 4 yrs" },
      { k: "LOCATION", v: "New Delhi · on campus" },
      { k: "COHORT", v: "CSE batch of 2023 · ACM chapter" },
      { k: "RESULT", v: "8.9 CGPA · thesis grade A+" },
    ],
    summary:
      "Four years of algorithms, operating systems and databases — and the place I learned that I like owning things end to end. I ran the ACM chapter’s web team, interned at a logistics startup, won HackBLR with Tidepool, and wrote a thesis on incremental parsing that later became the core of Patchwork.",
    metrics: [
      { big: "8.9", label: "CGPA, B.Tech CSE", sub: "top 5% of the batch" },
      { big: "1st", label: "HackBLR 2023", sub: "Tidepool · 36-hour build" },
      { big: "40k", label: "fest-site visitors", sub: "in 3 days, zero downtime" },
    ],
    owned: [
      "Graduated with an 8.9 CGPA; thesis on incremental parsing for collaborative editors, graded A+.",
      "Led the ACM student chapter web team and rebuilt the fest site that served 40k visitors in three days.",
      "Built Tidepool in React Native and Expo — winner of HackBLR 2023, 8k downloads afterwards.",
      "Summer 2022 intern at Shipwise: route-ETA dashboard in React and Python used by 30 dispatchers.",
      "Teaching assistant for Database Systems for two semesters, 120 students each.",
      "Solved 400+ problems on Codeforces, peaking at Expert (1,820).",
    ],
    projects: [
      { name: "Tidepool", year: "2023", desc: "Habit tracker with streak analytics, built in 36 hours at HackBLR and polished after.", result: "Winner · 8k downloads", kind: "spark", pts: [5, 9, 14, 20, 31, 45, 52, 64, 80, 100], badge: "8k", caption: "downloads · first 10 weeks", fill: "#7CE0B3" },
      { name: "Fest Site", year: "2022", desc: "Static-first Next.js site with a tiny Go API for registrations and live event updates.", result: "40k visitors, 0 downtime", kind: "bars", bars: [20, 34, 58, 96, 88, 72, 40, 26], hi: [3], caption: "visitors / hour · day 1" },
      { name: "Incremental Parser", year: "2023", desc: "Thesis: re-parse only the edited subtree so collaborative editors stay at 60fps.", result: "14× faster re-parse", kind: "diff", lines: [["c", "edit @ line 212"], ["-", "reparse(file)      38 ms"], ["+", "reparse(subtree)  2.7 ms"], ["+", "nodes reused: 97.4%"], ["c", "grade: A+"]] },
    ],
    stack: ["C++", "Python", "Java", "React Native", "Expo", "Next.js", "PostgreSQL", "Linux"],
    learned: "Shipping a hackathon app in 36 hours taught me that scope beats polish — and that the demo is part of the product.",
    quote: { text: "Abhay’s thesis was the rare one that came with a working demo and a benchmark suite.", name: "Dr. Anita Rao", title: "Thesis advisor, Dept. of CSE, DTU", initials: "AR" },
  },
];

/** Summary stickers under the intro. */
export const stats = [
  { k: "TOTAL YEARS", v: "6 yrs", sub: "writing code since 2019 · 3 in industry", bg: "#FFD23F", fg: "#121212", r: -1.5 },
  { k: "COMPANIES", v: "2", sub: "Northwind Labs, Brightline Fintech — plus open source & DTU", bg: "#FF7AB6", fg: "#121212", r: 1.2 },
  { k: "SHIPPED PROJECTS", v: "40+", sub: "12 of them detailed on this page", bg: "#7CE0B3", fg: "#121212", r: -0.8 },
  { k: "UPSTREAM PRS", v: "34", sub: "merged across Vite, tRPC, Next.js & more", bg: "#2F47D9", fg: "#fff", r: 1.4 },
] as const;

/** git blame stack matrix: 2 = used daily, 1 = used often, 0 = not used. Columns follow `roles`. */
export const blameMatrix: [string, [number, number, number, number]][] = [
  ["TypeScript", [2, 1, 2, 0]],
  ["React / Next.js", [2, 1, 2, 1]],
  ["Go", [0, 2, 0, 1]],
  ["Python", [0, 0, 0, 2]],
  ["PostgreSQL", [1, 2, 0, 1]],
  ["Redis", [2, 0, 0, 0]],
  ["Kafka", [0, 1, 0, 0]],
  ["Cloudflare / AWS", [2, 1, 0, 0]],
  ["Vite / tooling", [1, 0, 2, 0]],
  ["C++ / algorithms", [0, 0, 0, 2]],
];

/** Sparkline polyline + area points in a 200×100 viewBox (same maths as the design). */
export function spark(pts: number[]) {
  const n = pts.length;
  const line = pts.map((p, i) => `${((i * 200) / (n - 1)).toFixed(1)},${(100 - p * 0.92).toFixed(1)}`).join(" ");
  return { line, area: `0,100 ${line} 200,100` };
}
