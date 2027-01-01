import { ImageResponse } from "next/og"
import { LOGO_PATHS } from "@/components/logo"

export const alt = "Chegou um pedido de orçamento. Em quanto tempo sai a resposta? Jorge Figueredo, Recife e região."
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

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
          padding: 72,
          background: "#0B0E13",
          color: "#F2F4F7",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24, fontSize: 34 }}>
          <svg width="80" height="64" viewBox="51 92 410 328" fill="#FFB020">
            <path d={LOGO_PATHS.hook} />
            {LOGO_PATHS.bars.map((bar) => (
              <rect key={`${bar.y}-${bar.width}`} {...bar} rx={6} />
            ))}
          </svg>
          Jorge Figueredo
        </div>
        <div style={{ display: "flex", fontSize: 82, lineHeight: 1.08, letterSpacing: -3 }}>
          Chegou um pedido de orçamento. Em quanto tempo sai a resposta?
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#7D8694" }}>
          Site, automação e sistema para negócio pequeno. Recife e região.
        </div>
      </div>
    ),
    size,
  )
}
