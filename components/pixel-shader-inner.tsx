"use client"

import { Shader, Ascii, Circle, SolidColor } from "shaders/react"

export default function PixelShaderInner() {
  return (
    <Shader
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
      }}
    >
      {/* White background */}
      <SolidColor color="#ffffff" />

      {/* ASCII-rendered off-axis black circle */}
      <Ascii
        characters="@%#*+=-:. "
        cellSize={18}
        fontFamily="JetBrains Mono"
        spacing={1}
        gamma={1}
      >
        <Circle
          color="#000000"
          radius={0.65}
          center={{ x: 0.65, y: 0.55 }}
          softness={0.85}
        />
      </Ascii>
    </Shader>
  )
}
