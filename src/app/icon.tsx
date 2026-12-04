import { ImageResponse } from "next/og";

// Google shows the site icon next to search results; it needs a square multiple of 48px.
export const size = { width: 96, height: 96 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#FFD23F", border: "8px solid #121212", borderRadius: 24, fontSize: 62, fontWeight: 800, color: "#121212" }}>
        a
      </div>
    ),
    size,
  );
}
