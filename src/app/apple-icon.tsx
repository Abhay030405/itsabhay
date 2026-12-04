import { ImageResponse } from "next/og";

// Home-screen icon for iOS.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#FFD23F", border: "14px solid #121212", borderRadius: 40, fontSize: 116, fontWeight: 800, color: "#121212" }}>
        a
      </div>
    ),
    size,
  );
}
