import { marquee } from "@/data/home";

const Spark = ({ size, fill }: { size: number; fill: string }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24">
    <path d="M12 2l2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4z" fill={fill} stroke="#121212" strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

/** The tilted yellow stack ticker between the intro and ~/work. */
export function Marquee() {
  return (
    <>
      <div aria-label="Stack" className="hidden lg:block" style={{ background: "#FFD23F", borderBlock: "3px solid #121212", transform: "rotate(-1.2deg)", margin: "0 -40px", overflow: "hidden", padding: "20px 0" }}>
        <div className="marq">
          {marquee.map((m, i) => (
            <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 30, paddingRight: 30, fontWeight: 700, fontSize: 42, letterSpacing: "-.02em", whiteSpace: "nowrap" }}>
              {m.name}
              <Spark size={30} fill={m.c} />
            </span>
          ))}
        </div>
      </div>
      <div aria-label="Stack" className="m lg:hidden" style={{ background: "#FFD23F", borderBlock: "3px solid #121212", transform: "rotate(-2deg)", margin: "0 -30px", overflow: "hidden", padding: "14px 0" }}>
        <div className="marq">
          {marquee.map((m, i) => (
            <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 18, paddingRight: 18, fontWeight: 700, fontSize: 28, letterSpacing: "-.02em", whiteSpace: "nowrap" }}>
              {m.name}
              <Spark size={22} fill={m.c} />
            </span>
          ))}
        </div>
      </div>
    </>
  );
}
