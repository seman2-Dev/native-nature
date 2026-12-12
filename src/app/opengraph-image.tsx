import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site";

export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Default social card for pages that have no photo of their own. It uses no photograph. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 80, background: "#0c3427", color: "#f3f7e9" }}>
        <div style={{ fontSize: 40, letterSpacing: 6, color: "#f4c542" }}>{siteConfig.name}</div>
        <div style={{ fontSize: 76, marginTop: 28, lineHeight: 1.1 }}>{siteConfig.tagline}</div>
        <div style={{ fontSize: 30, marginTop: 36, opacity: 0.85 }}>Eight countries, sourced species records, no filler.</div>
      </div>
    ),
    size,
  );
}
