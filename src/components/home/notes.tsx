import { rem } from "@/lib/rem";
import { Win } from "@/components/win";
import { Reveal } from "@/components/reveal";
import { posts } from "@/data/home";
import { ArrowUpRight, Bar, SecHead, tilt } from "./ui";

const tail = (w: number, h: number, left: number, bottom: number) => (
  <svg aria-hidden="true" width={rem(w)} height={rem(h)} viewBox="0 0 64 46" style={{ position: "absolute", left, bottom }}>
    <path d="M2 0 L18 43 L58 0" fill="#FFD23F" stroke="#121212" strokeWidth="3" strokeLinejoin="round" />
    <rect x="4" y="0" width="52" height="3" fill="#FFD23F" />
  </svg>
);
const quote = "Abhay ships like a senior engineer and communicates like a lead. Our rendering migration landed two weeks early.";

export function Notes() {
  return (
    <div id="notes">
      <section aria-labelledby="notes-h" className="sec hidden lg:block" style={{ paddingTop: "11.875rem" }}>
        <Reveal>
          <div style={{ marginBottom: "4.5rem" }}>
            <SecHead tag="// 05 — words" id="notes-h" us="#7CE0B3">
              cat *.txt
            </SecHead>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(33.75rem,100%),1fr))", gap: "3.5rem", alignItems: "start" }}>
          <figure className="win" style={{ margin: 0 }}>
            <Bar bg="#FF7AB6" dots={["#FFD23F", "#fff", "#7CE0B3"]} title="cat review.txt" />
            <div style={{ padding: "3rem 3rem 2.75rem" }}>
              <div style={{ position: "relative", background: "#FFD23F", border: "0.1875rem solid #121212", borderRadius: "1.75rem", boxShadow: "0.375rem 0.375rem 0 #121212", padding: "2.5rem 2.375rem 2.375rem" }}>
                <svg aria-hidden="true" width="3.5rem" height="2.625rem" viewBox="0 0 64 48" style={{ display: "block", marginBottom: "0.75rem" }}>
                  <path d="M4 44V26C4 12 10 5 24 3v9c-6 2-9 6-9 12h9v20zM38 44V26c0-14 6-21 20-23v9c-6 2-9 6-9 12h9v20z" fill="#FF7AB6" stroke="#121212" strokeWidth="3" strokeLinejoin="round" />
                </svg>
                <blockquote style={{ margin: 0, fontSize: "clamp(1.625rem,2.4vw,2.125rem)", lineHeight: 1.18, fontWeight: 700, letterSpacing: "-.025em" }}>{quote}</blockquote>
                {tail(64, 46, 60, -43)}
              </div>
              <figcaption style={{ display: "flex", alignItems: "center", gap: "0.875rem", marginTop: "3.5rem", paddingLeft: "1rem" }}>
                <span aria-hidden="true" style={{ width: "3.5rem", height: "3.5rem", borderRadius: "50%", background: "#FF7AB6", border: "0.1875rem solid #121212", display: "grid", placeItems: "center", fontWeight: 700, fontSize: "1.25rem" }}>
                  PN
                </span>
                <span>
                  <b style={{ display: "block", fontSize: "1.25rem" }}>Priya Nair</b>
                  <span className="mono" style={{ fontSize: "0.8125rem" }}>
                    Engineering Manager, Northwind Labs
                  </span>
                </span>
                <span className="mono" style={{ marginLeft: "auto", fontSize: "0.8125rem", fontWeight: 700 }}>
                  EOF
                </span>
              </figcaption>
            </div>
          </figure>
          <Win title="ls -lt ~/writing" bar="#FFD23F" dots={["#FF7AB6", "#fff", "#7CE0B3"]} bodyStyle={{ padding: "2.25rem 2.5rem 2.75rem" }}>
            <div className="mono" style={{ fontSize: "0.8125rem", marginBottom: "1.375rem" }}>
              total 3
            </div>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: "1.5rem" }}>
              {posts.map((w) => (
                <li key={w.title}>
                  <a
                    className="lift"
                    href="#notes"
                    style={tilt(w.rot, { textDecoration: "none", color: "#121212", display: "flex", alignItems: "center", gap: "1.125rem", background: w.bg, border: "0.1875rem solid #121212", borderRadius: "1.125rem", boxShadow: "0.375rem 0.375rem 0 #121212", padding: "1.375rem 1.5rem" })}
                  >
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span className="mono" style={{ display: "block", fontSize: "0.75rem", fontWeight: 700, marginBottom: "0.5rem" }}>
                        -rw-r--r-- {w.meta}
                      </span>
                      <b style={{ display: "block", fontSize: "1.5rem", lineHeight: 1.15, letterSpacing: "-.02em" }}>{w.title}</b>
                    </span>
                    <span style={{ width: "2.875rem", height: "2.875rem", flex: "none", borderRadius: "50%", background: "#fff", border: "0.1875rem solid #121212", display: "grid", placeItems: "center" }}>
                      <ArrowUpRight />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Win>
        </div>
      </section>

      <section aria-label="Testimonial and writing" className="m mx-auto w-full max-w-[45rem] lg:hidden" style={{ padding: "6rem 1rem 0" }}>
        <figure className="win" style={{ margin: 0 }}>
          <Bar bg="#FF7AB6" dots={["#FFD23F", "#fff", "#7CE0B3"]} title="cat review.txt" />
          <div style={{ padding: "1.5rem 1rem 1.375rem" }}>
            <div style={{ position: "relative", background: "#FFD23F", border: "0.1875rem solid #121212", borderRadius: "1.375rem", boxShadow: "0.3125rem 0.3125rem 0 #121212", padding: "1.375rem 1.25rem 1.375rem" }}>
              <blockquote style={{ margin: 0, fontSize: "1.375rem", lineHeight: 1.2, fontWeight: 700, letterSpacing: "-.02em" }}>&quot;{quote}&quot;</blockquote>
              {tail(52, 38, 32, -35)}
            </div>
            <figcaption style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginTop: "2.75rem", paddingLeft: "0.5rem" }}>
              <span aria-hidden="true" style={{ width: "2.875rem", height: "2.875rem", borderRadius: "50%", background: "#FF7AB6", border: "0.1875rem solid #121212", display: "grid", placeItems: "center", fontWeight: 700, fontSize: "1.0625rem" }}>
                PN
              </span>
              <span>
                <b style={{ display: "block", fontSize: "1.0625rem" }}>Priya Nair</b>
                <span className="mono" style={{ fontSize: "0.6563rem" }}>
                  Engineering Manager, Northwind Labs
                </span>
              </span>
            </figcaption>
          </div>
        </figure>
        <div className="win" style={{ marginTop: "1.75rem" }}>
          <Bar bg="#FFD23F" dots={["#FF7AB6", "#fff", "#7CE0B3"]} title="ls -lt ~/writing" />
          <ul style={{ listStyle: "none", margin: 0, padding: "1.375rem 1rem 1.5rem", display: "grid", gap: "1.125rem" }}>
            {posts.map((w) => (
              <li key={w.title}>
                <a
                  href="#notes"
                  style={{ textDecoration: "none", color: "#121212", display: "flex", alignItems: "center", gap: "0.75rem", background: w.bg, border: "0.1875rem solid #121212", borderRadius: "0.875rem", boxShadow: "0.25rem 0.25rem 0 #121212", padding: "0.875rem 0.875rem", transform: `rotate(${w.rot}deg)` }}
                >
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <span className="mono" style={{ display: "block", fontSize: "0.6563rem", fontWeight: 700, marginBottom: "0.3125rem" }}>
                      {w.meta}
                    </span>
                    <b style={{ display: "block", fontSize: "1.125rem", lineHeight: 1.2, letterSpacing: "-.01em" }}>{w.title}</b>
                  </span>
                  <span style={{ width: "2.75rem", height: "2.75rem", flex: "none", borderRadius: "50%", background: "#fff", border: "0.1875rem solid #121212", display: "grid", placeItems: "center" }}>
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
