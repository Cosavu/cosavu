"use client"

import dynamic from "next/dynamic"

// shaders/react uses three.js + WebGPU/WebGL. It can mis-init when imported
// the normal way under Next 16's RSC pipeline. Dynamic import with ssr:false
// guarantees the canvas mounts only on the client, after the parent has size.
const ShaderInner = dynamic(() => import("./pixel-shader-inner"), {
  ssr: false,
  loading: () => <div className="size-full bg-muted" />,
})

export function PixelShader({ className }: { className?: string }) {
  return (
    <div
      className={"relative overflow-hidden bg-white " + (className ?? "")}
      style={{ width: "100%", height: "100%" }}
    >
      <ShaderInner />
    </div>
  )
}
