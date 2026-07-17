import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Mamanpazi — Homemade Persian Flavor";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #f1e6d3 0%, #ebe0cf 50%, #e2a22733 100%)",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: "50%",
            background: "#e2a227",
            marginBottom: 32,
            opacity: 0.9,
          }}
        />
        <div style={{ fontSize: 72, color: "#211712", letterSpacing: "-0.02em" }}>
          Mamanpazi
        </div>
        <div style={{ fontSize: 28, color: "#4a3b2a", marginTop: 16, opacity: 0.85 }}>
          Homemade Persian flavor · Canada
        </div>
      </div>
    ),
    { ...size },
  );
}
