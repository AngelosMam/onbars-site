import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "OnBars — Train on bars. Own the bars.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public/onbars-logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 96px",
          background: "radial-gradient(circle at 78% 50%, #2a1260 0%, #050505 55%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 40, fontWeight: 700, color: "#a1a1aa" }}>OnBars</div>
          <div style={{ fontSize: 88, fontWeight: 900, lineHeight: 1, marginTop: 24, letterSpacing: -3 }}>
            Train on bars.
          </div>
          <div
            style={{
              fontSize: 88,
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: -3,
              backgroundImage: "linear-gradient(100deg, #22c55e, #06b6d4 30%, #7c3aed 65%, #f43f5e)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            Own the bars.
          </div>
          <div style={{ fontSize: 30, color: "#a1a1aa", marginTop: 32 }}>
            65,000+ calisthenics parks · iOS & Android
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={380} height={380} alt="" />
      </div>
    ),
    size
  );
}
