/** /open-source page data — ported from OpenSource.dc.html renderVals(). All derived values are deterministic. */

export type RepoKey = "vite" | "trpc" | "next" | "query" | "biome";
export type PrState = "merged" | "open";

export const repoMeta: Record<RepoKey, { full: string; c: string }> = {
  vite: { full: "vitejs/vite", c: "#FFD23F" },
  trpc: { full: "trpc/trpc", c: "#2F47D9" },
  next: { full: "vercel/next.js", c: "#121212" },
  query: { full: "TanStack/query", c: "#FF7AB6" },
  biome: { full: "biomejs/biome", c: "#7CE0B3" },
};

type RawPr = {
  id: string;
  repo: RepoKey;
  num: string;
  title: string;
  state: PrState;
  month: string;
  add: number;
  del: number;
  files: number;
  branch: string;
  path: string;
  problem: string;
  changes: string[];
  diff: string[];
  rounds: string;
  approvals: string;
  comments: string;
  review: string;
  impact: string;
};

export type DiffLine = { n: string; sg: string; t: string; kind: "hunk" | "del" | "add" | "ctx" };
export type Change = { n: string; t: string; bg: string; fg: string };

export type Pr = Omit<RawPr, "changes" | "diff"> & {
  repoFull: string;
  color: string;
  url: string;
  statusLabel: string;
  barBg: string;
  changes: Change[];
  diff: DiffLine[];
  dAdd: number;
  dDel: number;
};

const RAW: RawPr[] = [
  { id:'18342', repo:'vite', num:'18342', title:'fix(hmr): preserve CSS module order during partial updates', state:'merged', month:'Sep 2026', add:142, del:38, files:4, branch:'fix/hmr-css-order',
    path:'packages/vite/src/client/client.ts',
    problem:'During HMR, an updated CSS module was re-appended to the end of <head>, so a sheet that used to load first could suddenly override everything after it. In large apps that showed up as a flash of unstyled — or wrongly styled — content on every save. 40+ users reported it across three issues.',
    changes:['Tracked the original import order of every CSS module in the client module graph.','On a partial update, re-inserted the sheet before its next sibling instead of appending it.','Kept the fast path: in-place textContent swaps still skip the DOM walk entirely.','Added an e2e playground with 60 interleaved CSS modules to lock the order in.'],
    diff:['@@ -412,9 +412,14 @@ export function updateStyle(id, content)','   let style = sheetsMap.get(id)','   if (style) {','     style.textContent = content','     return','   }','-  style = createStyle(id, content)','-  document.head.appendChild(style)','+  style = createStyle(id, content)','+  const order = cssOrder.indexOf(id)','+  const next = findNextSheet(order)','+  if (next) document.head.insertBefore(style, next)','+  else document.head.appendChild(style)','   sheetsMap.set(id, style)'],
    rounds:'3 review rounds', approvals:'2 approvals', comments:'27 comments',
    review:'Maintainers asked for numbers on a 1,000-module app first — the extra DOM walk cost under 0.3 ms per update, and that settled it. Approved by two core maintainers.',
    impact:'Shipped in Vite 6.0.3. Closed 3 issues reported by 40+ users; no FOUC regressions since.' },
  { id:'17905', repo:'vite', num:'17905', title:'perf(resolve): cache package.json lookups across workspaces', state:'merged', month:'Jun 2026', add:96, del:51, files:5, branch:'perf/pkg-cache',
    path:'packages/vite/src/node/packages.ts',
    problem:'In big pnpm workspaces Vite walked up the directory tree and re-read package.json for every resolved import — the same handful of files, thousands of times, on every cold start.',
    changes:['Added a workspace-wide cache keyed by directory, shared across resolver instances.','Cached every ancestor on the first walk, so sibling packages hit the cache immediately.','Replaced repeated statSync calls with a memoised isFile check.','Evicted entries from the file watcher whenever a package.json changes.'],
    diff:['@@ -88,10 +88,13 @@ export function findNearestPackageData(','   basedir: string,','-  packageCache?: PackageCache,','+  packageCache: PackageCache = workspaceCache,',' ): PackageData | null {','+  const hit = packageCache.get(basedir)','+  if (hit !== undefined) return hit','   while (basedir) {','     const pkgPath = path.join(basedir, \'package.json\')','-    if (tryStatSync(pkgPath)?.isFile()) {','+    if (statCache.isFile(pkgPath)) {','       const data = loadPackageData(pkgPath)','+      cacheAncestors(packageCache, basedir, data)','       return data'],
    rounds:'4 review rounds', approvals:'2 approvals', comments:'34 comments',
    review:'A long thread on invalidation: TTLs vs. watcher events. We landed on watcher-driven eviction, plus a benchmark repo the team now reuses for resolver work.',
    impact:'Cold start 11% faster on 200-package monorepos — about 38k fewer fs calls on the benchmark repo.' },
  { id:'18511', repo:'vite', num:'18511', title:'feat(css): Lightning CSS sourcemaps in dev', state:'open', month:'Nov 2026', add:230, del:40, files:7, branch:'feat/lcss-dev-maps',
    path:'packages/vite/src/node/plugins/css.ts',
    problem:'With css.transformer set to lightningcss, the dev server produced no CSS sourcemaps. Devtools pointed at compiled output instead of your source files, so people quietly switched back to PostCSS.',
    changes:['Passed css.devSourcemap through to Lightning CSS in dev, not only at build time.','Chained the preprocessor input map so Sass → Lightning CSS maps resolve end to end.','Returned the map to the plugin pipeline so HMR updates keep accurate line numbers.','Added tests for nested @import chains and CSS modules.'],
    diff:['@@ -1204,8 +1204,14 @@ async function compileLightningCSS(','   const res = lightning.transform({','     filename: id,','     code: Buffer.from(src),','-    sourceMap: config.command === \'build\' && !!config.build.sourcemap,','+    sourceMap: config.command === \'build\'','+      ? !!config.build.sourcemap','+      : config.css.devSourcemap,','+    inputSourceMap: deps.map ? JSON.stringify(deps.map) : undefined,','   })','-  return { code: res.code.toString() }','+  return {','+    code: res.code.toString(),','+    map: res.map?.toString(),','+  }'],
    rounds:'2 rounds so far', approvals:'1 approval', comments:'19 comments',
    review:'One core approval in; waiting on a second maintainer after splitting the Sass map chaining into its own commit, as requested.',
    impact:'Targeted for Vite 6.1 — first-class devtools for everyone on Lightning CSS.' },
  { id:'6120', repo:'trpc', num:'6120', title:'feat(client): abortable subscriptions over SSE', state:'merged', month:'Apr 2026', add:410, del:72, files:9, branch:'feat/sse-abort',
    path:'packages/client/src/links/httpSubscriptionLink.ts',
    problem:'SSE subscriptions could not be cancelled cleanly. Unsubscribing closed the EventSource, but in-flight reconnect attempts kept firing and server-side handlers leaked until the socket timed out.',
    changes:['Threaded an AbortController through httpSubscriptionLink to every connection attempt.','Forwarded the operation\'s abort signal, so a React unmount tears the stream down.','Completed the observer on teardown so consumers see a final "stopped" state.','Propagated the signal server-side and added tests for reconnect-vs-abort races.'],
    diff:['@@ -54,11 +54,16 @@ export function httpSubscriptionLink(opts) {','     return observable((observer) => {','-      const es = createEventSource(url)','+      const ac = new AbortController()','+      const es = createEventSource(url, { signal: ac.signal })','+      op.signal?.addEventListener(\'abort\', () => ac.abort(), { once: true })','       es.addEventListener(\'message\', (ev) => {','         observer.next({ result: { type: \'data\', data: parse(ev.data) } })','       })','       return () => {','-        es.close()','+        ac.abort()','+        es.close()','+        observer.complete()','       }'],
    rounds:'5 review rounds', approvals:'2 approvals', comments:'41 comments',
    review:'The biggest thread of the lot: API naming, whether abort should complete or error, and a test matrix across Node 18/20 and three browsers. Approved by two core maintainers.',
    impact:'Shipped in tRPC v11.2 and now powers the official SSE example.' },
  { id:'5874', repo:'trpc', num:'5874', title:'docs: v10 → v11 links migration guide', state:'merged', month:'Jan 2026', add:220, del:15, files:11, branch:'docs/v11-links',
    path:'www/docs/migration/v10-to-v11.mdx',
    problem:'After v11 shipped, a lot of blog posts and StackOverflow answers still pointed at /docs/v10/* pages that either 404\'d or showed stale APIs with no hint of what replaced them.',
    changes:['Wrote a v10 → v11 migration guide with side-by-side snippets for every changed API.','Mapped 120+ old URLs to their new homes and added permanent redirects.','Added a link-checker step to the docs CI so it can\'t silently rot again.'],
    diff:['@@ -1,6 +1,15 @@',' ---','-title: Migrating from v10','+title: Migrate from v10 to v11','+slug: /migrate-from-v10-to-v11',' ---','+',"+:::tip",'+Old /docs/v10/* links now redirect here.','+:::','-See the [v10 docs](/docs/v10/react).','+| v10 link          | v11 link             |','+| ----------------- | -------------------- |','+| /docs/v10/react   | /docs/client/react   |','+| /docs/v10/nextjs  | /docs/client/nextjs  |'],
    rounds:'2 review rounds', approvals:'1 approval', comments:'12 comments',
    review:'Quick one: a maintainer suggested grouping redirects by package, which made the table half as long. Approved in two days.',
    impact:'Old-link 404s dropped to near zero; the guide became one of the most-visited docs pages after v11.' },
  { id:'71230', repo:'next', num:'71230', title:'fix(app-router): revalidateTag race when called in parallel', state:'merged', month:'Aug 2026', add:64, del:12, files:3, branch:'fix/revalidate-race',
    path:'packages/next/src/server/web/spec-extension/revalidate.ts',
    problem:'Calling revalidateTag() for several tags at once — say Promise.all inside a server action — could drop invalidations. Each call overwrote the pending promise for the request, so only the last tag actually revalidated.',
    changes:['Stored revalidated tags in a Set so concurrent calls de-duplicate instead of clobbering.','Chained pending revalidations per key rather than overwriting the stored promise.','Added a regression test that fires 50 parallel revalidateTag calls and asserts all land.'],
    diff:['@@ -42,10 +42,14 @@ function revalidate(tags: string[], expression: string) {','   const store = workAsyncStorage.getStore()','-  if (!store.revalidatedTags) store.revalidatedTags = []','-  store.revalidatedTags.push(...tags)','-  store.pendingRevalidates[key] = cache.revalidateTag(tags)','+  store.revalidatedTags ??= new Set()','+  for (const tag of tags) store.revalidatedTags.add(tag)','+  const prev = store.pendingRevalidates[key] ?? Promise.resolve()','+  store.pendingRevalidates[key] = prev.then(() =>','+    cache.revalidateTag(tags)','+  )','   if (!store.pathWasRevalidated) {','     store.pathWasRevalidated = true','   }'],
    rounds:'3 review rounds', approvals:'2 approvals', comments:'22 comments',
    review:'Reviewers asked for a minimal repro app first; once it reproduced on their CI the fix moved fast, and they flagged it for backport themselves.',
    impact:'Backported to Next.js 15.1 — fixed stale pages for apps that revalidate in bulk.' },
  { id:'8011', repo:'query', num:'8011', title:'fix: structural sharing for Map and Set results', state:'merged', month:'Mar 2026', add:88, del:20, files:3, branch:'fix/share-map-set',
    path:'packages/query-core/src/utils.ts',
    problem:'replaceEqualDeep only understood plain objects and arrays. Queries that returned a Map or Set got a brand-new reference on every refetch, re-rendering every subscriber even when nothing had changed.',
    changes:['Taught replaceEqualDeep to compare Map entries and Set members.','Kept the previous reference whenever the contents are equal.','Added type tests plus render-count tests for Map and Set query results.'],
    diff:['@@ -248,7 +248,16 @@ export function replaceEqualDeep(a: any, b: any): any {','   if (a === b) return a','-  // Map and Set fall through to reference equality','+  if (a instanceof Map && b instanceof Map) {','+    if (a.size !== b.size) return b','+    for (const [k, v] of b) {','+      if (!a.has(k) || replaceEqualDeep(a.get(k), v) !== a.get(k)) return b','+    }','+    return a','+  }','+  if (a instanceof Set && b instanceof Set) {','+    return a.size === b.size && [...b].every((v) => a.has(v)) ? a : b','+  }','   const array = isPlainArray(a) && isPlainArray(b)'],
    rounds:'2 review rounds', approvals:'1 approval', comments:'15 comments',
    review:'Discussion was about scope: deep-sharing Map values vs. a shallow check. We shipped the deep version behind the existing structuralSharing flag.',
    impact:'Zero extra renders for Map/Set queries; landed in TanStack Query v5.59.' },
  { id:'4102', repo:'biome', num:'4102', title:'fix(lint): noFloatingPromises false positive in for-await', state:'merged', month:'May 2026', add:57, del:9, files:4, branch:'fix/nfp-for-await',
    path:'crates/biome_js_analyze/src/lint/nursery/no_floating_promises.rs',
    problem:'noFloatingPromises flagged promises consumed by for await…of loops — which are already awaited — so every codebase using async iterators drowned in false positives.',
    changes:['Walked syntax ancestors to detect an enclosing for await statement.','Skipped the diagnostic when the loop itself awaits the promise.','Added snapshot tests for nested and labelled loops.'],
    diff:['@@ -131,6 +131,13 @@ impl Rule for NoFloatingPromises {','     let expression = node.expression().ok()?;','     if !is_promise_expression(ctx.model(), &expression) {','         return None;','     }','+    // `for await (const x of xs)` already awaits each item','+    let in_for_await = node.syntax().ancestors().any(|a| {','+        JsForOfStatement::cast(a).is_some_and(|f| f.await_token().is_some())','+    });','+    if in_for_await {','+        return None;','+    }','-    Some(())','+    Some(()).filter(|_| !is_awaited_in_parent(&node))'],
    rounds:'2 review rounds', approvals:'2 approvals', comments:'9 comments',
    review:'Small and tidy. A maintainer pointed me at an existing ancestor helper, which cut the patch in half. Approved by two maintainers.',
    impact:'Removed a top-reported false positive from the nursery rule before it was promoted to stable.' },
];

const CHANGE_COLS = ["#FFD23F", "#FF7AB6", "#7CE0B3", "#2F47D9"];

function derive(p: RawPr): Pr {
  const m = repoMeta[p.repo];
  const merged = p.state === "merged";
  let o = 0,
    n = 0,
    dA = 0,
    dD = 0;
  const diff: DiffLine[] = p.diff.map((l) => {
    const sg = l.charAt(0);
    if (sg === "@") {
      const mm = /-(\d+)(?:,\d+)? \+(\d+)/.exec(l);
      if (mm) {
        o = +mm[1];
        n = +mm[2];
      }
      return { n: "···", sg: "", t: l, kind: "hunk" };
    }
    const t = l.slice(1);
    if (sg === "-") {
      dD++;
      return { n: String(o++), sg: "−", t, kind: "del" };
    }
    if (sg === "+") {
      dA++;
      return { n: String(n++), sg: "+", t, kind: "add" };
    }
    o++;
    return { n: String(n++), sg: "", t, kind: "ctx" };
  });
  return {
    ...p,
    repoFull: m.full,
    color: m.c,
    url: `https://github.com/${m.full}/pull/${p.num}`,
    statusLabel: merged ? "merged" : "open · in review",
    barBg: merged ? "#7CE0B3" : "#FFD23F",
    changes: p.changes.map((t, i) => ({
      n: String(i + 1),
      t,
      bg: CHANGE_COLS[i % 4],
      fg: i % 4 === 3 ? "#fff" : "#121212",
    })),
    diff,
    dAdd: dA,
    dDel: dD,
  };
}

export const prs: Pr[] = RAW.map(derive);
export const defaultPrId = "18342";

/** Filter chips: [key, label, bg, fg, rotation]. */
export const repoFlags: { key: "all" | RepoKey; label: string; bg: string; fg: string; r: number }[] = [
  { key: "all", label: "All", bg: "#FFD23F", fg: "#121212", r: 1 },
  { key: "vite", label: "vite", bg: "#fff", fg: "#121212", r: -1 },
  { key: "trpc", label: "trpc", bg: "#2F47D9", fg: "#fff", r: 1.2 },
  { key: "next", label: "next.js", bg: "#fff", fg: "#121212", r: -0.8 },
  { key: "query", label: "query", bg: "#FF7AB6", fg: "#121212", r: 1 },
  { key: "biome", label: "biome", bg: "#7CE0B3", fg: "#121212", r: -1.2 },
];
export const statusFlags: { key: "all" | PrState; label: string; bg: string; fg: string; r: number }[] = [
  { key: "all", label: "any", bg: "#fff", fg: "#121212", r: -1 },
  { key: "merged", label: "merged", bg: "#7CE0B3", fg: "#121212", r: 1 },
  { key: "open", label: "open", bg: "#FFD23F", fg: "#121212", r: -0.6 },
];

/** Upstream repo sticker cloud. `repo` set ⇒ the sticker filters the explorer. */
export const cloud: { repo: RepoKey | null; name: string; count: number; bg: string; fg: string; r: number }[] = [
  { repo: "vite", name: "vitejs/vite", count: 12, bg: "#FFD23F", fg: "#121212", r: -3 },
  { repo: "trpc", name: "trpc/trpc", count: 8, bg: "#2F47D9", fg: "#fff", r: 2 },
  { repo: "next", name: "vercel/next.js", count: 4, bg: "#fff", fg: "#121212", r: -1.5 },
  { repo: "query", name: "TanStack/query", count: 4, bg: "#FF7AB6", fg: "#121212", r: 3 },
  { repo: "biome", name: "biomejs/biome", count: 3, bg: "#7CE0B3", fg: "#121212", r: -2.5 },
  { repo: null, name: "vitest-dev/vitest", count: 2, bg: "#fff", fg: "#121212", r: 1.5 },
  { repo: null, name: "honojs/hono", count: 1, bg: "#FFD23F", fg: "#121212", r: -1 },
];

/** Starburst polygon points (stat sticker). */
function burst(cx: number, cy: number, ro: number, ri: number, n: number) {
  const pts: string[] = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? ri : ro;
    const a = (Math.PI * i) / n - Math.PI / 2;
    pts.push((cx + r * Math.cos(a)).toFixed(1) + "," + (cy + r * Math.sin(a)).toFixed(1));
  }
  return pts.join(" ");
}
export const burstPts = burst(91, 91, 88, 68, 14);
export const burstShadow = burst(97, 97, 88, 68, 14);

/* ───────── Maintainer ───────── */
export type ReleaseKind = "major" | "minor" | "patch";
export type Maint = {
  name: string;
  path: string;
  lang: string;
  license: string;
  href: string;
  hrefLabel: string;
  desc: string;
  r: number;
  barBg: string;
  stats: { k: string; v: string; bg: string; fg: string }[];
  chartLabel: string;
  chartNote: string;
  bars: { h: number; bg: string }[];
  rel: { v: string; kind: ReleaseKind; note: string; date: string }[];
};

const mkBars = (v: number[], hi: string, col: string) => {
  const mx = Math.max(...v);
  return v.map((x, i) => ({ h: Math.round((x / mx) * 100), bg: i === v.length - 1 ? hi : col }));
};
const rel = (rows: [string, ReleaseKind, string, string][]) => rows.map(([v, kind, note, date]) => ({ v, kind, note, date }));

export const releaseKindBg: Record<ReleaseKind, string> = { major: "#FF7AB6", minor: "#FFD23F", patch: "#7CE0B3" };

export const maint: Maint[] = [
  {
    name: "Patchwork", path: "~/Abhay030405/patchwork", lang: "TypeScript", license: "MIT",
    href: "https://github.com/Abhay030405/patchwork", hrefLabel: "Abhay030405/patchwork",
    desc: "React diff viewer with syntax-aware merges. Used by 300+ repos, from code-review tools to CMS changelogs.",
    r: -0.6, barBg: "#FF7AB6",
    stats: [
      { k: "STARS", v: "★ 4.8k", bg: "#FFD23F", fg: "#121212" },
      { k: "CONTRIBUTORS", v: "46", bg: "#fff", fg: "#121212" },
      { k: "RELEASES", v: "31", bg: "#7CE0B3", fg: "#121212" },
      { k: "NPM DOWNLOADS / YR", v: "1.2M", bg: "#2F47D9", fg: "#fff" },
    ],
    chartLabel: "NPM DOWNLOADS / MONTH · 2026", chartNote: "68k → 131k",
    bars: mkBars([68, 72, 79, 84, 88, 95, 101, 108, 112, 118, 124, 131], "#FF7AB6", "#2F47D9"),
    rel: rel([
      ["v3.4.0", "minor", "Word-level inline diffs", "Nov 2026"],
      ["v3.3.2", "patch", "Fix CRLF hunks on Windows", "Oct 2026"],
      ["v3.3.0", "minor", "Virtualised 50k-line files", "Sep 2026"],
      ["v3.2.0", "minor", "Shiki themes + RSC support", "Jul 2026"],
      ["v3.0.0", "major", "AST-aware merge engine", "Apr 2026"],
    ]),
  },
  {
    name: "Fathom", path: "~/Abhay030405/fathom", lang: "Go", license: "Apache-2.0",
    href: "https://github.com/Abhay030405/fathom", hrefLabel: "Abhay030405/fathom",
    desc: "Structured log search for the terminal — 10 GB in under two seconds. Smaller, sharper, and mostly maintained on weekends.",
    r: 0.6, barBg: "#7CE0B3",
    stats: [
      { k: "STARS", v: "★ 1.1k", bg: "#FFD23F", fg: "#121212" },
      { k: "CONTRIBUTORS", v: "12", bg: "#fff", fg: "#121212" },
      { k: "RELEASES", v: "18", bg: "#FF7AB6", fg: "#121212" },
      { k: "BREW INSTALLS / YR", v: "40k", bg: "#121212", fg: "#FFD23F" },
    ],
    chartLabel: "BREW INSTALLS / MONTH · 2026", chartNote: "2.1k → 4.1k",
    bars: mkBars([2.1, 2.4, 2.6, 2.9, 3.0, 3.2, 3.3, 3.5, 3.6, 3.8, 3.9, 4.1], "#FF7AB6", "#7CE0B3"),
    rel: rel([
      ["v1.6.0", "minor", "--since / --until time windows", "Oct 2026"],
      ["v1.5.1", "patch", "Fix gzip stream EOF", "Aug 2026"],
      ["v1.5.0", "minor", "JSON field projections", "Jun 2026"],
      ["v1.4.0", "minor", "Parallel mmap scanner", "Feb 2026"],
      ["v1.0.0", "major", "Stable query syntax", "Sep 2025"],
    ]),
  },
];

export const duties = [
  { cmd: "$ gh issue triage", n: "01", big: "48h", unit: "MAX TIME TO FIRST LABEL", title: "Triage", body: "Every new issue gets a label, a repro request or a reproduction within two days — or a kind close with the reason. ~30 a month on Patchwork, plus 52 triaged upstream this year.", bg: "#FFD23F", fg: "#121212", nb: "#fff", r: -0.8 },
  { cmd: "$ changeset version", n: "02", big: "31", unit: "RELEASES · 0 REVERTED", title: "Releases", body: "Changesets and a release train every two to four weeks. Semver taken seriously, migration notes for every minor, and canary builds for anything risky.", bg: "#fff", fg: "#121212", nb: "#7CE0B3", r: 0.6 },
  { cmd: "$ gh pr review", n: "03", big: "120+", unit: "COMMUNITY PRs REVIEWED", title: "Reviews", body: "Median first response in 19 hours. Nine first-time contributors have come back for a second PR — the number I'm proudest of.", bg: "#FF7AB6", fg: "#121212", nb: "#FFD23F", r: -0.5 },
];

export const rfcs = [
  { file: "rfcs/vite-per-env-css.md", where: "vitejs/vite · RFC · 2026", status: "accepted", title: "Vite: per-environment CSS pipeline", cta: "Read the RFC", href: "https://github.com/vitejs/vite/discussions",
    body: "Let each Environment API target — client, SSR, edge — own its CSS transform chain, so edge bundles stop paying for client-only PostCSS work and SSR can skip CSS entirely.",
    meta: ["64 comments", "accepted Jul 2026", "landing in 6.x"], bg: "#FFD23F", sbg: "#7CE0B3", r: -0.8 },
  { file: "rfcs/trpc-sse-reconnect.md", where: "trpc/trpc · RFC · 2026", status: "in discussion", title: "tRPC: typed SSE reconnect strategy", cta: "Join the discussion", href: "https://github.com/trpc/trpc/discussions",
    body: "A typed reconnect option for SSE subscriptions — backoff, lastEventId resume and per-procedure overrides, all inferred from the router so clients can't get it wrong.",
    meta: ["38 comments", "opened Sep 2026", "follows #6120"], bg: "#FF7AB6", sbg: "#FFD23F", r: 0.7 },
];

/* ───────── Heatmap (seeded — identical on server and client) ───────── */
export type HeatCell = { kind: "hidden" | "future" | "day"; mark: boolean; level: number; label: string };

function buildHeat() {
  let a = 2026;
  const rng = () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const start = Date.UTC(2025, 11, 28),
    today = Date.UTC(2026, 11, 4);
  const marks: Record<string, string> = {
    "0-14": "merged trpc/trpc#5874", "2-11": "merged TanStack/query#8011", "3-22": "merged trpc/trpc#6120",
    "4-20": "merged biomejs/biome#4102", "5-9": "merged vitejs/vite#17905", "7-6": "merged vercel/next.js#71230",
    "8-18": "merged vitejs/vite#18342", "10-12": "opened vitejs/vite#18511",
  };
  type Day = { d: Date; in26: boolean; fut: boolean; c: number; mark: string };
  const days: Day[] = [];
  for (let i = 0; i < 371; i++) {
    const d = new Date(start + i * 864e5);
    const in26 = d.getUTCFullYear() === 2026,
      fut = d.getTime() > today;
    let c = 0;
    if (in26 && !fut) {
      const wd = d.getUTCDay();
      const base = wd === 0 || wd === 6 ? 0.55 : 1;
      const wave = Math.max(0.15, Math.sin(i / 11) * 0.6 + 0.7) * (d.getUTCMonth() === 8 ? 1.5 : 1);
      c = rng() < 0.22 ? 0 : Math.floor(Math.pow(rng(), 1.5) * 8 * base * wave);
    }
    days.push({ d, in26, fut, c, mark: in26 ? marks[d.getUTCMonth() + "-" + d.getUTCDate()] || "" : "" });
  }
  const live = days.filter((x) => x.in26 && !x.fut);
  const S = live.reduce((s, x) => s + x.c, 0) || 1;
  live.forEach((x) => {
    x.c = Math.floor((x.c * 600) / S);
    if (x.mark && x.c < 4) x.c = 4;
  });
  let rem = 612 - live.reduce((s, x) => s + x.c, 0);
  const sorted = live.slice().sort((p, q) => q.c - p.c);
  let k = 0;
  while (rem > 0) {
    sorted[k % 50].c++;
    rem--;
    k++;
  }
  let guard = 0;
  while (rem < 0 && guard++ < 5000) {
    const tgt = sorted[k % 50];
    if (tgt.c > 4) {
      tgt.c--;
      rem++;
    }
    k++;
  }
  const M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const W = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const cells: HeatCell[] = days.map((x) => {
    const lv = x.c === 0 ? 0 : x.c < 2 ? 1 : x.c < 4 ? 2 : x.c < 6 ? 3 : 4;
    const when = W[x.d.getUTCDay()] + ", " + M[x.d.getUTCMonth()] + " " + x.d.getUTCDate();
    if (!x.in26) return { kind: "hidden", mark: false, level: 0, label: "" };
    if (x.fut) return { kind: "future", mark: false, level: 0, label: when + " · not yet" };
    const pr = Math.round(x.c * 0.31),
      rv = Math.round(x.c * 0.46),
      is = Math.max(0, x.c - pr - rv);
    const label =
      when + " · " + x.c + " contribution" + (x.c === 1 ? "" : "s") +
      (x.c ? " (" + rv + " review" + (rv === 1 ? "" : "s") + ", " + pr + " PR, " + is + " issue" + (is === 1 ? "" : "s") + ")" : "") +
      (x.mark ? " · " + x.mark : "");
    return { kind: "day", mark: !!x.mark, level: lv, label };
  });
  const months = M.map((t, mi) => ({ t, col: Math.floor((Date.UTC(2026, mi, 1) - start) / 864e5 / 7) + 1 }));
  return { cells, months };
}

export const heat = buildHeat();
export const heatColors = ["#EDE6D3", "#7CE0B3", "#FFD23F", "#FF7AB6", "#2F47D9"];
