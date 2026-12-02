import { ImageResponse } from "next/og";

export const alt = "Sithachad Krachaisri | Business Analyst & Full-Stack Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#0b0b0f",
          color: "#fafafa",
        }}
      >
        <div style={{ fontSize: 28, color: "#a1a1aa" }}>Portfolio</div>
        <div style={{ fontSize: 96, fontWeight: 700, marginTop: 16 }}>
          Sithachad Krachaisri
        </div>
        <div style={{ fontSize: 40, color: "#c4b5fd", marginTop: 24 }}>
          Business Analyst & Full-Stack Developer
        </div>
      </div>
    ),
    size,
  );
}
