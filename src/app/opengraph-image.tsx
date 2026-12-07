import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "100studios — Ideas. Built for the Future.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/100-logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "radial-gradient(ellipse 80% 90% at 85% 110%, #3a3b3f 0%, #0c0c0d 45%, #000 75%)",
          color: "#fff",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse requires <img> */}
        <img src={logoSrc} width={247} height={48} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 1 }}>Ideas. Built</div>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: "-0.05em", lineHeight: 1.05, color: "#b9bcc2" }}>
            for the Future.
          </div>
          <div style={{ marginTop: 36, fontSize: 22, letterSpacing: "0.4em", color: "#888" }}>BUILD · INNOVATE · GROW</div>
        </div>
      </div>
    ),
    size,
  );
}
