import { Reveal } from "@/components/reveal";
import { profile } from "@/data/profile";
import { repos } from "@/data/home";
import { CodeIcon, SecHead, StarIcon, tilt } from "./ui";

const BookIcon = () => (
  <svg aria-hidden="true" width="1.25rem" height="1.25rem" viewBox="0 0 24 24" fill="none" stroke="#121212" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" />
    <path d="M5 17a3 3 0 0 1 3-3h11" />
  </svg>
);

export function GitHub() {
  return (
    <div id="github">
      <section aria-labelledby="gh-h" className="sec hidden lg:block" style={{ paddingTop: "11.875rem" }}>
        <Reveal>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: "2rem", flexWrap: "wrap", marginBottom: "4.5rem" }}>
            <div>
              <SecHead tag="// 04 — github" id="gh-h">
                ~/github
              </SecHead>
            </div>
            <a
              className="btn"
              href={profile.links.github}
              style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.625rem", fontWeight: 700, fontSize: "1.0625rem", background: "#fff", border: "0.1875rem solid #121212", borderRadius: "0.875rem", padding: "0.75rem 1.125rem", boxShadow: "0.3125rem 0.3125rem 0 #121212" }}
            >
              <CodeIcon />
              github.com/Abhay030405
            </a>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(18.125rem,100%),1fr))", gap: "2.75rem" }}>
          {repos.map((r) => (
            <a
              key={r.name}
              className="lift"
              href={r.href}
              style={tilt(r.t, { textDecoration: "none", color: "#121212", display: "flex", flexDirection: "column", background: r.bg, border: "0.1875rem solid #121212", borderRadius: "1.125rem", boxShadow: "0.375rem 0.375rem 0 #121212", padding: "1.5rem", minHeight: "13.125rem" })}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <BookIcon />
                <b className="mono" style={{ fontSize: "1.0625rem" }}>
                  {r.name}
                </b>
                <span className="mono" style={{ marginLeft: "auto", fontSize: "0.6875rem", fontWeight: 700, border: "0.125rem solid #121212", borderRadius: "62.4375rem", padding: "0.0625rem 0.5rem" }}>
                  pinned
                </span>
              </div>
              <p style={{ margin: "1rem 0 1.25rem", fontSize: "1.0625rem", lineHeight: 1.4, flex: 1 }}>{r.desc}</p>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem", fontSize: "0.875rem", fontWeight: 700 }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem" }}>
                  <span style={{ width: "0.875rem", height: "0.875rem", borderRadius: "50%", border: "0.125rem solid #121212", display: "inline-block", background: r.lc }} />
                  {r.lang}
                </span>
                {r.stars !== "0" && (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "0.3125rem" }}>
                    <StarIcon />
                    {r.stars}
                  </span>
                )}
              </div>
            </a>
          ))}
        </div>
      </section>

      <section aria-labelledby="m-gh-h" className="m mx-auto w-full max-w-[45rem] lg:hidden" style={{ padding: "6rem 1rem 0" }}>
        <SecHead tag="// 04 — github" id="m-gh-h">
          ~/github
        </SecHead>
        <div style={{ display: "grid", gap: "1.375rem" }}>
          {repos.map((r) => (
            <a
              key={r.name}
              href={r.href}
              style={{ textDecoration: "none", color: "#121212", display: "block", background: r.bg, border: "0.1875rem solid #121212", borderRadius: "1rem", boxShadow: "0.3125rem 0.3125rem 0 #121212", padding: "1rem 1.125rem", transform: `rotate(${r.mt}deg)` }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <b className="mono" style={{ fontSize: "0.9375rem" }}>
                  {r.name}
                </b>
                {r.stars !== "0" && (
                  <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: "0.25rem", fontWeight: 700, fontSize: "0.875rem" }}>
                    <StarIcon size={15} />
                    {r.stars}
                  </span>
                )}
              </div>
              <p style={{ margin: "0.5rem 0 0.625rem", fontSize: "0.9375rem", lineHeight: 1.4 }}>{r.mDesc}</p>
              <span style={{ display: "inline-flex", alignItems: "center", gap: "0.375rem", fontSize: "0.8125rem", fontWeight: 700 }}>
                <span style={{ width: "0.75rem", height: "0.75rem", borderRadius: "50%", border: "0.125rem solid #121212", display: "inline-block", background: r.lc }} />
                {r.lang}
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
