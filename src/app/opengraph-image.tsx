import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Geegee Co — Built Here. Built Different.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "#FAF6F1",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
        }}
      >
        {/* Orange accent dot */}
        <div
          style={{
            position: "absolute",
            top: 48,
            right: 56,
            width: 18,
            height: 18,
            borderRadius: "50%",
            background: "#ff8500",
          }}
        />

        {/* Company name */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 700,
            color: "#000000",
            letterSpacing: "-0.03em",
            marginBottom: 16,
          }}
        >
          Geegee Co
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 28,
            color: "#6b6560",
            letterSpacing: "0.02em",
          }}
        >
          Built Here. Built Different.
        </div>

        {/* Bottom bar */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 6,
            background: "#ff8500",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
