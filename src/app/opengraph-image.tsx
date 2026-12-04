import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} — ${profile.role} · abhay.si`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Share card used by Google, LinkedIn, X, WhatsApp etc. Sticker Terminal style. */
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FFFCF2", padding: 56 }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            background: "#fff",
            border: "6px solid #121212",
            borderRadius: 32,
            boxShadow: "14px 14px 0 #121212",
            overflow: "hidden",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, background: "#FFD23F", borderBottom: "6px solid #121212", padding: "20px 28px" }}>
            {["#FF7AB6", "#fff", "#7CE0B3"].map((c) => (
              <div key={c} style={{ width: 26, height: 26, borderRadius: 13, background: c, border: "4px solid #121212" }} />
            ))}
            <div style={{ marginLeft: 24, fontSize: 30, fontWeight: 700 }}>~/abhay — zsh</div>
          </div>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 64px" }}>
            <div style={{ fontSize: 34, color: "#2F47D9", fontWeight: 700 }}>abhay@os ~ % whoami</div>
            <div style={{ fontSize: 132, fontWeight: 800, letterSpacing: -5, lineHeight: 1.05, marginTop: 10 }}>{profile.name}</div>
            <div style={{ display: "flex", marginTop: 18 }}>
              <div style={{ fontSize: 44, fontWeight: 700, background: "#FFD23F", border: "5px solid #121212", borderRadius: 18, padding: "8px 24px" }}>
                {profile.role}
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 34, fontSize: 32 }}>
              <div style={{ background: "#2F47D9", color: "#fff", border: "4px solid #121212", borderRadius: 999, padding: "6px 22px", fontWeight: 700 }}>abhay.si</div>
              <div>{`${profile.city} · India`}</div>
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
