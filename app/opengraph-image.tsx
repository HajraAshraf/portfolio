import { ImageResponse } from "next/og";
import { profile } from "@/content/site";

// The card shown when the site's link is shared on LinkedIn, WhatsApp, Slack and others.
export const alt = `${profile.name}, ${profile.role}`;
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
          justifyContent: "space-between",
          padding: 80,
          background: "radial-gradient(900px circle at 10% 0%, rgba(45,212,191,0.22), #0b0f14 60%)",
          color: "#e6edf3",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 96,
            height: 96,
            borderRadius: 48,
            background: "#2dd4bf",
            color: "#042f2e",
            fontSize: 40,
            fontWeight: 700,
          }}
        >
          {profile.initials}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>{profile.name}</div>
          <div style={{ fontSize: 36, color: "#2dd4bf", marginTop: 12 }}>Software Engineer · Backend · AI Engineering</div>
          <div style={{ fontSize: 30, color: "#8b98a7", marginTop: 28, maxWidth: 950 }}>{profile.headline}</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
