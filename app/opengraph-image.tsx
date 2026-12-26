import { ImageResponse } from "next/og"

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
          background: "#fbfaf7",
          color: "#161513",
        }}
      >
        <div style={{ display: "flex", fontSize: 34 }}>Jorge Figueredo</div>
        <div style={{ display: "flex", fontSize: 82, lineHeight: 1.08, letterSpacing: -3 }}>
          Chegou um pedido de orçamento. Em quanto tempo sai a resposta?
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#4a4640" }}>
          Site, automação e sistema para negócio pequeno. Recife e região.
        </div>
      </div>
    ),
    size,
  )
}
