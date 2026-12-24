import { ImageResponse } from "next/og";

export const alt =
  "Ian Allish — Business Analytics & AI. Average repair time fell from 4.0 to 1.6 days at Best Buy.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function SocialPreview() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        padding: 72,
        background: "#211e1b",
        color: "#fcfaf7",
      }}
    >
      <div style={{ fontSize: 34, color: "#ffa94d", letterSpacing: 4 }}>
        BUSINESS ANALYTICS &amp; AI
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 124,
          fontWeight: 700,
          letterSpacing: -6,
        }}
      >
        Ian Allish<span style={{ color: "#ff8200" }}>.</span>
      </div>
      <div style={{ fontSize: 44, marginBottom: 60 }}>
        I turn messy operational data into decisions.
      </div>
      <div style={{ fontSize: 28 }}>Average repair time at Best Buy</div>
      {[4, 1.6].map((days) => (
        <div
          key={days}
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 30,
            marginTop: 18,
          }}
        >
          <div
            style={{
              height: 22,
              width: days * 195,
              background: days === 4 ? "#aaa399" : "#ff8200",
              marginRight: 24,
            }}
          />
          {days.toFixed(1)} days
        </div>
      ))}
    </div>,
    size,
  );
}
