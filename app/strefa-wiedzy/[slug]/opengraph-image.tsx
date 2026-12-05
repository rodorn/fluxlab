import { ImageResponse } from "next/og";
import { poradnikPoSlugu } from "@/lib/poradniki";

export const alt = "Fluxlab, strefa wiedzy";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage({ params }: { params: Promise<{ slug: string }> }) {
  const p = poradnikPoSlugu((await params).slug);
  const tytul = p?.tytul ?? "Strefa wiedzy";
  const akcent = p?.akcent ?? "";
  const [przed, po] = akcent && tytul.includes(akcent) ? tytul.split(akcent) : [tytul, ""];
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", background: "#0f172a", padding: "72px", color: "#f8fafc" }}>
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 4, color: "#818cf8", textTransform: "uppercase" }}>Fluxlab · Strefa wiedzy</div>
        <div style={{ display: "flex", flexWrap: "wrap", fontSize: 68, fontWeight: 700, lineHeight: 1.12 }}>
          <span>{przed.replace(/ $/, "\u00a0")}</span>
          {akcent && <span style={{ color: "#818cf8" }}>{akcent}</span>}
          <span>{po.replace(/^ /, "\u00a0")}</span>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#94a3b8" }}>fluxlab.pl</div>
      </div>
    ),
    size,
  );
}
