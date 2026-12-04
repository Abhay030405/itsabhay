/** Case-study data for /work/[slug] — ported verbatim from Project.dc.html (renderVals → data()). */
import type { ProjectSlug } from "./profile";

export type CodeLang = "ts" | "go" | "py";

export type Project = {
  id: ProjectSlug;
  file: string;
  name: string;
  num: string;
  typeLabel: string;
  year: string;
  size: string;
  /** Tab / title-bar accent and its foreground. */
  accent: string;
  fg: string;
  oneliner: string;
  result: string;
  /** URL shown in the hero "screenshot" window bar. */
  url: string;
  role: string;
  when: string;
  team: string;
  stack: string[];
  liveLabel: string;
  liveHref: string;
  srcLabel: string;
  srcHref: string;
  problem: string[];
  constraints: string[];
  did: string[];
  arch: { lane: string; nodes: [title: string, sub: string][]; via: string }[];
  archNote: string;
  archTip: string;
  decisions: { choice: string; over: string; trade: string }[];
  /** [key, value, label, sub] */
  results: [string, string, string, string][];
  /** [when, what, note] */
  tl: [string, string, string][];
  /** [heading, text] */
  lessons: [string, string][];
  codeFile: string;
  codeLang: string;
  codeNote: string;
  code: string[];
  lang: CodeLang;
};

export const projects: Project[] = [
      {
        id:'ledgerly', file:'ledgerly.md', name:'Ledgerly', num:'01', typeLabel:'Product', year:'2025', size:'6.4K',
        accent:'#FFD23F', fg:'#121212',
        oneliner:'Expense-splitting & reconciliation for remote teams.',
        result:'Cut month-end reconciliation from 3 days to 40 minutes for 1,200 teams.',
        url:'app.ledgerly.dev/close/oct-2026',
        role:'Founding full-stack engineer', when:'Feb — Nov 2025 · 9 months', team:'4 people · 2 eng, 1 design, 1 PM',
        stack:['Next.js','tRPC','Postgres','Drizzle','BullMQ','Vercel'],
        liveLabel:'app.ledgerly.dev', liveHref:'https://app.ledgerly.dev', srcLabel:'ledgerly-core', srcHref:'https://github.com/Abhay030405/ledgerly-core',
        problem:[
          'Remote teams pay for offsites, SaaS seats and travel on a dozen personal cards in three currencies. At month-end someone in finance downloads every bank statement, opens a spreadsheet and spends three days matching receipts to bank lines by hand.',
          'Splitwise-style apps track who owes whom, but they stop at the IOU. Nothing connected the split to the actual bank movement, so books never closed cleanly and auditors got a ZIP of screenshots.'
        ],
        constraints:['14 bank CSV formats','INR · USD · EUR','append-only, auditable','2 engineers','launch before FY close (Mar)','row-level security per team'],
        did:[
          'Designed the double-entry Postgres schema (journals, postings, splits) with append-only constraints and row-level security per team.',
          'Built the tRPC API — 62 procedures with end-to-end types shared by the Next.js app and the import workers.',
          'Wrote the reconciliation matcher: amount / date / merchant scoring that auto-matches 91% of bank lines and explains every match.',
          'Built a BullMQ import pipeline that normalises 14 bank formats at under 4 s per 10k rows.',
          'Shipped the keyboard-first split editor with optimistic updates and a real undo stack.',
          'Set up CI, preview deploys and zero-downtime Postgres migrations; ran on-call for the first 6 months.'
        ],
        arch:[
          { lane:'CLIENT', nodes:[['Next.js app','RSC · app router'],['Split editor','optimistic · undo']], via:'tRPC' },
          { lane:'API', nodes:[['tRPC router','62 procedures · zod'],['Auth + RLS','team-scoped sessions']], via:'enqueue' },
          { lane:'WORKERS', nodes:[['Import queue','BullMQ · 14 parsers'],['Matcher','scored · explainable']], via:'SQL' },
          { lane:'DATA', nodes:[['Postgres ledger','double-entry · bigint paise'],['Redis','queues · cache'],['S3','receipts · exports']], via:'' }
        ],
        archNote:'A boring, typed monolith with one queue. Every balance is derived from postings, so the dashboard is a query, not a cache.',
        archTip:'all money stored as bigint paise',
        decisions:[
          { choice:'A double-entry ledger in Postgres', over:'One "expenses" table with status flags', trade:'More joins and a steeper schema for new contributors — but every balance is derivable, and an audit became a SQL query instead of a project.' },
          { choice:'tRPC end-to-end types', over:'GraphQL with codegen', trade:'No public API for free; we\'d bolt on REST for integrations later. Worth it: only first-party clients, and renaming a field broke the build instead of production.' },
          { choice:'Scored rules + a human review queue', over:'An ML matching model', trade:'Rules need tuning per bank, but finance could read why something matched — the one thing every customer asked for.' }
        ],
        results:[ ['MONTH-END CLOSE','3d → 40m','faster close','Median across teams, measured from first import to locked books.'], ['ADOPTION','1,200','teams on Ledgerly','Within 8 months of general availability.'], ['AUTOMATION','91%','bank lines auto-matched','The rest land in a review queue with a suggested match.'] ],
        tl:[ ['Feb 2025','Discovery','Interviewed 22 finance leads; mapped 14 bank export formats.'], ['Apr 2025','Ledger + importer alpha','Schema frozen, first 3 banks importing.'], ['Jun 2025','Private beta','40 teams; matcher v1 at 72% auto-match.'], ['Aug 2025','Matcher v2','Merchant normalisation pushes auto-match to 91%.'], ['Nov 2025','General availability','1,200 teams and counting.'] ],
        lessons:[ ['Build the review queue first','We tuned the matcher for six weeks before anyone could correct it. Human corrections turned out to be the best tuning data we had.'], ['Integers for money on day one','We migrated from numeric to bigint paise mid-beta. It cost a weekend and a very careful backfill.'], ['Talk to accountants sooner','Two "obvious" features were things no accountant wanted. One call each would have saved a sprint.'] ],
        codeFile:'server/routers/reconcile.ts', codeLang:'TypeScript',
        codeNote:'The heart of the close: score every bank line against open postings, auto-match above a confidence bar, queue the rest for a human.',
        code:[
          'export const reconcile = t.procedure',
          '  .input(z.object({ teamId: z.string(), month: z.string() }))',
          '  .mutation(async ({ ctx, input }) => {',
          '    const lines = await ctx.db.bankLines(input)',
          '    const results = lines.map((line) => {',
          '      const best = scoreCandidates(line, ctx.ledger)',
          '      // 0.86 = where finance stopped overriding us',
          '      return best.score > 0.86 ? autoMatch(line, best) : queue(line)',
          '    })',
          '    return summarize(results)',
          '  })'
        ], lang:'ts'
      },
      {
        id:'patchwork', file:'patchwork.md', name:'Patchwork', num:'02', typeLabel:'Open source', year:'2025', size:'5.8K',
        accent:'#FF7AB6', fg:'#121212',
        oneliner:'Open-source React diff viewer with syntax-aware merges.',
        result:'4.8k stars, used by 300+ repos.',
        url:'github.com/Abhay030405/patchwork · demo',
        role:'Creator & maintainer', when:'Jan 2025 — now · 23 months', team:'Me + 46 contributors',
        stack:['TypeScript','React','Tree-sitter (WASM)','Web Workers','Vitest'],
        liveLabel:'patchwork.dev', liveHref:'https://patchwork.dev', srcLabel:'Abhay030405/patchwork', srcHref:'https://github.com/Abhay030405/patchwork',
        problem:[
          'Every React diff viewer I tried was line-based. Rename a function or run Prettier and you get a wall of red and green that hides the one line that actually changed.',
          'Three-way merges in browser tools — CMS editors, code review bots, notebook apps — were worse: any overlapping edit became a conflict, even when the two changes touched different syntax nodes.'
        ],
        constraints:['100% client-side','20k-line files','< 40 KB gz core','30+ languages','keyboard + screen reader','no main-thread jank'],
        did:[
          'Wrote the AST-aware diff core: Tree-sitter parses both sides in a Web Worker and aligns syntax nodes before falling back to a Myers line diff.',
          'Designed the public API — <Patchwork />, useMerge() and theming tokens — and kept it stable across 31 releases.',
          'Built virtualised rendering so a 20k-line diff scrolls at 60fps on a 2019 laptop.',
          'Implemented three-way merge that auto-resolves non-overlapping AST edits.',
          'Run releases with changesets, semver and written migration notes for every minor.',
          'Triage issues and mentor contributors: 46 contributors, monthly office hours, a "good first issue" queue that never runs dry.'
        ],
        arch:[
          { lane:'HOST APP', nodes:[['Your React app','any bundler'],['<Patchwork />','headless + themed']], via:'postMessage' },
          { lane:'MAIN THREAD', nodes:[['Virtual list','60fps · 20k lines'],['Hunk renderer','inline + split']], via:'transfer' },
          { lane:'WORKER', nodes:[['Tree-sitter WASM','lazy grammars'],['Node aligner','hash + LCS'],['Myers fallback','line diff']], via:'hunks' },
          { lane:'OUTPUT', nodes:[['Merge result','auto-resolved'],['Conflicts','only real ones']], via:'' }
        ],
        archNote:'Everything expensive happens off the main thread. The React layer only ever renders hunks it is handed.',
        archTip:'grammars lazy-load per language',
        decisions:[
          { choice:'Tree-sitter compiled to WASM', over:'Prism-style regex tokenisers', trade:'+180 KB of grammars (lazy, per language) in exchange for real structure — renames and reformatting stop looking like rewrites.' },
          { choice:'Worker-first architecture', over:'Diffing on the main thread', trade:'An async API surface everywhere and a harder test setup. In return the UI never freezes, even on 20k-line files.' },
          { choice:'Headless core + thin React layer', over:'A React-only monolith', trade:'More packages to version and publish — but the community shipped Vue and Svelte ports without forking the core.' }
        ],
        results:[ ['GITHUB','4.8k','stars','From a Show HN that hit #3 to steady organic growth.'], ['ADOPTION','300+','dependent repos','Including two code-review SaaS products and a docs CMS.'], ['NPM','1.2M','downloads / year','Across core, React and community adapters.'] ],
        tl:[ ['Jan 2025','Weekend prototype','AST alignment working for TypeScript only.'], ['Mar 2025','v0.1 · Show HN #3','1,200 stars in the first week.'], ['Jun 2025','Three-way merge','Non-overlapping AST edits auto-resolve.'], ['Sep 2025','v1.0 headless core','Stable API; React becomes an adapter.'], ['Nov 2026','31 releases','46 contributors, 1.2M downloads a year.'] ],
        lessons:[ ['Write CONTRIBUTING.md before launch','Launch week brought 40 PRs and no guide. Half of them needed the same three review comments.'], ['Benchmarks in CI from day one','A 3× slowdown shipped in v0.7 and nobody noticed for a month.'], ['Say no to options','Every config flag became a support thread. v1.0 deleted eleven of them.'] ],
        codeFile:'core/src/align.ts', codeLang:'TypeScript',
        codeNote:'Pair children by structural hash, recurse into the ones that differ, and only fall back to a line diff when the trees disagree too much to be useful.',
        code:[
          'export function alignNodes(a: SyntaxNode, b: SyntaxNode): Hunk[] {',
          '  const hunks: Hunk[] = []',
          '  const pairs = matchByHash(a.children, b.children)',
          '  for (const [left, right] of pairs) {',
          '    if (!left || !right) hunks.push(insertOrDelete(left, right))',
          '    else if (left.hash !== right.hash) hunks.push(...alignNodes(left, right))',
          '  }',
          '  // too noisy? the trees disagree — fall back to Myers',
          '  return hunks.length > MAX_HUNKS ? myers(a.text, b.text) : hunks',
          '}'
        ], lang:'ts'
      },
      {
        id:'fathom', file:'fathom.md', name:'Fathom CLI', num:'03', typeLabel:'Tools', year:'2024', size:'4.9K',
        accent:'#121212', fg:'#FFD23F',
        oneliner:'Blazing-fast structured log search for the terminal.',
        result:'Searches 10 GB of logs in under 2 seconds.',
        url:'~/fathom — zsh — 140×40',
        role:'Creator, sole engineer → maintainer', when:'Mar — Aug 2024 · 6 months of evenings', team:'Solo · now 12 contributors',
        stack:['Go','mmap','goroutines','pgzip','GoReleaser'],
        liveLabel:'brew install fathom', liveHref:'https://fathom.sh', srcLabel:'Abhay030405/fathom', srcHref:'https://github.com/Abhay030405/fathom',
        problem:[
          'At Brightline, on-call engineers searched multi-gigabyte, gzipped JSON logs over SSH. A typical jq pipeline took four to six minutes per question — during an incident.',
          'Hosted log platforms priced at our volume would have cost more than the service being debugged. We needed grep speed with structured queries, on the box, with nothing to install but a binary.'
        ],
        constraints:['single static binary','no index, no daemon','reads .gz directly','field=value & ranges','< 200 MB RSS','Linux + macOS'],
        did:[
          'Designed the query language (field=value, ranges, regex, --since) and wrote its hand-rolled parser with helpful error messages.',
          'Built the parallel scanner: mmap\'d 64 MB chunks fanned out to one goroutine per core, with line-boundary stitching.',
          'Wrote a zero-allocation JSON field extractor that skips any line the literal prefilter has already ruled out.',
          'Added streaming gzip via pgzip, so compressed archives search at ~70% of raw speed.',
          'Built the output layer — coloured TTY, --json, --count, --histogram — plus shell completions.',
          'Set up GoReleaser, a Homebrew tap and a benchmark suite against ripgrep and jq that runs on every PR.'
        ],
        arch:[
          { lane:'INPUT', nodes:[['Log files','.log · .ndjson · .gz'],['stdin','pipe-friendly']], via:'open' },
          { lane:'PLANNER', nodes:[['Query parser','field=value · ranges'],['Literal extractor','for prefilter']], via:'plan' },
          { lane:'SCANNERS', nodes:[['mmap chunker','64 MB slices'],['Worker pool','1 goroutine / core'],['Prefilter','memchr → JSON']], via:'chan' },
          { lane:'OUTPUT', nodes:[['Merger','time-ordered'],['TTY / JSON','colour · --count']], via:'' }
        ],
        archNote:'No index, no server. Just a planner that is smart about what not to parse, and every core you own.',
        archTip:'95% of lines never get parsed',
        decisions:[
          { choice:'Brute-force scan, no index', over:'A Lucene-style on-disk index', trade:'Every query re-reads the data, but there is zero setup and it works on any file you scp onto the box.' },
          { choice:'Literal prefilter before JSON parsing', over:'Parse every line, then filter', trade:'A more complex query planner — and a 6× speed-up, because most lines are rejected by a memchr.' },
          { choice:'Go', over:'Rust', trade:'A slightly slower inner loop. But my team could read and contribute to it, and it shipped in weeks, not months.' }
        ],
        results:[ ['SPEED','1.84s','to search 10 GB','12-core laptop, warm page cache, 48 files.'], ['VS. JQ','6×','faster on real logs','Same query, same machine, gzipped input.'], ['COMMUNITY','1.1k','GitHub stars','12 contributors and a Homebrew tap.'] ],
        tl:[ ['Mar 2024','First prototype','Single-threaded; already 2× faster than jq.'], ['May 2024','Parallel scanner','10 GB under 2 seconds for the first time.'], ['Jun 2024','Open-sourced','HN front page; 600 stars in a weekend.'], ['Aug 2024','v1.0 + Homebrew','Stable query syntax, shell completions.'], ['2026','12 contributors','Used by on-call teams at four companies I know of.'] ],
        lessons:[ ['Benchmark on real data','Synthetic logs had uniform line lengths, so I optimised the wrong thing for two weeks.'], ['Ship --json first','Everyone piped Fathom into something else. Pretty output mattered less than I thought.'], ['Spec the grammar before the parser','The query language grew by accretion; v1.0 had to break two edge cases.'] ],
        codeFile:'internal/scan/search.go', codeLang:'Go',
        codeNote:'Fan chunks out across cores, reject lines with a cheap literal search, and only then touch the JSON.',
        code:[
          'func Search(files []string, q *Query) <-chan Match {',
          '  out := make(chan Match, 1024)',
          '  var wg sync.WaitGroup',
          '  // one goroutine per 64 MB chunk; scan() prefilters on a literal',
          '  for _, c := range splitChunks(files, 64<<20) {',
          '    wg.Add(1)',
          '    go scan(c, q, out, &wg)',
          '  }',
          '  go func() { wg.Wait(); close(out) }()',
          '  return out',
          '}'
        ], lang:'go'
      },
      {
        id:'relay', file:'relay.md', name:'Relay', num:'04', typeLabel:'Product', year:'2024', size:'5.6K',
        accent:'#7CE0B3', fg:'#121212',
        oneliner:'Realtime collaborative whiteboard with CRDT sync.',
        result:'200 concurrent editors per board, 60fps.',
        url:'relay.board/q3-planning · 200 editing',
        role:'Tech lead, realtime & rendering', when:'Jan — Jul 2024 · 7 months', team:'5 people · 3 eng, 1 design, 1 PM',
        stack:['TypeScript','Yjs','WebSockets','Redis','Canvas2D','Node.js'],
        liveLabel:'relay.board', liveHref:'https://relay.board', srcLabel:'relay-crdt', srcHref:'https://github.com/Abhay030405/relay-crdt',
        problem:[
          'Our whiteboard fell apart past about 30 editors. Last-write-wins sync silently dropped edits, cursors lagged 400 ms behind, and anything drawn on a train was gone when the laptop reconnected.',
          'All-hands planning sessions — the exact moment the product needed to shine — were when it broke the hardest.'
        ],
        constraints:['200 editors / board','60fps on mid-range laptops','offline-first','horizontally scalable','10k objects / board','no data loss, ever'],
        did:[
          'Replaced last-write-wins with Yjs CRDT documents and designed the shape schema on top of Y.Map.',
          'Built the WebSocket gateway in Node with Redis pub/sub fan-out across 6 instances.',
          'Split presence (cursors, selections) into a lossy 20 Hz channel with client-side interpolation.',
          'Rewrote rendering on Canvas2D with dirty-rect redraws and an R-tree for hit-testing.',
          'Added snapshot compaction to Postgres every 500 updates — cold board load fell from 4.1 s to 0.6 s.',
          'Wrote the load-test harness: 200 headless bots drawing in CI on every merge.'
        ],
        arch:[
          { lane:'CLIENTS', nodes:[['Canvas renderer','dirty rects · R-tree'],['Yjs doc','local-first'],['IndexedDB','offline queue']], via:'WSS' },
          { lane:'EDGE', nodes:[['WS gateway ×6','sticky by board'],['Presence','20 Hz · lossy']], via:'pub/sub' },
          { lane:'SYNC', nodes:[['Redis','fan-out · awareness'],['Update log','per board']], via:'compact' },
          { lane:'STORAGE', nodes:[['Compactor','every 500 updates'],['Postgres','snapshots']], via:'' }
        ],
        archNote:'Two channels, two guarantees: document updates never get lost, cursors are allowed to.',
        archTip:'presence never touches the CRDT',
        decisions:[
          { choice:'Yjs CRDT', over:'OT with a central server (ShareDB)', trade:'Bigger documents in memory — but no transform server to scale, and offline editing came for free.' },
          { choice:'A separate presence channel', over:'Cursors stored inside the CRDT', trade:'Two protocols to maintain. The document stays small and its history stays meaningful.' },
          { choice:'Canvas2D renderer', over:'SVG in the DOM', trade:'We built our own hit-testing and an accessibility tree. In return: 60fps at 10k objects.' }
        ],
        results:[ ['CONCURRENCY','200','editors per board','Sustained in load tests and in a 180-person all-hands.'], ['RENDERING','60fps','at 10k objects','On a 2020 MacBook Air and a mid-range Windows laptop.'], ['COLD LOAD','0.6s','to open a board','Down from 4.1 s, thanks to snapshot compaction.'] ],
        tl:[ ['Jan 2024','Spike: Yjs vs ShareDB','Two-week bake-off with real boards.'], ['Feb 2024','Gateway + Redis','Fan-out across 6 instances.'], ['Apr 2024','Canvas renderer','SVG retired; 60fps at 10k objects.'], ['Jun 2024','200-bot load test','Green in CI on every merge.'], ['Jul 2024','Launch to 3k users','Zero lost-edit reports since.'] ],
        lessons:[ ['Presence is a product problem','We spent weeks on cursor smoothness that a "follow me" mode solved in a day.'], ['Build the load test first','Every scaling bug we found was found by the bots, not by users — I wish they had existed in week one.'], ['Watch document size','One board grew to 40 MB from a pasted image. Now blobs go to S3 and the doc stores a pointer.'] ],
        codeFile:'client/src/sync.ts', codeLang:'TypeScript',
        codeNote:'The document syncs through Yjs; presence rides the lossy awareness channel; rendering only redraws what changed.',
        code:[
          'const doc = new Y.Doc()',
          'const shapes = doc.getMap<Shape>(\'shapes\')',
          'const provider = new RelayProvider(`wss://sync.relay.board/${boardId}`, doc)',
          '',
          '// presence rides a separate, lossy channel at 20 Hz',
          'provider.awareness.setLocalStateField(\'cursor\', { x: 0, y: 0 })',
          '',
          'shapes.observeDeep((events) => {',
          '  renderer.markDirty(events.flatMap(boundsOf))',
          '  requestAnimationFrame(renderer.flush)',
          '})'
        ], lang:'ts'
      },
      {
        id:'atlas', file:'atlas.md', name:'Atlas Pipeline', num:'05', typeLabel:'Tools', year:'2023', size:'5.1K',
        accent:'#2F47D9', fg:'#FFFFFF',
        oneliner:'Event ingestion pipeline on AWS.',
        result:'2M events/day at $0.40 per million.',
        url:'atlas · us-east-1 · prod · pipeline graph',
        role:'Backend engineer & owner', when:'Jun — Dec 2023 · 6 months', team:'3 engineers · no dedicated ops',
        stack:['Python','Kafka (MSK)','AWS Lambda','S3 + Parquet','Athena','Terraform'],
        liveLabel:'status dashboard', liveHref:'https://atlas.status.page', srcLabel:'atlas-pipeline', srcHref:'https://github.com/Abhay030405/atlas-pipeline',
        problem:[
          'Product analytics events were written straight into the primary Postgres from the app. At 600k events a day the database spent 30% of its CPU on inserts, and the analytics team waited 24 hours for a nightly dump.',
          'Growth projections said 2M a day within a year. We needed fresh data for analysts and a quiet database for customers — without hiring an ops team.'
        ],
        constraints:['2M events / day','< 5 min freshness','< $1 per million','schema evolution','3-person team','replayable'],
        did:[
          'Designed the event contract: versioned JSON Schemas in a registry, validated at the edge before anything is queued.',
          'Built the ingest API on API Gateway + Lambda with batching (≤ 500) and idempotency keys.',
          'Set up MSK Kafka topics partitioned by tenant, plus a dead-letter topic and replay tooling.',
          'Wrote the Lambda consumers that enrich, dedupe and write hourly-partitioned Parquet to S3.',
          'Wired Athena and the Glue catalog so analysts query with plain SQL within 5 minutes of an event.',
          'Codified everything in Terraform with per-environment stacks and cost alarms in Slack.'
        ],
        arch:[
          { lane:'SOURCES', nodes:[['Web SDK','1.1M / day'],['Mobile SDK','640k / day'],['Services','260k / day']], via:'HTTPS' },
          { lane:'INGEST', nodes:[['API Gateway','batch ≤ 500'],['Validator λ','schema registry']], via:'produce' },
          { lane:'STREAM', nodes:[['Kafka · MSK','64 partitions'],['DLQ topic','0.02% · replay']], via:'consume' },
          { lane:'PROCESS', nodes:[['Enricher λ','geo · user agent'],['Dedupe','event_id · 24h']], via:'write' },
          { lane:'LAKE', nodes:[['S3 Parquet','dt=hourly'],['Athena','SQL · < 5 min']], via:'' }
        ],
        archNote:'Validate at the door, buffer in Kafka, land as Parquet. The database went back to serving customers.',
        archTip:'every event replayable for 7 days',
        decisions:[
          { choice:'Kafka on MSK', over:'Kinesis Data Streams', trade:'More knobs to own. But replay, multiple independent consumers and a portable skill set for the team.' },
          { choice:'Lambda consumers', over:'Always-on ECS workers', trade:'Cold starts and a 15-minute ceiling — accepted for pay-per-use at $0.40 per million events.' },
          { choice:'Parquet on S3 + Athena', over:'A Redshift warehouse', trade:'No ACID updates and slower ad-hoc joins, for roughly 20× cheaper storage. Athena was fast enough.' }
        ],
        results:[ ['THROUGHPUT','2M','events / day','Steady-state, with 4× headroom tested.'], ['COST','$0.40','per million events','All-in: gateway, Kafka, Lambda, S3, Athena.'], ['FRESHNESS','< 5m','event to SQL','Down from 24 hours with nightly dumps.'] ],
        tl:[ ['Jun 2023','Event audit','Catalogued 140 event types; killed 38.'], ['Aug 2023','Registry + ingest API','Schemas versioned; validation at the edge.'], ['Sep 2023','Kafka + consumers','Dual-writing alongside Postgres.'], ['Nov 2023','Cut over','Postgres inserts off; DB CPU down 30%.'], ['Dec 2023','2M / day','Steady state at $0.40 per million.'] ],
        lessons:[ ['Build the DLQ and replay tools first','Our first bad deploy dropped 40k events into a DLQ we could not yet replay.'], ['The schema registry earns its keep','It blocked two breaking changes from mobile releases before they hit the lake.'], ['Fewer partitions','64 was overkill for our volume and made consumer rebalancing slower than it needed to be.'] ],
        codeFile:'consumers/enrich/handler.py', codeLang:'Python',
        codeNote:'Each Lambda batch: validate, drop duplicates by event_id, enrich, land as Parquet, and send rejects to the DLQ.',
        code:[
          'def handler(event, context):',
          '    records = [decode(r) for r in event["records"]]',
          '    valid, bad = partition(records, registry.validate)',
          '',
          '    # idempotency: only keep events we have not landed yet',
          '    fresh = [r for r in valid if seen.claim(r["event_id"])]',
          '',
          '    df = enrich(pd.DataFrame(fresh), geo=True, ua=True)',
          '    write_parquet(df, f"s3://atlas-lake/events/dt={hour()}/")',
          '    dlq.send(bad)',
          '    return {"landed": len(fresh), "rejected": len(bad)}'
        ], lang:'py'
      },
      {
        id:'tidepool', file:'tidepool.md', name:'Tidepool', num:'06', typeLabel:'Mobile', year:'2023', size:'4.4K',
        accent:'#FFD23F', fg:'#121212',
        oneliner:'Habit tracker with streak analytics.',
        result:'Winner, HackBLR 2023 · 8k downloads.',
        url:'tidepool · iOS & Android · v1.4',
        role:'Mobile engineer & co-designer', when:'Feb — Jun 2023 · 36 h + 4 months', team:'3 people · hackathon team',
        stack:['React Native','Expo','SQLite','Reanimated','EAS'],
        liveLabel:'App Store · Play', liveHref:'https://tidepool.app', srcLabel:'Abhay030405/tidepool', srcHref:'https://github.com/Abhay030405/tidepool',
        problem:[
          'Habit apps punish a single miss by resetting your streak to zero — which is exactly the moment most people quit. We wanted to reward momentum instead of perfection.',
          'And it had to exist in 36 hours at HackBLR, then survive real users: offline, on cheap Android phones, with no budget for a backend.'
        ],
        constraints:['36 hours','offline-first','iOS + Android, one codebase','zero backend budget','60fps on low-end Android','no dark patterns'],
        did:[
          'Designed the "tide" model: a decaying score that drains on a miss instead of resetting to zero.',
          'Built the app in Expo: habits, check-ins, the streak ring and a 5-week heatmap.',
          'Made it local-first on SQLite, with a sync-later queue for optional cloud backup.',
          'Animated the tide ring with Reanimated and haptics — 60fps on a ₹9k Android phone.',
          'Pitched the live demo on stage; Tidepool won HackBLR 2023 out of 140 teams.',
          'After the hackathon: shipped to both stores with EAS, added reminders and widgets, reached 8k downloads.'
        ],
        arch:[
          { lane:'UI', nodes:[['Screens','Expo Router'],['Tide ring','Reanimated · haptics']], via:'hooks' },
          { lane:'LOGIC', nodes:[['Tide engine','decay · 0.85 / miss'],['Reminders','local notifications']], via:'SQL' },
          { lane:'DEVICE', nodes:[['SQLite','source of truth'],['Sync queue','retry with backoff']], via:'opt-in' },
          { lane:'CLOUD', nodes:[['Supabase','encrypted backup'],['EAS Update','OTA fixes']], via:'' }
        ],
        archNote:'The phone is the source of truth. The cloud is a backup you can switch off, not a dependency.',
        archTip:'works in airplane mode, always',
        decisions:[
          { choice:'A decaying "tide" score', over:'The classic binary streak', trade:'Harder to explain — it needed an onboarding card. But day-30 retention was 41% vs 18% for the streak variant in our test.' },
          { choice:'Expo managed workflow', over:'Bare React Native', trade:'Fewer native modules to choose from; in return we shipped in 36 hours and fixed bugs over the air.' },
          { choice:'SQLite, local-first', over:'Firebase as the primary store', trade:'We wrote our own sync queue. The app works offline and costs nothing to run.' }
        ],
        results:[ ['HACKBLR 2023','#1','of 140 teams','Judged on the live demo and the tide model.'], ['STORES','8k','downloads','Organic, across iOS and Android.'], ['RETENTION','41%','day-30 retention','vs 18% for the classic-streak variant.'] ],
        tl:[ ['Feb 2023','36-hour build','HackBLR, Bengaluru; demo at hour 35.'], ['Feb 2023','Winner','First place out of 140 teams.'], ['Apr 2023','Store launch','iOS and Android via EAS.'], ['Jun 2023','v1.2','Widgets, reminders, the 5-week heatmap.'], ['Dec 2023','8k downloads','Still running, still free.'] ],
        lessons:[ ['Hackathon code is a prototype','We rewrote the storage layer twice. I would plan the rewrite on day one instead of pretending it would not happen.'], ['Ask about notifications','Our default reminder was the top reason for uninstalls until we made it opt-in.'], ['Accessibility from screen one','Retro-fitting labels onto the animated ring took longer than building the ring.'] ],
        codeFile:'src/lib/tide.ts', codeLang:'TypeScript',
        codeNote:'The whole idea in ten lines: a check-in raises the tide, a miss drains it by 15% — it never snaps back to zero.',
        code:[
          'export function tideScore(checkins: Checkin[], today = startOfDay(new Date())) {',
          '  let score = 0',
          '  for (let d = 30; d >= 0; d--) {',
          '    const day = subDays(today, d)',
          '    const done = checkins.some((c) => isSameDay(c.at, day))',
          '    // a miss drains the tide instead of resetting it to zero',
          '    score = done ? Math.min(100, score + 8) : score * 0.85',
          '  }',
          '  return Math.round(score)',
          '}'
        ], lang:'ts'
      }
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.id === slug);
}

/** Wrapped previous / next projects for the bottom nav cards. */
export function getNeighbours(slug: string): { prev: Project; next: Project } {
  const i = projects.findIndex((p) => p.id === slug);
  const n = projects.length;
  return { prev: projects[(i + n - 1) % n], next: projects[(i + 1) % n] };
}
