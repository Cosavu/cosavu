import { ImageResponse } from "next/og"

export const runtime = "edge"
export const alt = "Cosavu — The Context Intelligence Infrastructure Company for LLMs"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          padding: "72px 80px",
          fontFamily: "monospace",
        }}
      >
        {/* Top — brand mark */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 32,
              height: 32,
              backgroundColor: "#0a0a0a",
              display: "flex",
            }}
          />
          <div
            style={{
              fontSize: 24,
              color: "#0a0a0a",
              fontWeight: 600,
              letterSpacing: -0.5,
            }}
          >
            Cosavu
          </div>
        </div>

        {/* Center — big headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
            marginTop: -20,
          }}
        >
          <div
            style={{
              fontSize: 76,
              lineHeight: 1.05,
              color: "#0a0a0a",
              letterSpacing: -2,
              display: "flex",
            }}
          >
            Give your LLM
          </div>
          <div style={{ display: "flex" }}>
            <div
              style={{
                fontSize: 76,
                lineHeight: 1.05,
                color: "#ffffff",
                backgroundColor: "#2563eb",
                padding: "4px 18px",
                letterSpacing: -2,
              }}
            >
              Context Intelligence
            </div>
          </div>
          <div
            style={{
              fontSize: 76,
              lineHeight: 1.05,
              color: "#0a0a0a",
              letterSpacing: -2,
              display: "flex",
            }}
          >
            not just tokens.
          </div>
        </div>

        {/* Bottom — meta row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 32,
            borderTop: "1px solid #e5e5e5",
            paddingTop: 24,
          }}
        >
          <div
            style={{
              fontSize: 20,
              color: "#525252",
              lineHeight: 1.4,
              display: "flex",
              maxWidth: 700,
            }}
          >
            ContextAPI · DataAPI · VexaAgent — the context intelligence infrastructure for any LLM.
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#737373",
              letterSpacing: 2,
              textTransform: "uppercase",
              display: "flex",
            }}
          >
            cosavu.com
          </div>
        </div>
      </div>
    ),
    { ...size },
  )
}
