import { Win } from "@/components/win";
import { Reveal } from "@/components/reveal";
import { posts } from "@/data/home";
import { ArrowUpRight, Bar, SecHead, tilt } from "./ui";

const tail = (w: number, h: number, left: number, bottom: number) => (
  <svg aria-hidden="true" width={w} height={h} viewBox="0 0 64 46" style={{ position: "absolute", left, bottom }}>
    <path d="M2 0 L18 43 L58 0" fill="#FFD23F" stroke="#121212" strokeWidth="3" strokeLinejoin="round" />
    <rect x="4" y="0" width="52" height="3" fill="#FFD23F" />
  </svg>
);
const quote = "Abhay ships like a senior engineer and communicates like a lead. Our rendering migration landed two weeks early.";

export function Notes() {
  return (
    <div id="notes">
      <section aria-labelledby="notes-h" className="sec hidden lg:block" style={{ paddingTop: 190 }}>
        <Reveal>
          <div style={{ marginBottom: 72 }}>
            <SecHead tag="// 05 — words" id="notes-h" us="#7CE0B3">
              cat *.txt
            </SecHead>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(540px,100%),1fr))", gap: 56, alignItems: "start" }}>
          <figure className="win" style={{ margin: 0 }}>
            <Bar bg="#FF7AB6" dots={["#FFD23F", "#fff", "#7CE0B3"]} title="cat review.txt" />
            <div style={{ padding: "48px 48px 44px" }}>
              <div style={{ position: "relative", background: "#FFD23F", border: "3px solid #121212", borderRadius: 28, boxShadow: "6px 6px 0 #121212", padding: "40px 38px 38px" }}>
                <svg aria-hidden="true" width="56" height="42" viewBox="0 0 64 48" style={{ display: "block", marginBottom: 12 }}>
                  <path d="M4 44V26C4 12 10 5 24 3v9c-6 2-9 6-9 12h9v20zM38 44V26c0-14 6-21 20-23v9c-6 2-9 6-9 12h9v20z" fill="#FF7AB6" stroke="#121212" strokeWidth="3" strokeLinejoin="round" />
                </svg>
                <blockquote style={{ margin: 0, fontSize: "clamp(26px,2.4vw,34px)", lineHeight: 1.18, fontWeight: 700, letterSpacing: "-.025em" }}>{quote}</blockquote>
                {tail(64, 46, 60, -43)}
              </div>
              <figcaption style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 56, paddingLeft: 16 }}>
                <span aria-hidden="true" style={{ width: 56, height: 56, borderRadius: "50%", background: "#FF7AB6", border: "3px solid #121212", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 20 }}>
                  PN
                </span>
                <span>
                  <b style={{ display: "block", fontSize: 20 }}>Priya Nair</b>
                  <span className="mono" style={{ fontSize: 13 }}>
                    Engineering Manager, Northwind Labs
                  </span>
                </span>
                <span className="mono" style={{ marginLeft: "auto", fontSize: 13, fontWeight: 700 }}>
                  EOF
                </span>
              </figcaption>
            </div>
          </figure>
          <Win title="ls -lt ~/writing" bar="#FFD23F" dots={["#FF7AB6", "#fff", "#7CE0B3"]} bodyStyle={{ padding: "36px 40px 44px" }}>
            <div className="mono" style={{ fontSize: 13, marginBottom: 22 }}>
              total 3
            </div>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 24 }}>
              {posts.map((w) => (
                <li key={w.title}>
                  <a
                    className="lift"
                    href="#notes"
                    style={tilt(w.rot, { textDecoration: "none", color: "#121212", display: "flex", alignItems: "center", gap: 18, background: w.bg, border: "3px solid #121212", borderRadius: 18, boxShadow: "6px 6px 0 #121212", padding: "22px 24px" })}
                  >
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span className="mono" style={{ display: "block", fontSize: 12, fontWeight: 700, marginBottom: 8 }}>
                        -rw-r--r-- {w.meta}
                      </span>
                      <b style={{ display: "block", fontSize: 24, lineHeight: 1.15, letterSpacing: "-.02em" }}>{w.title}</b>
                    </span>
                    <span style={{ width: 46, height: 46, flex: "none", borderRadius: "50%", background: "#fff", border: "3px solid #121212", display: "grid", placeItems: "center" }}>
                      <ArrowUpRight />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Win>
        </div>
      </section>

      <section aria-label="Testimonial and writing" className="m mx-auto w-full max-w-[720px] lg:hidden" style={{ padding: "96px 16px 0" }}>
        <figure className="win" style={{ margin: 0 }}>
          <Bar bg="#FF7AB6" dots={["#FFD23F", "#fff", "#7CE0B3"]} title="cat review.txt" />
          <div style={{ padding: "24px 16px 22px" }}>
            <div style={{ position: "relative", background: "#FFD23F", border: "3px solid #121212", borderRadius: 22, boxShadow: "5px 5px 0 #121212", padding: "22px 20px 22px" }}>
              <blockquote style={{ margin: 0, fontSize: 22, lineHeight: 1.2, fontWeight: 700, letterSpacing: "-.02em" }}>&quot;{quote}&quot;</blockquote>
              {tail(52, 38, 32, -35)}
            </div>
            <figcaption style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 44, paddingLeft: 8 }}>
              <span aria-hidden="true" style={{ width: 46, height: 46, borderRadius: "50%", background: "#FF7AB6", border: "3px solid #121212", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 17 }}>
                PN
              </span>
              <span>
                <b style={{ display: "block", fontSize: 17 }}>Priya Nair</b>
                <span className="mono" style={{ fontSize: 10.5 }}>
                  Engineering Manager, Northwind Labs
                </span>
              </span>
            </figcaption>
          </div>
        </figure>
        <div className="win" style={{ marginTop: 28 }}>
          <Bar bg="#FFD23F" dots={["#FF7AB6", "#fff", "#7CE0B3"]} title="ls -lt ~/writing" />
          <ul style={{ listStyle: "none", margin: 0, padding: "22px 16px 24px", display: "grid", gap: 18 }}>
            {posts.map((w) => (
              <li key={w.title}>
                <a
                  href="#notes"
                  style={{ textDecoration: "none", color: "#121212", display: "flex", alignItems: "center", gap: 12, background: w.bg, border: "3px solid #121212", borderRadius: 14, boxShadow: "4px 4px 0 #121212", padding: "14px 14px", transform: `rotate(${w.rot}deg)` }}
                >
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span className="mono" style={{ display: "block", fontSize: 10.5, fontWeight: 700, marginBottom: 5 }}>
                      {w.meta}
                    </span>
                    <b style={{ display: "block", fontSize: 18, lineHeight: 1.2, letterSpacing: "-.01em" }}>{w.title}</b>
                  </span>
                  <span style={{ width: 44, height: 44, flex: "none", borderRadius: "50%", background: "#fff", border: "3px solid #121212", display: "grid", placeItems: "center" }}>
                    <ArrowUpRight size={16} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
