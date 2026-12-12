import { ImageResponse } from "next/og";
import { siteConfig } from "@/config/site.config";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div
      style={{
        background: "#fff",
        color: "#141414",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "60px 73px",
        width: "100%",
        height: "100%",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderBottom: "1px solid #e5e5e3",
          paddingBottom: 22,
        }}
      >
        <span style={{ color: "#141414", fontSize: 28 }}>jj.</span>
        <span style={{ color: "#4b4b4a", fontSize: 21 }}>
          {siteConfig.location}
        </span>
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 112,
          letterSpacing: -5,
          fontWeight: 700,
          alignItems: "baseline",
        }}
      >
        {siteConfig.name}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 27,
          color: "#4b4b4a",
          borderTop: "1px solid #e5e5e3",
          paddingTop: 24,
        }}
      >
        {siteConfig.role} / React, Node.js & Python
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
