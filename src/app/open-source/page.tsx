import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { OssFilterProvider } from "@/components/open-source/filter-context";
import { RepoCloud } from "@/components/open-source/repo-cloud";
import { PrExplorer } from "@/components/open-source/pr-explorer";
import { Heatmap } from "@/components/open-source/heatmap";
import { burstPts, burstShadow, duties, maint, releaseKindBg, rfcs } from "@/data/open-source";
import "@/styles/open-source.css";

export const metadata: Metadata = {
  title: "Open source",
  description: "Abhay's open-source work: merged pull requests to Vite, tRPC and Next.js, the projects he maintains, RFCs and talks.",
  alternates: { canonical: "/open-source" },
};

const v = (r: number, rest: CSSProperties = {}) => ({ "--r": `${r}deg`, ...rest }) as CSSProperties;

const Dots = ({ c = ["#FF7AB6", "#FFD23F", "#7CE0B3"] }: { c?: [string, string, string] }) => (
  <>
    {c.map((d, i) => (
      <span key={i} className="dot" style={{ background: d }} />
    ))}
  </>
);

const bigBtn = (bg: string, fg = "#121212"): CSSProperties => ({
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: 10,
  minHeight: 52,
  padding: "0 22px",
  background: bg,
  color: fg,
  border: "3px solid #121212",
  borderRadius: 14,
  fontWeight: 700,
  fontSize: 18,
  boxShadow: "5px 5px 0 #121212",
});

const ctaBtn = (bg: string): CSSProperties => ({
  ...bigBtn(bg),
  justifyContent: "space-between",
  minHeight: 56,
});

const smallBtn = (bg: string, fg = "#121212", shadow = "#121212"): CSSProperties => ({
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  minHeight: 46,
  padding: "0 16px",
  background: bg,
  color: fg,
  border: "3px solid #121212",
  borderRadius: 12,
  fontWeight: 700,
  fontSize: 15,
  boxShadow: `3px 3px 0 ${shadow}`,
});

function SectionHead({
  tag,
  id,
  title,
  usBg,
  maxW,
  children,
}: {
  tag: string;
  id: string;
  title: string;
  usBg?: string;
  maxW: number;
  children: ReactNode;
}) {
  return (
    <Reveal>
      <div
        className="os-head"
        style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 32, flexWrap: "wrap", marginBottom: 72 }}
      >
        <div>
          <span className="tag">{tag}</span>
          <h2 id={id} className="h2">
            {title}
            <span className="us" style={usBg ? { background: usBg } : undefined}>
              _
            </span>
          </h2>
        </div>
        <p style={{ margin: 0, maxWidth: maxW, fontSize: 19, lineHeight: 1.5 }}>{children}</p>
      </div>
    </Reveal>
  );
}

export default function OpenSourcePage() {
  return (
    <div className="os" style={{ background: "#FFFCF2", color: "#121212" }}>
      <OssFilterProvider>
        {/* ───────── Hero ───────── */}
        <section aria-labelledby="os-h" className="sec os-hero-sec" style={{ paddingTop: 72, paddingBottom: 170 }}>
          <div
            className="mono os-head"
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 24, flexWrap: "wrap", fontSize: 13, color: "#4A4A4A", marginBottom: 56 }}
          >
            <Link
              className="btn"
              href="/#github"
              style={{
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                minHeight: 46,
                padding: "0 18px",
                background: "#fff",
                color: "#121212",
                border: "3px solid #121212",
                borderRadius: 999,
                fontWeight: 700,
                fontSize: 14,
                boxShadow: "3px 3px 0 #121212",
              }}
            >
              <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
              cd ..
            </Link>
            <span>~/abhay/open-source · upstream since 2022 · last push 2 days ago</span>
          </div>

          <div className="win" style={{ boxShadow: "10px 10px 0 #121212" }}>
            <div className="bar" style={{ background: "#2F47D9", color: "#fff" }}>
              <Dots />
              <span style={{ flex: 1, textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>~/open-source — zsh — 140×48</span>
              <span>⌘2</span>
            </div>
            <div className="os-hero-body">
              <div className="mono" style={{ fontSize: 15, overflowWrap: "anywhere" }}>
                <span style={{ color: "#2F47D9", fontWeight: 700 }}>abhay@os</span> <b>~/open-source</b> % gh stats --author Abhay030405 --since 2022
              </div>
              <div className="os-gap-sm" style={{ display: "flex", gap: 64, flexWrap: "wrap", alignItems: "center", marginTop: 44 }}>
                <div style={{ flex: "1 1 560px", minWidth: 0 }}>
                  <h1 id="os-h" className="os-h1" style={{ margin: 0, lineHeight: 0.92, letterSpacing: "-.055em", fontWeight: 700 }}>
                    I fix the tools{" "}
                    <span
                      style={{
                        display: "inline-block",
                        background: "#FF7AB6",
                        border: "4px solid #121212",
                        borderRadius: 18,
                        padding: "0 .12em .06em",
                        boxShadow: "6px 6px 0 #121212",
                        transform: "rotate(-3deg)",
                      }}
                    >
                      I ship with.
                    </span>
                  </h1>
                  <p style={{ margin: "40px 0 0", fontSize: "clamp(20px,1.6vw,24px)", lineHeight: 1.5, maxWidth: "34ch" }}>
                    When Vite, tRPC or Next.js gets in my way at work, I open the PR instead of the workaround. Four years of that: 34 merged fixes upstream, two
                    RFCs, and a diff viewer 300+ repos depend on.
                  </p>
                  <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 40 }}>
                    <a className="btn" href="#prs" style={bigBtn("#FFD23F")}>
                      $ gh pr list
                      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M12 5v14M6 13l6 6 6-6" />
                      </svg>
                    </a>
                    <a className="btn" href="https://github.com/Abhay030405" style={bigBtn("#fff")}>
                      github.com/Abhay030405 ↗
                    </a>
                  </div>
                </div>

                <Reveal stagger className="os-stickers-wrap" delay={0.1}>
                  <div
                    className="os-stickers"
                    style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "34px 30px", padding: "20px 0" }}
                  >
                    <div data-reveal>
                      <div className="lift" style={v(-8, { position: "relative", width: 190, height: 190, flex: "none" })}>
                        <svg aria-hidden="true" width="190" height="190" viewBox="0 0 190 190" style={{ position: "absolute", inset: 0 }}>
                          <polygon points={burstShadow} fill="#121212" />
                          <polygon points={burstPts} fill="#FF7AB6" stroke="#121212" strokeWidth="3" strokeLinejoin="round" />
                        </svg>
                        <div
                          style={{
                            position: "absolute",
                            inset: 0,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            lineHeight: 1,
                            paddingRight: 6,
                            paddingBottom: 6,
                          }}
                        >
                          <b style={{ fontSize: 64, letterSpacing: "-.05em" }}>34</b>
                          <span className="mono" style={{ fontSize: 12, fontWeight: 700, marginTop: 6 }}>
                            MERGED PRs
                          </span>
                        </div>
                      </div>
                    </div>
                    <div data-reveal>
                      <div
                        className="lift"
                        style={v(6, {
                          width: 160,
                          height: 160,
                          flex: "none",
                          borderRadius: "50%",
                          background: "#FFD23F",
                          border: "3px solid #121212",
                          boxShadow: "6px 6px 0 #121212",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          lineHeight: 1,
                        })}
                      >
                        <b style={{ fontSize: 64, letterSpacing: "-.05em" }}>7</b>
                        <span className="mono" style={{ fontSize: 12, fontWeight: 700, marginTop: 6 }}>
                          UPSTREAM REPOS
                        </span>
                      </div>
                    </div>
                    <div data-reveal>
                      <div
                        className="lift"
                        style={v(-3, {
                          background: "#2F47D9",
                          color: "#fff",
                          border: "3px solid #121212",
                          borderRadius: 18,
                          boxShadow: "6px 6px 0 #121212",
                          padding: "18px 24px",
                          lineHeight: 1,
                        })}
                      >
                        <b style={{ display: "block", fontSize: 56, letterSpacing: "-.05em" }}>52</b>
                        <span className="mono" style={{ display: "block", fontSize: 12, fontWeight: 700, marginTop: 8 }}>
                          ISSUES TRIAGED
                        </span>
                      </div>
                    </div>
                    <div data-reveal>
                      <div
                        className="lift"
                        style={v(4, {
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 14,
                          background: "#7CE0B3",
                          border: "3px solid #121212",
                          borderRadius: 999,
                          boxShadow: "6px 6px 0 #121212",
                          padding: "14px 26px",
                        })}
                      >
                        <b style={{ fontSize: 48, letterSpacing: "-.05em", lineHeight: 1 }}>2</b>
                        <span className="mono" style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.3 }}>
                          RFCs
                          <br />
                          written
                        </span>
                      </div>
                    </div>
                    <div data-reveal>
                      <div
                        className="lift"
                        style={v(-2, {
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 14,
                          background: "#121212",
                          color: "#FFD23F",
                          border: "3px solid #121212",
                          borderRadius: 16,
                          boxShadow: "6px 6px 0 #FF7AB6",
                          padding: "16px 22px",
                        })}
                      >
                        <b style={{ fontSize: 44, letterSpacing: "-.05em", lineHeight: 1 }}>1.2M</b>
                        <span className="mono" style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.35, color: "#FFFCF2" }}>
                          npm downloads
                          <br />/ year · patchwork
                        </span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>

              <div style={{ marginTop: 64, paddingTop: 40, borderTop: "3px dashed #121212" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 20, flexWrap: "wrap", marginBottom: 32 }}>
                  <div className="mono" style={{ fontSize: 15 }}>
                    <span style={{ color: "#2F47D9", fontWeight: 700 }}>abhay@os</span> <b>~/open-source</b> % ls upstream/ --sort=prs
                  </div>
                  <span className="mono" style={{ fontSize: 13, color: "#4A4A4A" }}>
                    sticker size = merged PRs · tap one to filter the list below
                  </span>
                </div>
                <RepoCloud />
              </div>
            </div>
          </div>
        </section>

        {/* ───────── 01 — contributions ───────── */}
        <section id="prs" aria-labelledby="prs-h" className="sec" style={{ paddingTop: 20, paddingBottom: 20 }}>
          <SectionHead tag="// 01 — contributions" id="prs-h" title="gh pr list" maxW={460}>
            Eight PRs worth opening up. Pick one to see the bug, the fix, the actual diff and how review went. Filters work; so do the stickers above.
          </SectionHead>
          <PrExplorer />
        </section>
      </OssFilterProvider>

      {/* ───────── 02 — maintainer ───────── */}
      <section id="maintainer" aria-labelledby="mt-h" className="sec os-sec" style={{ paddingTop: 170 }}>
        <SectionHead tag="// 02 — maintainer" id="mt-h" title="sudo maintain" usBg="#FF7AB6" maxW={440}>
          Two projects where I&apos;m the one holding the keys — cutting releases, closing issues, and saying &quot;yes, and…&quot; to strangers&apos; PRs.
        </SectionHead>

        <div className="os-gap-sm" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(560px,100%),1fr))", gap: 56, alignItems: "start" }}>
          {maint.map((m) => (
            <article key={m.name} className="win lift" style={v(m.r)}>
              <div className="bar" style={{ background: m.barBg }}>
                <Dots />
                <span style={{ flex: 1, textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.path}</span>
                <span style={{ background: "#121212", color: "#FFD23F", borderRadius: 999, padding: "3px 10px", fontSize: 11 }}>maintainer</span>
              </div>
              <div className="os-maint-body">
                <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }}>
                  <h3 style={{ margin: 0, fontSize: "clamp(40px,3.4vw,56px)", letterSpacing: "-.045em", lineHeight: 1 }}>{m.name}</h3>
                  <span className="pill">{m.lang}</span>
                  <span className="pill">{m.license}</span>
                </div>
                <p style={{ margin: "14px 0 0", fontSize: 19, lineHeight: 1.5 }}>{m.desc}</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: 16, marginTop: 30 }}>
                  {m.stats.map((s) => (
                    <div key={s.k} style={{ background: s.bg, color: s.fg, border: "2.5px solid #121212", borderRadius: 14, padding: "14px 16px" }}>
                      <div className="mono" style={{ fontSize: 11, fontWeight: 700 }}>
                        {s.k}
                      </div>
                      <b className="os-stat-v" style={{ display: "block", letterSpacing: "-.045em", lineHeight: 1.1, marginTop: 4, whiteSpace: "nowrap" }}>
                        {s.v}
                      </b>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 30, border: "2.5px solid #121212", borderRadius: 14, padding: "16px 18px", background: "#FFFCF2" }}>
                  <div className="mono" style={{ display: "flex", justifyContent: "space-between", gap: 10, flexWrap: "wrap", fontSize: 11, fontWeight: 700, marginBottom: 10 }}>
                    <span>{m.chartLabel}</span>
                    <span>{m.chartNote}</span>
                  </div>
                  <div aria-hidden="true" style={{ height: 86, display: "flex", alignItems: "flex-end", gap: 6 }}>
                    {m.bars.map((b, i) => (
                      <span key={i} style={{ flex: 1, height: `${b.h}%`, background: b.bg, border: "2px solid #121212", borderRadius: 3 }} />
                    ))}
                  </div>
                  <div className="mono" aria-hidden="true" style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontWeight: 700, marginTop: 6 }}>
                    <span>Jan</span>
                    <span>Jun</span>
                    <span>Dec</span>
                  </div>
                </div>
                <div className="mono" style={{ fontSize: 13, fontWeight: 700, margin: "32px 0 14px" }}>
                  <span style={{ color: "#2F47D9" }}>$</span> git tag --sort=-date | head
                </div>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 10 }}>
                  {m.rel.map((r) => (
                    <li
                      key={r.v}
                      className="os-rel"
                      style={{ display: "flex", alignItems: "center", gap: 14, border: "2.5px solid #121212", borderRadius: 12, padding: "10px 14px", background: "#fff" }}
                    >
                      <b className="mono" style={{ fontSize: 14, width: 66, flex: "none" }}>
                        {r.v}
                      </b>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: 11,
                          fontWeight: 700,
                          width: 58,
                          flex: "none",
                          textAlign: "center",
                          border: "2px solid #121212",
                          borderRadius: 999,
                          padding: "2px 0",
                          background: releaseKindBg[r.kind],
                        }}
                      >
                        {r.kind}
                      </span>
                      <span className="os-rel-note" style={{ flex: 1, minWidth: 0, fontSize: 16 }}>
                        {r.note}
                      </span>
                      <span className="mono os-rel-date" style={{ fontSize: 12, fontWeight: 700, flex: "none" }}>
                        {r.date}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  className="btn"
                  href={m.href}
                  style={{
                    marginTop: 30,
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    minHeight: 48,
                    padding: "0 18px",
                    background: "#fff",
                    color: "#121212",
                    border: "3px solid #121212",
                    borderRadius: 12,
                    fontWeight: 700,
                    fontSize: 16,
                    boxShadow: "4px 4px 0 #121212",
                  }}
                >
                  {m.hrefLabel} ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        <Reveal>
          <div className="win" style={{ marginTop: 72 }}>
            <div className="bar" style={{ background: "#7CE0B3" }}>
              <Dots c={["#FF7AB6", "#FFD23F", "#fff"]} />
              <span style={{ flex: 1, textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                man maintaining — what the job actually is
              </span>
            </div>
            <div className="os-duties" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(320px,100%),1fr))", gap: 40 }}>
              {duties.map((d) => (
                <div
                  key={d.n}
                  className="lift"
                  style={v(d.r, {
                    background: d.bg,
                    color: d.fg,
                    border: "3px solid #121212",
                    borderRadius: 18,
                    boxShadow: "6px 6px 0 #121212",
                    padding: "28px 30px 32px",
                  })}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                    <span className="mono" style={{ fontSize: 13, fontWeight: 700 }}>
                      {d.cmd}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: 13,
                        fontWeight: 700,
                        width: 40,
                        height: 40,
                        flex: "none",
                        borderRadius: "50%",
                        border: "2.5px solid #121212",
                        display: "grid",
                        placeItems: "center",
                        background: d.nb,
                        color: "#121212",
                      }}
                    >
                      {d.n}
                    </span>
                  </div>
                  <b style={{ display: "block", fontSize: 56, letterSpacing: "-.05em", lineHeight: 1, marginTop: 22 }}>{d.big}</b>
                  <span className="mono" style={{ display: "block", fontSize: 12, fontWeight: 700, marginTop: 6 }}>
                    {d.unit}
                  </span>
                  <h3 style={{ margin: "22px 0 10px", fontSize: 26, letterSpacing: "-.025em" }}>{d.title}</h3>
                  <p style={{ margin: 0, fontSize: 17, lineHeight: 1.5 }}>{d.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ───────── 03 — rfcs + talks ───────── */}
      <section id="rfcs" aria-labelledby="rfc-h" className="sec os-sec" style={{ paddingTop: 170 }}>
        <SectionHead tag="// 03 — rfcs + talks" id="rfc-h" title="cat rfcs/" usBg="#7CE0B3" maxW={440}>
          Sometimes the fix is bigger than a PR. Then I write it down first, and argue about it in public.
        </SectionHead>
        <div className="os-gap-sm" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(380px,100%),1fr))", gap: 48, alignItems: "stretch" }}>
          {rfcs.map((r) => (
            <article key={r.file} className="win lift" style={v(r.r, { display: "flex", flexDirection: "column" })}>
              <div className="bar" style={{ background: r.bg }}>
                <Dots />
                <span style={{ flex: 1, textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.file}</span>
              </div>
              <div className="os-rfc-body" style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                  <span className="mono" style={{ fontSize: 12, fontWeight: 700 }}>
                    {r.where}
                  </span>
                  <span
                    style={{
                      marginLeft: "auto",
                      fontFamily: "var(--font-mono)",
                      fontSize: 12,
                      fontWeight: 700,
                      border: "2.5px solid #121212",
                      borderRadius: 999,
                      padding: "3px 12px",
                      boxShadow: "2px 2px 0 #121212",
                      transform: "rotate(-3deg)",
                      background: r.sbg,
                    }}
                  >
                    {r.status}
                  </span>
                </div>
                <h3 style={{ margin: 0, fontSize: 32, letterSpacing: "-.035em", lineHeight: 1.08 }}>{r.title}</h3>
                <p style={{ margin: 0, fontSize: 17, lineHeight: 1.55, flex: 1 }}>{r.body}</p>
                <div className="mono" style={{ display: "flex", gap: 8, flexWrap: "wrap", fontSize: 12, fontWeight: 700 }}>
                  {r.meta.map((x) => (
                    <span key={x} style={{ border: "2px solid #121212", borderRadius: 999, padding: "3px 10px", background: "#fff" }}>
                      {x}
                    </span>
                  ))}
                </div>
                <a className="btn" href={r.href} style={{ ...smallBtn("#121212", "#FFFCF2", "#FF7AB6"), alignSelf: "flex-start" }}>
                  {r.cta} ↗
                </a>
              </div>
            </article>
          ))}
          <article
            className="lift"
            style={v(1, {
              display: "flex",
              flexDirection: "column",
              background: "#2F47D9",
              color: "#fff",
              border: "3px solid #121212",
              borderRadius: 20,
              boxShadow: "6px 6px 0 #121212",
              overflow: "hidden",
            })}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 12,
                flexWrap: "wrap",
                padding: "22px 28px",
                borderBottom: "3px dashed #FFFCF2",
              }}
            >
              <span className="mono" style={{ fontSize: 12, fontWeight: 700 }}>
                ADMIT ONE · TALK
              </span>
              <span
                className="mono"
                style={{ fontSize: 12, fontWeight: 700, background: "#FFD23F", color: "#121212", border: "2px solid #121212", borderRadius: 999, padding: "3px 10px" }}
              >
                React India 2026
              </span>
            </div>
            <div className="os-talk-body" style={{ display: "flex", flexDirection: "column", gap: 18, flex: 1 }}>
              <h3 style={{ margin: 0, fontSize: "clamp(36px,3vw,46px)", letterSpacing: "-.045em", lineHeight: 1 }}>Diffing ASTs in the browser</h3>
              <p style={{ margin: 0, fontSize: 17, lineHeight: 1.55, flex: 1 }}>
                25 minutes on how Patchwork tokenises two files in a Web Worker, aligns their syntax trees, and turns &quot;conflict&quot; into &quot;merged&quot; —
                live-coded against a 4,000-line file.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: 12 }}>
                {[
                  ["WHERE", "Goa, IN", "#fff"],
                  ["LENGTH", "25 min", "#FFD23F"],
                  ["ROOM", "~600", "#7CE0B3"],
                ].map(([k, val, bg]) => (
                  <div key={k} style={{ background: bg, color: "#121212", border: "2.5px solid #121212", borderRadius: 12, padding: "10px 12px" }}>
                    <div className="mono" style={{ fontSize: 10, fontWeight: 700 }}>
                      {k}
                    </div>
                    <b style={{ fontSize: 18 }}>{val}</b>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <a className="btn" href="https://github.com/Abhay030405/talks" style={smallBtn("#FFD23F")}>
                  Slides + code ↗
                </a>
                <a className="btn" href="https://youtube.com/@reactindia" style={smallBtn("#fff")}>
                  Watch recording ↗
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ───────── 04 — activity ───────── */}
      <section id="activity" aria-labelledby="act-h" className="sec os-sec" style={{ paddingTop: 170 }}>
        <SectionHead tag="// 04 — activity" id="act-h" title="git log --oss" maxW={440}>
          Only upstream work — PRs, reviews and issues on repos I don&apos;t own. Ink squares mark the days a PR above landed.
        </SectionHead>
        <div className="win">
          <div className="bar" style={{ background: "#FF7AB6" }}>
            <Dots c={["#FFD23F", "#fff", "#7CE0B3"]} />
            <span style={{ flex: 1, textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
              gh contributions Abhay030405 --upstream --year 2026
            </span>
          </div>
          <Heatmap />
        </div>
      </section>

      {/* ───────── Closing CTA ───────── */}
      <section aria-labelledby="next-h" className="sec os-sec" style={{ paddingTop: 170, paddingBottom: 110 }}>
        <Reveal>
          <div className="win" style={{ boxShadow: "10px 10px 0 #121212" }}>
            <div className="bar" style={{ background: "#FFD23F" }}>
              <Dots c={["#FF7AB6", "#fff", "#7CE0B3"]} />
              <span style={{ flex: 1, textAlign: "center" }}>~/open-source — next</span>
            </div>
            <div className="os-cta-body" style={{ background: "#2F47D9", color: "#fff", display: "flex", gap: 56, flexWrap: "wrap", alignItems: "flex-end" }}>
              <div style={{ flex: "1 1 560px", minWidth: 0 }}>
                <span
                  className="mono"
                  style={{ display: "inline-block", fontSize: 14, fontWeight: 700, background: "#FFD23F", color: "#121212", border: "2px solid #121212", borderRadius: 8, padding: "5px 12px" }}
                >
                  {"// EOF"}
                </span>
                <h2 id="next-h" style={{ margin: "26px 0 0", fontSize: "clamp(48px,5.4vw,84px)", lineHeight: 0.95, letterSpacing: "-.045em", maxWidth: "16ch" }}>
                  Need someone who reads the source?
                </h2>
                <p style={{ margin: "24px 0 0", fontSize: 20, lineHeight: 1.5, maxWidth: "46ch" }}>
                  I bring the same habits to product teams: reproduce first, fix at the root, leave the codebase better documented than I found it.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 14, flex: "0 1 340px", minWidth: 0 }}>
                <Link className="btn" href="/#contact" style={ctaBtn("#FFD23F")}>
                  $ say hello<span aria-hidden="true">→</span>
                </Link>
                <Link className="btn" href="/work/patchwork" style={ctaBtn("#fff")}>
                  Patchwork case study<span aria-hidden="true">→</span>
                </Link>
                <Link className="btn" href="/experience" style={ctaBtn("#7CE0B3")}>
                  Full experience<span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
