import { ImageResponse } from "next/og";

export const alt = "Rayshan Gani Putra - Fullstack Web Developer";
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
          justifyContent: "space-between",
          background: "#101010",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              background: "#E50914",
            }}
          />
          <div style={{ color: "#A0A0A0", fontSize: 24, letterSpacing: 8 }}>
            PORTFOLIO
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              color: "#FFFFFF",
              fontSize: 82,
              fontWeight: 700,
              lineHeight: 1.05,
            }}
          >
            Rayshan Gani Putra
          </div>
          <div style={{ color: "#E50914", fontSize: 38, fontWeight: 600 }}>
            Fullstack Web Developer
          </div>
          <div style={{ color: "#A0A0A0", fontSize: 28 }}>
            Laravel · React · Node.js · Bandung, Indonesia
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: "#A0A0A0",
            fontSize: 24,
          }}
        >
          <div>rayshangp@gmail.com</div>
          <div>github.com/Rayshan10</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
