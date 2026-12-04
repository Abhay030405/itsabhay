import type { CSSProperties, ReactNode } from "react";
import { atlasBars, atlasBarsMobile, ledgerBars, type HomeProject } from "@/data/home";
import { rem } from "@/lib/rem";

/* Faux product screenshots, built in HTML/CSS as in the design. */

const B = "0.125rem solid #121212";
const arrow = (size: number) => (
  <svg aria-hidden="true" width={rem(size)} height={rem(size)} viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none" }}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);
const cursor = (w: number, h: number, fill: string) => (
  <svg aria-hidden="true" width={rem(w)} height={rem(h)} viewBox="0 0 18 20">
    <path d="M2 2l13 7-6 1.5L6 17z" fill={fill} stroke="#121212" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);
const Bars = ({ styles }: { styles: CSSProperties[] }) => (
  <>
    {styles.map((s, i) => (
      <span key={i} style={s} />
    ))}
  </>
);
const CL = ({ n, kind, children }: { n: string; kind?: "add" | "del"; children?: ReactNode }) => (
  <div className={kind ? `cl ${kind}` : "cl"}>
    <i>{n}</i>
    <span>{children}</span>
  </div>
);
const tag = (bg: string, pad: string): CSSProperties => ({ background: bg, border: "0.0938rem solid #121212", borderRadius: "0.25rem", padding: pad });
const sev = (bg: string, pad = "0 0.3125rem"): CSSProperties => ({ background: bg, padding: pad, borderRadius: "0.1875rem" });

/* ───────── featured cards (23.75rem tall) ───────── */

const person = (initials: string, bg: string, name: string, amount: string, rowBg = "#fff") => (
  <div style={{ display: "flex", alignItems: "center", gap: "0.4375rem", fontSize: "0.75rem", border: B, borderRadius: "0.625rem", background: rowBg, padding: "0.375rem 0.5rem" }}>
    <span style={{ width: "1.5rem", height: "1.5rem", borderRadius: "50%", background: bg, border: B, display: "grid", placeItems: "center", fontSize: "0.5625rem", fontWeight: 700, flex: "none" }}>{initials}</span>
    <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden" }}>{name}</span>
    <b>{amount}</b>
  </div>
);
const kpi = (label: string, value: string, bg: string, r: number, pad: string, lf: number, vf: number) => (
  <div style={{ border: B, borderRadius: rem(r), padding: pad, background: bg }}>
    <div className="mono" style={{ fontSize: rem(lf) }}>
      {label}
    </div>
    <b style={{ fontSize: rem(vf) }}>{value}</b>
  </div>
);

export function LedgerlyCard() {
  return (
    <div style={{ display: "flex", height: "100%", background: "#FFFCF2" }}>
      <div style={{ width: "28%", minWidth: "6.875rem", maxWidth: "10.625rem", borderRight: "0.1875rem solid #121212", padding: "1rem 0.75rem", display: "flex", flexDirection: "column", gap: "0.375rem", background: "#fff" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.625rem" }}>
          <span style={{ width: "1.625rem", height: "1.625rem", borderRadius: "0.4375rem", background: "#FFD23F", border: B, display: "grid", placeItems: "center", fontWeight: 700, fontSize: "0.8125rem" }}>L</span>
          <b style={{ fontSize: "0.9375rem" }}>Ledgerly</b>
        </div>
        <span style={{ fontSize: "0.75rem", padding: "0.375rem 0.5625rem", borderRadius: "0.4375rem", background: "#121212", color: "#FFFCF2" }}>Overview</span>
        {["Splits", "Reconcile", "Teams", "Exports"].map((t) => (
          <span key={t} style={{ fontSize: "0.75rem", padding: "0.375rem 0.5625rem" }}>
            {t}
          </span>
        ))}
      </div>
      <div style={{ flex: 1, minWidth: 0, padding: "1.125rem 1.25rem", display: "flex", flexDirection: "column", gap: "0.875rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
          <b style={{ fontSize: "1.125rem", whiteSpace: "nowrap" }}>October close</b>
          <span className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700, background: "#7CE0B3", border: B, borderRadius: "62.4375rem", padding: "0.1875rem 0.625rem", whiteSpace: "nowrap" }}>
            reconciled · 40 min
          </span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "0.625rem" }}>
          {kpi("OWED", "₹1.2L", "#fff", 10, "0.5rem 0.625rem", 10, 20)}
          {kpi("SETTLED", "94%", "#FFD23F", 10, "0.5rem 0.625rem", 10, 20)}
          {kpi("TEAMS", "1,200", "#fff", 10, "0.5rem 0.625rem", 10, 20)}
        </div>
        <div style={{ flex: 1, display: "flex", gap: "0.75rem", minHeight: 0 }}>
          <div style={{ flex: 1.2, minWidth: 0, border: B, borderRadius: "0.625rem", background: "#fff", padding: "0.625rem", display: "flex", alignItems: "flex-end", gap: "0.375rem" }}>
            <Bars styles={ledgerBars(2)} />
          </div>
          <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {person("RK", "#FF7AB6", "Rohan", "₹4,200")}
            {person("AS", "#7CE0B3", "Aisha", "₹1,850")}
            {person("MN", "#FFD23F", "Meera", "settled")}
            {person("SM", "#fff", "Offsite", "review", "#FF7AB6")}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PatchworkCard() {
  return (
    <div style={{ height: "100%", background: "#fff", display: "flex", flexDirection: "column" }}>
      <div className="mono" style={{ display: "flex", gap: "0.625rem", alignItems: "center", padding: "0.625rem 0.875rem", borderBottom: B, fontSize: "0.75rem", whiteSpace: "nowrap" }}>
        <b>src/merge.ts</b>
        <span style={tag("#7CE0B3", "0 0.375rem")}>+24</span>
        <span style={tag("#FF7AB6", "0 0.375rem")}>−9</span>
        <span style={{ marginLeft: "auto" }}>split view · syntax-aware</span>
      </div>
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 0, paddingTop: "0.625rem" }}>
        <div style={{ borderRight: B, minWidth: 0 }}>
          <CL n="11">import {"{ tokenize }"} from &apos;./lex&apos;</CL>
          <CL n="12" />
          <CL n="13">export function merge(a, b) {"{"}</CL>
          <CL n="14" kind="del">{"  const out = diffLines(a, b)"}</CL>
          <CL n="15" kind="del">{"  return out.join('\\n')"}</CL>
          <CL n="16">{"}"}</CL>
          <CL n="17" />
          <CL n="18">export default merge</CL>
          <CL n="19" />
          <CL n="20">{"// v2: AST-aware hunks"}</CL>
        </div>
        <div style={{ minWidth: 0 }}>
          <CL n="11">import {"{ tokenize }"} from &apos;./lex&apos;</CL>
          <CL n="12" kind="add">import {"{ align }"} from &apos;./ast&apos;</CL>
          <CL n="13">export function merge(a, b) {"{"}</CL>
          <CL n="14" kind="add">{"  const ta = tokenize(a)"}</CL>
          <CL n="15" kind="add">{"  const tb = tokenize(b)"}</CL>
          <CL n="16" kind="add">{"  return align(ta, tb).render()"}</CL>
          <CL n="17">{"}"}</CL>
          <CL n="18">export default merge</CL>
          <CL n="19" />
          <CL n="20">{"// v2: AST-aware hunks"}</CL>
        </div>
      </div>
      <span style={{ position: "absolute", right: "1rem", bottom: "1rem", display: "inline-flex", alignItems: "center", gap: "0.375rem", background: "#FFD23F", border: "0.1563rem solid #121212", borderRadius: "0.625rem", padding: "0.4375rem 0.75rem", fontSize: "0.875rem", fontWeight: 700, boxShadow: "0.1875rem 0.1875rem 0 #121212", transform: "rotate(-3deg)" }}>
        <svg aria-hidden="true" width="1rem" height="1rem" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 12l5 5L20 6" />
        </svg>
        conflict auto-resolved
      </span>
    </div>
  );
}

/* ───────── README panel, desktop (21.25rem window) ───────── */

const DiffShort = ({ mobile }: { mobile?: boolean }) => (
  <>
    <CL n="13">export function merge(a, b) {"{"}</CL>
    <CL n="14" kind="del">{"-  const out = diffLines(a, b)"}</CL>
    <CL n="15" kind="del">{"-  return out.join('\\n')"}</CL>
    <CL n="14" kind="add">{"+  const ta = tokenize(a)"}</CL>
    <CL n="15" kind="add">{"+  const tb = tokenize(b)"}</CL>
    <CL n="16" kind="add">{"+  return align(ta, tb).render()"}</CL>
    <CL n="17">{"}"}</CL>
    {!mobile && <CL n="18">export default merge</CL>}
  </>
);

export function ReadmePreview({ id }: { id: HomeProject["id"] }) {
  switch (id) {
    case "ledgerly":
      return (
        <div style={{ display: "flex", height: "100%", background: "#FFFCF2" }}>
          <div style={{ width: "24%", minWidth: "6.25rem", maxWidth: "9.375rem", borderRight: "0.1875rem solid #121212", padding: "0.75rem 0.625rem", display: "flex", flexDirection: "column", gap: "0.3125rem", background: "#fff" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.375rem", marginBottom: "0.5rem" }}>
              <span style={{ width: "1.375rem", height: "1.375rem", borderRadius: "0.375rem", background: "#FFD23F", border: B, display: "grid", placeItems: "center", fontWeight: 700, fontSize: "0.75rem" }}>L</span>
              <b style={{ fontSize: "0.8125rem" }}>Ledgerly</b>
            </div>
            <span style={{ fontSize: "0.6875rem", padding: "0.25rem 0.4375rem", borderRadius: "0.375rem", background: "#121212", color: "#FFFCF2" }}>Overview</span>
            {["Splits", "Reconcile", "Teams"].map((t) => (
              <span key={t} style={{ fontSize: "0.6875rem", padding: "0.25rem 0.4375rem" }}>
                {t}
              </span>
            ))}
          </div>
          <div style={{ flex: 1, minWidth: 0, padding: "0.875rem 1rem", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
              <b style={{ fontSize: "0.9375rem" }}>October close</b>
              <span className="mono" style={{ fontSize: "0.625rem", fontWeight: 700, background: "#7CE0B3", border: B, borderRadius: "62.4375rem", padding: "0.125rem 0.5rem" }}>
                reconciled · 40 min
              </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "0.5rem" }}>
              {kpi("OWED", "₹1.2L", "#fff", 8, "0.375rem 0.5rem", 9, 16)}
              {kpi("SETTLED", "94%", "#FFD23F", 8, "0.375rem 0.5rem", 9, 16)}
              {kpi("TEAMS", "1,200", "#fff", 8, "0.375rem 0.5rem", 9, 16)}
            </div>
            <div style={{ flex: 1, minHeight: 0, border: B, borderRadius: "0.5rem", background: "#fff", padding: "0.5rem", display: "flex", alignItems: "flex-end", gap: "0.3125rem" }}>
              <Bars styles={ledgerBars(2)} />
            </div>
          </div>
        </div>
      );
    case "patchwork":
      return (
        <div style={{ height: "100%", background: "#fff", display: "flex", flexDirection: "column" }}>
          <div className="mono" style={{ display: "flex", gap: "0.5rem", alignItems: "center", padding: "0.5rem 0.75rem", borderBottom: B, fontSize: "0.6875rem", whiteSpace: "nowrap" }}>
            <b>src/merge.ts</b>
            <span style={tag("#7CE0B3", "0 0.3125rem")}>+24</span>
            <span style={tag("#FF7AB6", "0 0.3125rem")}>−9</span>
          </div>
          <div style={{ flex: 1, paddingTop: "0.5rem", minHeight: 0 }}>
            <DiffShort />
          </div>
          <span style={{ position: "absolute", right: "0.875rem", bottom: "0.875rem", display: "inline-flex", alignItems: "center", gap: "0.375rem", background: "#FFD23F", border: B, borderRadius: "0.625rem", padding: "0.3125rem 0.625rem", fontSize: "0.75rem", fontWeight: 700, boxShadow: "0.1875rem 0.1875rem 0 #121212", transform: "rotate(-3deg)" }}>
            conflict auto-resolved
          </span>
        </div>
      );
    case "fathom":
      return (
        <div style={{ height: "100%", background: "#FFFCF2", padding: "1rem 1.125rem", display: "flex", flexDirection: "column" }}>
          <div className="tl">
            <b style={{ color: "#2F47D9" }}>$</b> fathom search &apos;status=500 route=/pay&apos; --since 24h
          </div>
          <div className="tl" style={{ color: "#4A4A4A" }}>
            scanning 10.2 GB across 48 files…
          </div>
          <div className="tl">
            <b>09:41:07</b> <b style={sev("#FF7AB6")}>ERR</b> /pay timeout upstream=razorpay
          </div>
          <div className="tl">
            <b>09:41:09</b> <b style={sev("#FF7AB6")}>ERR</b> /pay 500 retry=2 id=8f3c
          </div>
          <div className="tl">
            <b>11:02:55</b> <b style={sev("#FF7AB6")}>ERR</b> /pay 500 pool exhausted
          </div>
          <div className="tl">
            <b>14:18:30</b> <b style={sev("#FFD23F")}>WRN</b> /pay slow 1.9s p95
          </div>
          <div className="tl">
            <b>16:47:12</b> <b style={sev("#FF7AB6")}>ERR</b> /pay 500 idempotency clash
          </div>
          <div className="tl" style={{ marginTop: "0.5rem" }}>
            <b style={{ background: "#7CE0B3", border: B, padding: "0.0625rem 0.5rem", borderRadius: "0.375rem" }}>312 matches · 10.2 GB in 1.84s</b>
          </div>
          <div className="tl">
            <b style={{ color: "#2F47D9" }}>$</b> <span className="blink" style={{ display: "inline-block", width: "0.5625rem", height: "0.9375rem", background: "#2F47D9", verticalAlign: "middle" }} />
          </div>
        </div>
      );
    case "relay":
      return (
        <div style={{ height: "100%", backgroundColor: "#FFFCF2", backgroundImage: "radial-gradient(#D9D0B6 0.0938rem,transparent 0.0938rem)", backgroundSize: "1.25rem 1.25rem", position: "relative" }}>
          <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
            <path d="M22 44 C 22 56, 26 58, 26 64" fill="none" stroke="#121212" strokeWidth="3" strokeDasharray="6 5" vectorEffect="non-scaling-stroke" />
            <path d="M44 52 C 52 70, 60 70, 66 64" fill="none" stroke="#121212" strokeWidth="3" vectorEffect="non-scaling-stroke" />
          </svg>
          <div style={note("7%", 22, "#FFD23F", -4, 120, 90, 8, 14)}>Q3 roadmap</div>
          <div style={note("34%", 50, "#FF7AB6", 3, 120, 90, 8, 14)}>Ship CRDT sync</div>
          <div style={note("62%", 20, "#7CE0B3", -2, 120, 90, 8, 14)}>Fix cursor jitter</div>
          <div style={{ position: "absolute", left: "12%", top: "11.125rem", width: "10rem", height: "3.375rem", background: "#2F47D9", color: "#fff", border: B, borderRadius: "0.75rem", display: "grid", placeItems: "center", fontSize: "0.9375rem", fontWeight: 700 }}>Launch v2</div>
          <div style={{ position: "absolute", left: "47%", top: "9.375rem", display: "flex", alignItems: "flex-start", gap: "0.125rem" }}>
            {cursor(18, 20, "#FF7AB6")}
            <span style={{ background: "#FF7AB6", border: B, borderRadius: "0.375rem", fontSize: "0.6875rem", fontWeight: 700, padding: "0.0625rem 0.375rem", marginTop: "0.75rem" }}>Priya</span>
          </div>
          <div style={{ position: "absolute", left: "78%", top: "8.75rem", display: "flex", alignItems: "flex-start", gap: "0.125rem" }}>
            {cursor(18, 20, "#7CE0B3")}
            <span style={{ background: "#7CE0B3", border: B, borderRadius: "0.375rem", fontSize: "0.6875rem", fontWeight: 700, padding: "0.0625rem 0.375rem", marginTop: "0.75rem" }}>Sam</span>
          </div>
          <span className="mono" style={{ position: "absolute", right: "0.75rem", bottom: "0.75rem", fontSize: "0.6875rem", fontWeight: 700, background: "#121212", color: "#FFFCF2", borderRadius: "0.5rem", padding: "0.25rem 0.5625rem" }}>
            60 fps · 200 editors
          </span>
        </div>
      );
    case "atlas":
      return (
        <div style={{ height: "100%", background: "#fff", padding: "1.125rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.25rem" }}>
            <span className="node" style={{ background: "#FFD23F" }}>API GW</span>
            {arrow(16)}
            <span className="node" style={{ background: "#FF7AB6" }}>Kafka</span>
            {arrow(16)}
            <span className="node" style={{ background: "#7CE0B3" }}>Lambda</span>
            {arrow(16)}
            <span className="node" style={{ background: "#2F47D9", color: "#fff" }}>S3</span>
          </div>
          <div style={{ flex: 1, display: "flex", gap: "0.75rem", minHeight: 0 }}>
            <div style={{ flex: 1, minWidth: 0, border: B, borderRadius: "0.625rem", padding: "0.625rem", display: "flex", flexDirection: "column", gap: "0.375rem" }}>
              <span className="mono" style={{ fontSize: "0.625rem", fontWeight: 700 }}>
                EVENTS / HOUR
              </span>
              <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: "0.1875rem" }}>
                <Bars styles={atlasBars} />
              </div>
            </div>
            <div style={{ width: "8.125rem", flex: "none", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
              <div style={{ flex: 1, border: B, borderRadius: "0.625rem", padding: "0.5rem 0.625rem", background: "#FFD23F" }}>
                <b style={{ fontSize: "1.625rem", letterSpacing: "-.03em" }}>2.0M</b>
                <div className="mono" style={{ fontSize: "0.625rem" }}>events / day</div>
              </div>
              <div style={{ flex: 1, border: B, borderRadius: "0.625rem", padding: "0.5rem 0.625rem", background: "#7CE0B3" }}>
                <b style={{ fontSize: "1.625rem", letterSpacing: "-.03em" }}>$0.40</b>
                <div className="mono" style={{ fontSize: "0.625rem" }}>per million</div>
              </div>
            </div>
          </div>
        </div>
      );
    case "tidepool":
      return (
        <div style={{ height: "100%", background: "#2F47D9", display: "flex", alignItems: "center", justifyContent: "center", gap: "1.75rem", padding: "0.875rem" }}>
          <div style={{ width: "8.5rem", height: "14.875rem", flex: "none", background: "#FFFCF2", border: "0.1875rem solid #121212", borderRadius: "1.5rem", boxShadow: "0.3125rem 0.3125rem 0 #121212", padding: "0.625rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.375rem" }}>
            <span style={{ width: "2.5rem", height: "0.375rem", borderRadius: "6.1875rem", background: "#121212" }} />
            <span className="mono" style={{ fontSize: "0.625rem", fontWeight: 700, marginTop: "0.25rem" }}>STREAK</span>
            <Ring size={86} />
            <b style={{ fontSize: "0.75rem" }}>days in a row</b>
            <div style={{ display: "flex", gap: "0.1875rem", marginTop: "0.25rem" }}>
              {[1, 1, 1, 1, 1, 0, 0].map((on, i) => (
                <span key={i} style={{ width: "0.75rem", height: "0.75rem", borderRadius: "50%", background: on ? "#7CE0B3" : "#fff", border: B }} />
              ))}
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "1rem", alignItems: "flex-start" }}>
            <span style={badge("#FFD23F", -4, "0.5625rem 0.8125rem", 12, 15)}>HackBLR 2023 · Winner</span>
            <span style={badge("#fff", 3, "0.5625rem 0.8125rem", 12, 15)}>8k downloads</span>
          </div>
        </div>
      );
  }
}

const note = (left: string, top: number, bg: string, rot: number, w: number, h: number, pad: number, fs: number): CSSProperties => ({
  position: "absolute",
  left,
  top,
  width: rem(w),
  height: rem(h),
  background: bg,
  border: B,
  borderRadius: "0.375rem",
  padding: rem(pad),
  fontSize: rem(fs),
  fontWeight: 700,
  transform: `rotate(${rot}deg)`,
  boxShadow: "0.1875rem 0.1875rem 0 #121212",
});
const badge = (bg: string, rot: number, pad: string, r: number, fs: number): CSSProperties => ({
  background: bg,
  border: "0.1875rem solid #121212",
  borderRadius: rem(r),
  padding: pad,
  fontWeight: 700,
  fontSize: rem(fs),
  boxShadow: "0.1875rem 0.1875rem 0 #121212",
  transform: `rotate(${rot}deg)`,
});
const Ring = ({ size }: { size: number }) => (
  <svg aria-hidden="true" width={rem(size)} height={rem(size)} viewBox="0 0 86 86">
    <circle cx="43" cy="43" r="32" fill="none" stroke="#EDE6D3" strokeWidth="10" />
    <circle cx="43" cy="43" r="32" fill="none" stroke="#FF7AB6" strokeWidth="10" strokeDasharray="160 201" transform="rotate(-90 43 43)" />
    <circle cx="43" cy="43" r="37.5" fill="none" stroke="#121212" strokeWidth="1.5" />
    <circle cx="43" cy="43" r="26.5" fill="none" stroke="#121212" strokeWidth="1.5" />
    <text x="43" y="50" textAnchor="middle" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="22" fill="#121212">
      41
    </text>
  </svg>
);

/* ───────── README panel, mobile (14.125rem window) ───────── */

export function ReadmePreviewM({ id }: { id: HomeProject["id"] }) {
  switch (id) {
    case "ledgerly": {
      const row = (ini: string, bg: string, name: string, amt: string) => (
        <div style={{ display: "flex", alignItems: "center", gap: "0.3125rem", fontSize: "0.625rem", border: B, borderRadius: "0.5rem", background: "#fff", padding: "0.1875rem 0.3125rem" }}>
          <span style={{ width: "1.125rem", height: "1.125rem", borderRadius: "50%", background: bg, border: B, display: "grid", placeItems: "center", fontSize: "0.4375rem", fontWeight: 700, flex: "none" }}>{ini}</span>
          <span style={{ flex: 1 }}>{name}</span>
          <b>{amt}</b>
        </div>
      );
      return (
        <div style={{ height: "100%", background: "#FFFCF2", padding: "0.625rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.375rem" }}>
            <b style={{ fontSize: "0.8125rem" }}>October close</b>
            <span className="mono" style={{ fontSize: "0.5625rem", fontWeight: 700, background: "#7CE0B3", border: B, borderRadius: "62.4375rem", padding: "0.0625rem 0.4375rem" }}>
              reconciled · 40 min
            </span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "0.375rem" }}>
            {kpi("OWED", "₹1.2L", "#fff", 8, "0.25rem 0.375rem", 8, 13)}
            {kpi("SETTLED", "94%", "#FFD23F", 8, "0.25rem 0.375rem", 8, 13)}
            {kpi("TEAMS", "1,200", "#fff", 8, "0.25rem 0.375rem", 8, 13)}
          </div>
          <div style={{ flex: 1, display: "flex", gap: "0.4375rem", minHeight: 0 }}>
            <div style={{ flex: 1, minWidth: 0, border: B, borderRadius: "0.5rem", background: "#fff", padding: "0.375rem", display: "flex", alignItems: "flex-end", gap: "0.1875rem" }}>
              <Bars styles={ledgerBars(1.5)} />
            </div>
            <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: "0.3125rem" }}>
              {row("RK", "#FF7AB6", "Rohan", "₹4,200")}
              {row("AS", "#7CE0B3", "Aisha", "₹1,850")}
              {row("MN", "#FFD23F", "Meera", "settled")}
            </div>
          </div>
        </div>
      );
    }
    case "patchwork":
      return (
        <div style={{ height: "100%", background: "#fff", display: "flex", flexDirection: "column" }}>
          <div className="mono" style={{ display: "flex", gap: "0.375rem", alignItems: "center", padding: "0.375rem 0.625rem", borderBottom: B, fontSize: "0.625rem", whiteSpace: "nowrap" }}>
            <b>src/merge.ts</b>
            <span style={tag("#7CE0B3", "0 0.25rem")}>+24</span>
            <span style={tag("#FF7AB6", "0 0.25rem")}>−9</span>
          </div>
          <div style={{ flex: 1, paddingTop: "0.375rem", minHeight: 0 }}>
            <DiffShort mobile />
          </div>
          <span style={{ position: "absolute", right: "0.625rem", bottom: "0.625rem", background: "#FFD23F", border: B, borderRadius: "0.625rem", padding: "0.25rem 0.5625rem", fontSize: "0.6875rem", fontWeight: 700, boxShadow: "0.1875rem 0.1875rem 0 #121212", transform: "rotate(-3deg)" }}>auto-resolved</span>
        </div>
      );
    case "fathom":
      return (
        <div style={{ height: "100%", background: "#FFFCF2", padding: "0.625rem 0.75rem", display: "flex", flexDirection: "column" }}>
          <div className="tl">
            <b style={{ color: "#2F47D9" }}>$</b> fathom search &apos;status=500&apos; --since 24h
          </div>
          <div className="tl" style={{ color: "#4A4A4A" }}>
            scanning 10.2 GB across 48 files…
          </div>
          <div className="tl">
            <b>09:41:07</b> <b style={sev("#FF7AB6", "0 0.25rem")}>ERR</b> /pay timeout upstream
          </div>
          <div className="tl">
            <b>11:02:55</b> <b style={sev("#FF7AB6", "0 0.25rem")}>ERR</b> /pay 500 pool exhausted
          </div>
          <div className="tl">
            <b>14:18:30</b> <b style={sev("#FFD23F", "0 0.25rem")}>WRN</b> /pay slow 1.9s p95
          </div>
          <div className="tl">
            <b>16:47:12</b> <b style={sev("#FF7AB6", "0 0.25rem")}>ERR</b> /pay idempotency clash
          </div>
          <div className="tl" style={{ marginTop: "0.375rem" }}>
            <b style={{ background: "#7CE0B3", border: B, padding: "0 0.375rem", borderRadius: "0.3125rem" }}>312 matches · 10.2 GB in 1.84s</b>
          </div>
          <div className="tl">
            <b style={{ color: "#2F47D9" }}>$</b> <span className="blink" style={{ display: "inline-block", width: "0.5rem", height: "0.8125rem", background: "#2F47D9", verticalAlign: "middle" }} />
          </div>
        </div>
      );
    case "relay":
      return (
        <div style={{ height: "100%", backgroundColor: "#FFFCF2", backgroundImage: "radial-gradient(#D9D0B6 0.0938rem,transparent 0.0938rem)", backgroundSize: "1rem 1rem", position: "relative" }}>
          <div style={note("5%", 14, "#FFD23F", -4, 92, 70, 7, 12)}>Q3 roadmap</div>
          <div style={note("38%", 36, "#FF7AB6", 3, 92, 70, 7, 12)}>Ship CRDT sync</div>
          <div style={{ position: "absolute", left: "8%", top: "7.75rem", width: "7.75rem", height: "2.75rem", background: "#2F47D9", color: "#fff", border: B, borderRadius: "0.75rem", display: "grid", placeItems: "center", fontSize: "0.8125rem", fontWeight: 700 }}>Launch v2</div>
          <div style={{ position: "absolute", left: "56%", top: "7.375rem", display: "flex", alignItems: "flex-start", gap: "0.125rem" }}>
            {cursor(16, 18, "#FF7AB6")}
            <span style={{ background: "#FF7AB6", border: B, borderRadius: "0.375rem", fontSize: "0.625rem", fontWeight: 700, padding: "0.0625rem 0.375rem", marginTop: "0.625rem" }}>Priya</span>
          </div>
          <div style={{ position: "absolute", left: "76%", top: "3.5rem", display: "flex", alignItems: "flex-start", gap: "0.125rem" }}>
            {cursor(16, 18, "#7CE0B3")}
            <span style={{ background: "#7CE0B3", border: B, borderRadius: "0.375rem", fontSize: "0.625rem", fontWeight: 700, padding: "0.0625rem 0.375rem", marginTop: "0.625rem" }}>Sam</span>
          </div>
          <span className="mono" style={{ position: "absolute", right: "0.5rem", bottom: "0.5rem", fontSize: "0.5938rem", fontWeight: 700, background: "#121212", color: "#FFFCF2", borderRadius: "0.5rem", padding: "0.1875rem 0.5rem" }}>
            60 fps · 200 editors
          </span>
        </div>
      );
    case "atlas":
      return (
        <div style={{ height: "100%", background: "#fff", padding: "0.625rem", display: "flex", flexDirection: "column", gap: "0.625rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.1875rem" }}>
            <span className="node" style={{ background: "#FFD23F" }}>API GW</span>
            {arrow(12)}
            <span className="node" style={{ background: "#FF7AB6" }}>Kafka</span>
            {arrow(12)}
            <span className="node" style={{ background: "#7CE0B3" }}>Lambda</span>
            {arrow(12)}
            <span className="node" style={{ background: "#2F47D9", color: "#fff" }}>S3</span>
          </div>
          <div style={{ flex: 1, display: "flex", gap: "0.5rem", minHeight: 0 }}>
            <div style={{ flex: 1, minWidth: 0, border: B, borderRadius: "0.625rem", padding: "0.4375rem", display: "flex", flexDirection: "column", gap: "0.25rem" }}>
              <span className="mono" style={{ fontSize: "0.5313rem", fontWeight: 700 }}>
                EVENTS / HOUR
              </span>
              <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: "0.125rem" }}>
                <Bars styles={atlasBarsMobile} />
              </div>
            </div>
            <div style={{ width: "5.625rem", flex: "none", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <div style={{ flex: 1, border: B, borderRadius: "0.625rem", padding: "0.3125rem 0.5rem", background: "#FFD23F" }}>
                <b style={{ fontSize: "1.1875rem" }}>2.0M</b>
                <div className="mono" style={{ fontSize: "0.5313rem" }}>events / day</div>
              </div>
              <div style={{ flex: 1, border: B, borderRadius: "0.625rem", padding: "0.3125rem 0.5rem", background: "#7CE0B3" }}>
                <b style={{ fontSize: "1.1875rem" }}>$0.40</b>
                <div className="mono" style={{ fontSize: "0.5313rem" }}>per million</div>
              </div>
            </div>
          </div>
        </div>
      );
    case "tidepool":
      return (
        <div style={{ height: "100%", background: "#2F47D9", display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", padding: "0.5rem" }}>
          <div style={{ width: "6.25rem", height: "10.875rem", flex: "none", background: "#FFFCF2", border: "0.1875rem solid #121212", borderRadius: "1.125rem", boxShadow: "0.25rem 0.25rem 0 #121212", padding: "0.5rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.25rem" }}>
            <span style={{ width: "1.875rem", height: "0.3125rem", borderRadius: "6.1875rem", background: "#121212" }} />
            <span className="mono" style={{ fontSize: "0.5rem", fontWeight: 700, marginTop: "0.125rem" }}>STREAK</span>
            <Ring size={66} />
            <b style={{ fontSize: "0.625rem" }}>days in a row</b>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", alignItems: "flex-start" }}>
            <span style={badge("#FFD23F", -4, "0.375rem 0.625rem", 10, 12)}>
              HackBLR 2023
              <br />
              Winner
            </span>
            <span style={badge("#fff", 3, "0.375rem 0.625rem", 10, 12)}>8k downloads</span>
          </div>
        </div>
      );
  }
}
