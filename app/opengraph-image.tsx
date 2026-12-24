import { ImageResponse } from "next/og";
import { siteConfig } from "./lib/site";

// Auto-generated OG image (1200x630), served at /opengraph-image
// To use a designed image instead: delete this file and put
// app/opengraph-image.png in its place.
export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#fff9f5",
          color: "#171717",
        }}
      >
        <div style={{ fontSize: 88, fontWeight: 700 }}>{siteConfig.name}</div>
        <div style={{ fontSize: 40, marginTop: 24, color: "#52525b" }}>
          Online GST Billing Software for India
        </div>
      </div>
    ),
    { ...size }
  );
}
