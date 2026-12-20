import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";

/** The link preview: typography only, in the site's paper and ink. */
export const alt = `${profile.name}: ${profile.headline}, ${profile.location}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const serif = await readFile(
    join(process.cwd(), "assets/fonts/InstrumentSerif-Regular.ttf"),
  );

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 88px",
        background: "#faf8f4",
        color: "#161616",
        fontFamily: "Instrument Serif",
      }}
    >
      <div style={{ fontSize: 44 }}>{profile.name}</div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 132, lineHeight: 1, letterSpacing: -2 }}>
          {`${profile.greeting}.`}
        </div>
        <div style={{ fontSize: 40, color: "#6b6760", marginTop: 28 }}>
          {`${profile.headline} · Copenhagen`}
        </div>
      </div>
    </div>,
    { ...size, fonts: [{ name: "Instrument Serif", data: serif }] },
  );
}
