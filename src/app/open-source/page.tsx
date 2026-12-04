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
import { rem } from "@/lib/rem";

export const metadata: Metadata = {
  title: "Open source",
  description: "Abhay Agarwal's open-source work: merged pull requests to Vite, tRPC and Next.js, the projects he maintains, RFCs and talks.",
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
  gap: "0.625rem",
  minHeight: "3.25rem",
  padding: "0 1.375rem",
  background: bg,
  color: fg,
  border: "0.1875rem solid #121212",
  borderRadius: "0.875rem",
  fontWeight: 700,
  fontSize: "1.125rem",
  boxShadow: "0.3125rem 0.3125rem 0 #121212",
});

const ctaBtn = (bg: string): CSSProperties => ({
  ...bigBtn(bg),
  justifyContent: "space-between",
  minHeight: "3.5rem",
});

const smallBtn = (bg: string, fg = "#121212", shadow = "#121212"): CSSProperties => ({
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: "0.5rem",
  minHeight: "2.875rem",
  padding: "0 1rem",
  background: bg,
  color: fg,
  border: "0.1875rem solid #121212",
  borderRadius: "0.75rem",
  fontWeight: 700,
  fontSize: "0.9375rem",
  boxShadow: `0.1875rem 0.1875rem 0 ${shadow}`,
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
        style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "2rem", flexWrap: "wrap", marginBottom: "4.5rem" }}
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
        <p style={{ margin: 0, maxWidth: rem(maxW), fontSize: "1.1875rem", lineHeight: 1.5 }}>{children}</p>
      </div>
    </Reveal>
  );
}

export default function OpenSourcePage() {
  return (
    <div className="os" style={{ background: "#FFFCF2", color: "#121212" }}>
      <OssFilterProvider>
        {/* ───────── Hero ───────── */}
        <section aria-labelledby="os-h" className="sec os-hero-sec" style={{ paddingTop: "4.5rem", paddingBottom: "10.625rem" }}>
          <div
            className="mono os-head"
            style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1.5rem", flexWrap: "wrap", fontSize: "0.8125rem", color: "#4A4A4A", marginBottom: "3.5rem" }}
          >
            <Link
              className="btn"
              href="/#github"
              style={{
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.625rem",
                minHeight: "2.875rem",
                padding: "0 1.125rem",
                background: "#fff",
                color: "#121212",
                border: "0.1875rem solid #121212",
                borderRadius: "62.4375rem",
                fontWeight: 700,
                fontSize: "0.875rem",
                boxShadow: "0.1875rem 0.1875rem 0 #121212",
              }}
            >
              <svg aria-hidden="true" width="1.125rem" height="1.125rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M19 12H5M11 6l-6 6 6 6" />
              </svg>
              cd ..
            </Link>
            <span>~/abhay/open-source · upstream since 2022 · last push 2 days ago</span>
          </div>

          <div className="win" style={{ boxShadow: "0.625rem 0.625rem 0 #121212" }}>
            <div className="bar" style={{ background: "#2F47D9", color: "#fff" }}>
              <Dots />
              <span style={{ flex: 1, textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>~/open-source — zsh — 140×48</span>
              <span>⌘2</span>
            </div>
            <div className="os-hero-body">
              <div className="mono" style={{ fontSize: "0.9375rem", overflowWrap: "anywhere" }}>
                <span style={{ color: "#2F47D9", fontWeight: 700 }}>abhay@os</span> <b>~/open-source</b> % gh stats --author Abhay030405 --since 2022
              </div>
              <div className="os-gap-sm" style={{ display: "flex", gap: "4rem", flexWrap: "wrap", alignItems: "center", marginTop: "2.75rem" }}>
                <div style={{ flex: "1 1 35rem", minWidth: 0 }}>
                  <h1 id="os-h" className="os-h1" style={{ margin: 0, lineHeight: 0.92, letterSpacing: "-.055em", fontWeight: 700 }}>
                    I fix the tools{" "}
                    <span
                      style={{
                        display: "inline-block",
                        background: "#FF7AB6",
                        border: "0.25rem solid #121212",
                        borderRadius: "1.125rem",
                        padding: "0 .12em .06em",
                        boxShadow: "0.375rem 0.375rem 0 #121212",
                        transform: "rotate(-3deg)",
                      }}
                    >
                      I ship with.
                    </span>
                  </h1>
                  <p style={{ margin: "2.5rem 0 0", fontSize: "clamp(1.25rem,1.6vw,1.5rem)", lineHeight: 1.5, maxWidth: "34ch" }}>
                    When Vite, tRPC or Next.js gets in my way at work, I open the PR instead of the workaround. Four years of that: 34 merged fixes upstream, two
                    RFCs, and a diff viewer 300+ repos depend on.
                  </p>
                  <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginTop: "2.5rem" }}>
                    <a className="btn" href="#prs" style={bigBtn("#FFD23F")}>
                      $ gh pr list
                      <svg aria-hidden="true" width="1.125rem" height="1.125rem" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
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
                    style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "center", gap: "2.125rem 1.875rem", padding: "1.25rem 0" }}
                  >
                    <div data-reveal>
                      <div className="lift" style={v(-8, { position: "relative", width: "11.875rem", height: "11.875rem", flex: "none" })}>
                        <svg aria-hidden="true" width="11.875rem" height="11.875rem" viewBox="0 0 190 190" style={{ position: "absolute", inset: 0 }}>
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
                            paddingRight: "0.375rem",
                            paddingBottom: "0.375rem",
                          }}
                        >
                          <b style={{ fontSize: "4rem", letterSpacing: "-.05em" }}>34</b>
                          <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700, marginTop: "0.375rem" }}>
                            MERGED PRs
                          </span>
                        </div>
                      </div>
                    </div>
                    <div data-reveal>
                      <div
                        className="lift"
                        style={v(6, {
                          width: "10rem",
                          height: "10rem",
                          flex: "none",
                          borderRadius: "50%",
                          background: "#FFD23F",
                          border: "0.1875rem solid #121212",
                          boxShadow: "0.375rem 0.375rem 0 #121212",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          lineHeight: 1,
                        })}
                      >
                        <b style={{ fontSize: "4rem", letterSpacing: "-.05em" }}>7</b>
                        <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700, marginTop: "0.375rem" }}>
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
                          border: "0.1875rem solid #121212",
                          borderRadius: "1.125rem",
                          boxShadow: "0.375rem 0.375rem 0 #121212",
                          padding: "1.125rem 1.5rem",
                          lineHeight: 1,
                        })}
                      >
                        <b style={{ display: "block", fontSize: "3.5rem", letterSpacing: "-.05em" }}>52</b>
                        <span className="mono" style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, marginTop: "0.5rem" }}>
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
                          gap: "0.875rem",
                          background: "#7CE0B3",
                          border: "0.1875rem solid #121212",
                          borderRadius: "62.4375rem",
                          boxShadow: "0.375rem 0.375rem 0 #121212",
                          padding: "0.875rem 1.625rem",
                        })}
                      >
                        <b style={{ fontSize: "3rem", letterSpacing: "-.05em", lineHeight: 1 }}>2</b>
                        <span className="mono" style={{ fontSize: "0.8125rem", fontWeight: 700, lineHeight: 1.3 }}>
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
                          gap: "0.875rem",
                          background: "#121212",
                          color: "#FFD23F",
                          border: "0.1875rem solid #121212",
                          borderRadius: "1rem",
                          boxShadow: "0.375rem 0.375rem 0 #FF7AB6",
                          padding: "1rem 1.375rem",
                        })}
                      >
                        <b style={{ fontSize: "2.75rem", letterSpacing: "-.05em", lineHeight: 1 }}>1.2M</b>
                        <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700, lineHeight: 1.35, color: "#FFFCF2" }}>
                          npm downloads
                          <br />/ year · patchwork
                        </span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              </div>

              <div style={{ marginTop: "4rem", paddingTop: "2.5rem", borderTop: "0.1875rem dashed #121212" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "1.25rem", flexWrap: "wrap", marginBottom: "2rem" }}>
                  <div className="mono" style={{ fontSize: "0.9375rem" }}>
                    <span style={{ color: "#2F47D9", fontWeight: 700 }}>abhay@os</span> <b>~/open-source</b> % ls upstream/ --sort=prs
                  </div>
                  <span className="mono" style={{ fontSize: "0.8125rem", color: "#4A4A4A" }}>
                    sticker size = merged PRs · tap one to filter the list below
                  </span>
                </div>
                <RepoCloud />
              </div>
            </div>
          </div>
        </section>

        {/* ───────── 01 — contributions ───────── */}
        <section id="prs" aria-labelledby="prs-h" className="sec" style={{ paddingTop: "1.25rem", paddingBottom: "1.25rem" }}>
          <SectionHead tag="// 01 — contributions" id="prs-h" title="gh pr list" maxW={460}>
            Eight PRs worth opening up. Pick one to see the bug, the fix, the actual diff and how review went. Filters work; so do the stickers above.
          </SectionHead>
          <PrExplorer />
        </section>
      </OssFilterProvider>

      {/* ───────── 02 — maintainer ───────── */}
      <section id="maintainer" aria-labelledby="mt-h" className="sec os-sec" style={{ paddingTop: "10.625rem" }}>
        <SectionHead tag="// 02 — maintainer" id="mt-h" title="sudo maintain" usBg="#FF7AB6" maxW={440}>
          Two projects where I&apos;m the one holding the keys — cutting releases, closing issues, and saying &quot;yes, and…&quot; to strangers&apos; PRs.
        </SectionHead>

        <div className="os-gap-sm" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(35rem,100%),1fr))", gap: "3.5rem", alignItems: "start" }}>
          {maint.map((m) => (
            <article key={m.name} className="win lift" style={v(m.r)}>
              <div className="bar" style={{ background: m.barBg }}>
                <Dots />
                <span style={{ flex: 1, textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{m.path}</span>
                <span style={{ background: "#121212", color: "#FFD23F", borderRadius: "62.4375rem", padding: "0.1875rem 0.625rem", fontSize: "0.6875rem" }}>maintainer</span>
              </div>
              <div className="os-maint-body">
                <div style={{ display: "flex", alignItems: "baseline", gap: "0.875rem", flexWrap: "wrap" }}>
                  <h3 style={{ margin: 0, fontSize: "clamp(2.5rem,3.4vw,3.5rem)", letterSpacing: "-.045em", lineHeight: 1 }}>{m.name}</h3>
                  <span className="pill">{m.lang}</span>
                  <span className="pill">{m.license}</span>
                </div>
                <p style={{ margin: "0.875rem 0 0", fontSize: "1.1875rem", lineHeight: 1.5 }}>{m.desc}</p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "1rem", marginTop: "1.875rem" }}>
                  {m.stats.map((s) => (
                    <div key={s.k} style={{ background: s.bg, color: s.fg, border: "0.1563rem solid #121212", borderRadius: "0.875rem", padding: "0.875rem 1rem" }}>
                      <div className="mono" style={{ fontSize: "0.6875rem", fontWeight: 700 }}>
                        {s.k}
                      </div>
                      <b className="os-stat-v" style={{ display: "block", letterSpacing: "-.045em", lineHeight: 1.1, marginTop: "0.25rem", whiteSpace: "nowrap" }}>
                        {s.v}
                      </b>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: "1.875rem", border: "0.1563rem solid #121212", borderRadius: "0.875rem", padding: "1rem 1.125rem", background: "#FFFCF2" }}>
                  <div className="mono" style={{ display: "flex", justifyContent: "space-between", gap: "0.625rem", flexWrap: "wrap", fontSize: "0.6875rem", fontWeight: 700, marginBottom: "0.625rem" }}>
                    <span>{m.chartLabel}</span>
                    <span>{m.chartNote}</span>
                  </div>
                  <div aria-hidden="true" style={{ height: "5.375rem", display: "flex", alignItems: "flex-end", gap: "0.375rem" }}>
                    {m.bars.map((b, i) => (
                      <span key={i} style={{ flex: 1, height: `${b.h}%`, background: b.bg, border: "0.125rem solid #121212", borderRadius: "0.1875rem" }} />
                    ))}
                  </div>
                  <div className="mono" aria-hidden="true" style={{ display: "flex", justifyContent: "space-between", fontSize: "0.625rem", fontWeight: 700, marginTop: "0.375rem" }}>
                    <span>Jan</span>
                    <span>Jun</span>
                    <span>Dec</span>
                  </div>
                </div>
                <div className="mono" style={{ fontSize: "0.8125rem", fontWeight: 700, margin: "2rem 0 0.875rem" }}>
                  <span style={{ color: "#2F47D9" }}>$</span> git tag --sort=-date | head
                </div>
                <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "0.625rem" }}>
                  {m.rel.map((r) => (
                    <li
                      key={r.v}
                      className="os-rel"
                      style={{ display: "flex", alignItems: "center", gap: "0.875rem", border: "0.1563rem solid #121212", borderRadius: "0.75rem", padding: "0.625rem 0.875rem", background: "#fff" }}
                    >
                      <b className="mono" style={{ fontSize: "0.875rem", width: "4.125rem", flex: "none" }}>
                        {r.v}
                      </b>
                      <span
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "0.6875rem",
                          fontWeight: 700,
                          width: "3.625rem",
                          flex: "none",
                          textAlign: "center",
                          border: "0.125rem solid #121212",
                          borderRadius: "62.4375rem",
                          padding: "0.125rem 0",
                          background: releaseKindBg[r.kind],
                        }}
                      >
                        {r.kind}
                      </span>
                      <span className="os-rel-note" style={{ flex: 1, minWidth: 0, fontSize: "1rem" }}>
                        {r.note}
                      </span>
                      <span className="mono os-rel-date" style={{ fontSize: "0.75rem", fontWeight: 700, flex: "none" }}>
                        {r.date}
                      </span>
                    </li>
                  ))}
                </ul>
                <a
                  className="btn"
                  href={m.href}
                  style={{
                    marginTop: "1.875rem",
                    textDecoration: "none",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.625rem",
                    minHeight: "3rem",
                    padding: "0 1.125rem",
                    background: "#fff",
                    color: "#121212",
                    border: "0.1875rem solid #121212",
                    borderRadius: "0.75rem",
                    fontWeight: 700,
                    fontSize: "1rem",
                    boxShadow: "0.25rem 0.25rem 0 #121212",
                  }}
                >
                  {m.hrefLabel} ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        <Reveal>
          <div className="win" style={{ marginTop: "4.5rem" }}>
            <div className="bar" style={{ background: "#7CE0B3" }}>
              <Dots c={["#FF7AB6", "#FFD23F", "#fff"]} />
              <span style={{ flex: 1, textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                man maintaining — what the job actually is
              </span>
            </div>
            <div className="os-duties" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(20rem,100%),1fr))", gap: "2.5rem" }}>
              {duties.map((d) => (
                <div
                  key={d.n}
                  className="lift"
                  style={v(d.r, {
                    background: d.bg,
                    color: d.fg,
                    border: "0.1875rem solid #121212",
                    borderRadius: "1.125rem",
                    boxShadow: "0.375rem 0.375rem 0 #121212",
                    padding: "1.75rem 1.875rem 2rem",
                  })}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.75rem" }}>
                    <span className="mono" style={{ fontSize: "0.8125rem", fontWeight: 700 }}>
                      {d.cmd}
                    </span>
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "0.8125rem",
                        fontWeight: 700,
                        width: "2.5rem",
                        height: "2.5rem",
                        flex: "none",
                        borderRadius: "50%",
                        border: "0.1563rem solid #121212",
                        display: "grid",
                        placeItems: "center",
                        background: d.nb,
                        color: "#121212",
                      }}
                    >
                      {d.n}
                    </span>
                  </div>
                  <b style={{ display: "block", fontSize: "3.5rem", letterSpacing: "-.05em", lineHeight: 1, marginTop: "1.375rem" }}>{d.big}</b>
                  <span className="mono" style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, marginTop: "0.375rem" }}>
                    {d.unit}
                  </span>
                  <h3 style={{ margin: "1.375rem 0 0.625rem", fontSize: "1.625rem", letterSpacing: "-.025em" }}>{d.title}</h3>
                  <p style={{ margin: 0, fontSize: "1.0625rem", lineHeight: 1.5 }}>{d.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ───────── 03 — rfcs + talks ───────── */}
      <section id="rfcs" aria-labelledby="rfc-h" className="sec os-sec" style={{ paddingTop: "10.625rem" }}>
        <SectionHead tag="// 03 — rfcs + talks" id="rfc-h" title="cat rfcs/" usBg="#7CE0B3" maxW={440}>
          Sometimes the fix is bigger than a PR. Then I write it down first, and argue about it in public.
        </SectionHead>
        <div className="os-gap-sm" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(23.75rem,100%),1fr))", gap: "3rem", alignItems: "stretch" }}>
          {rfcs.map((r) => (
            <article key={r.file} className="win lift" style={v(r.r, { display: "flex", flexDirection: "column" })}>
              <div className="bar" style={{ background: r.bg }}>
                <Dots />
                <span style={{ flex: 1, textAlign: "center", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.file}</span>
              </div>
              <div className="os-rfc-body" style={{ display: "flex", flexDirection: "column", gap: "1.125rem", flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.625rem", flexWrap: "wrap" }}>
                  <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700 }}>
                    {r.where}
                  </span>
                  <span
                    style={{
                      marginLeft: "auto",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      border: "0.1563rem solid #121212",
                      borderRadius: "62.4375rem",
                      padding: "0.1875rem 0.75rem",
                      boxShadow: "0.125rem 0.125rem 0 #121212",
                      transform: "rotate(-3deg)",
                      background: r.sbg,
                    }}
                  >
                    {r.status}
                  </span>
                </div>
                <h3 style={{ margin: 0, fontSize: "2rem", letterSpacing: "-.035em", lineHeight: 1.08 }}>{r.title}</h3>
                <p style={{ margin: 0, fontSize: "1.0625rem", lineHeight: 1.55, flex: 1 }}>{r.body}</p>
                <div className="mono" style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", fontSize: "0.75rem", fontWeight: 700 }}>
                  {r.meta.map((x) => (
                    <span key={x} style={{ border: "0.125rem solid #121212", borderRadius: "62.4375rem", padding: "0.1875rem 0.625rem", background: "#fff" }}>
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
              border: "0.1875rem solid #121212",
              borderRadius: "1.25rem",
              boxShadow: "0.375rem 0.375rem 0 #121212",
              overflow: "hidden",
            })}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.75rem",
                flexWrap: "wrap",
                padding: "1.375rem 1.75rem",
                borderBottom: "0.1875rem dashed #FFFCF2",
              }}
            >
              <span className="mono" style={{ fontSize: "0.75rem", fontWeight: 700 }}>
                ADMIT ONE · TALK
              </span>
              <span
                className="mono"
                style={{ fontSize: "0.75rem", fontWeight: 700, background: "#FFD23F", color: "#121212", border: "0.125rem solid #121212", borderRadius: "62.4375rem", padding: "0.1875rem 0.625rem" }}
              >
                React India 2026
              </span>
            </div>
            <div className="os-talk-body" style={{ display: "flex", flexDirection: "column", gap: "1.125rem", flex: 1 }}>
              <h3 style={{ margin: 0, fontSize: "clamp(2.25rem,3vw,2.875rem)", letterSpacing: "-.045em", lineHeight: 1 }}>Diffing ASTs in the browser</h3>
              <p style={{ margin: 0, fontSize: "1.0625rem", lineHeight: 1.55, flex: 1 }}>
                25 minutes on how Patchwork tokenises two files in a Web Worker, aligns their syntax trees, and turns &quot;conflict&quot; into &quot;merged&quot; —
                live-coded against a 4,000-line file.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "0.75rem" }}>
                {[
                  ["WHERE", "Goa, IN", "#fff"],
                  ["LENGTH", "25 min", "#FFD23F"],
                  ["ROOM", "~600", "#7CE0B3"],
                ].map(([k, val, bg]) => (
                  <div key={k} style={{ background: bg, color: "#121212", border: "0.1563rem solid #121212", borderRadius: "0.75rem", padding: "0.625rem 0.75rem" }}>
                    <div className="mono" style={{ fontSize: "0.625rem", fontWeight: 700 }}>
                      {k}
                    </div>
                    <b style={{ fontSize: "1.125rem" }}>{val}</b>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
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
      <section id="activity" aria-labelledby="act-h" className="sec os-sec" style={{ paddingTop: "10.625rem" }}>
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
      <section aria-labelledby="next-h" className="sec os-sec" style={{ paddingTop: "10.625rem", paddingBottom: "6.875rem" }}>
        <Reveal>
          <div className="win" style={{ boxShadow: "0.625rem 0.625rem 0 #121212" }}>
            <div className="bar" style={{ background: "#FFD23F" }}>
              <Dots c={["#FF7AB6", "#fff", "#7CE0B3"]} />
              <span style={{ flex: 1, textAlign: "center" }}>~/open-source — next</span>
            </div>
            <div className="os-cta-body" style={{ background: "#2F47D9", color: "#fff", display: "flex", gap: "3.5rem", flexWrap: "wrap", alignItems: "flex-end" }}>
              <div style={{ flex: "1 1 35rem", minWidth: 0 }}>
                <span
                  className="mono"
                  style={{ display: "inline-block", fontSize: "0.875rem", fontWeight: 700, background: "#FFD23F", color: "#121212", border: "0.125rem solid #121212", borderRadius: "0.5rem", padding: "0.3125rem 0.75rem" }}
                >
                  {"// EOF"}
                </span>
                <h2 id="next-h" style={{ margin: "1.625rem 0 0", fontSize: "clamp(3rem,5.4vw,5.25rem)", lineHeight: 0.95, letterSpacing: "-.045em", maxWidth: "16ch" }}>
                  Need someone who reads the source?
                </h2>
                <p style={{ margin: "1.5rem 0 0", fontSize: "1.25rem", lineHeight: 1.5, maxWidth: "46ch" }}>
                  I bring the same habits to product teams: reproduce first, fix at the root, leave the codebase better documented than I found it.
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem", flex: "0 1 21.25rem", minWidth: 0 }}>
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
