export type PromptBlock = {
  block_type: string
  content: string
  original_tokens: number
  optimized_tokens: number
  is_compressed: boolean
}

export type PromptIR = {
  original_text: string
  blocks: PromptBlock[]
  total_original_tokens: number
  total_optimized_tokens: number
  latency_ms: number
  optimization_notes?: string | null
}

function asRecord(v: unknown): Record<string, unknown> | null {
  return v && typeof v === "object" && !Array.isArray(v) ? (v as Record<string, unknown>) : null
}

function num(v: unknown, fallback = 0): number {
  return typeof v === "number" && isFinite(v) ? v : fallback
}

function str(v: unknown, fallback = ""): string {
  return typeof v === "string" ? v : fallback
}

function mapBlock(raw: unknown): PromptBlock | null {
  const b = asRecord(raw)
  if (!b) return null
  const content = str(b.content)
  if (!content) return null

  const blockType =
    str(b.block_type) ||
    str(b.kind) ||
    str(b.type) ||
    "INSTRUCTION"

  const original = num(b.original_tokens, content.length / 4)
  const optimized = num(b.optimized_tokens, original)
  const decision = str(b.decision).toLowerCase()
  const isCompressed =
    typeof b.is_compressed === "boolean"
      ? b.is_compressed
      : decision === "compress" || optimized < original

  return {
    block_type: blockType.toUpperCase(),
    content,
    original_tokens: Math.round(original),
    optimized_tokens: Math.round(optimized),
    is_compressed: isCompressed,
  }
}

export function normalizePromptIR(upstream: unknown, fallbackPrompt: string): PromptIR {
  const data = asRecord(upstream) ?? {}

  const blocksRaw = Array.isArray(data.blocks) ? data.blocks : []
  let blocks = blocksRaw.map(mapBlock).filter((b): b is PromptBlock => b != null)

  const optimizedPrompt = str(data.optimized_prompt)
  if (blocks.length === 0 && optimizedPrompt) {
    const originalEst = Math.round(fallbackPrompt.length / 4)
    const optimizedEst = Math.round(optimizedPrompt.length / 4)
    blocks = [
      {
        block_type: "INSTRUCTION",
        content: optimizedPrompt,
        original_tokens: originalEst,
        optimized_tokens: optimizedEst,
        is_compressed: optimizedEst < originalEst,
      },
    ]
  }

  if (blocks.length === 0) {
    const originalEst = Math.round(fallbackPrompt.length / 4)
    blocks = [
      {
        block_type: "INSTRUCTION",
        content: fallbackPrompt,
        original_tokens: originalEst,
        optimized_tokens: originalEst,
        is_compressed: false,
      },
    ]
  }

  const fromBlocksOriginal = blocks.reduce((s, b) => s + b.original_tokens, 0)
  const fromBlocksOptimized = blocks.reduce((s, b) => s + b.optimized_tokens, 0)

  return {
    original_text: str(data.original_text, fallbackPrompt),
    blocks,
    total_original_tokens: num(data.total_original_tokens, fromBlocksOriginal),
    total_optimized_tokens: num(data.total_optimized_tokens, fromBlocksOptimized),
    latency_ms: num(data.latency_ms, 0),
    optimization_notes: str(data.optimization_notes) || null,
  }
}
/** Keep compression fraction in [0, 1]. */
function clampUnit(v: number): number {
  if (!isFinite(v)) return 0
  return Math.min(1, Math.max(0, v))
}

export function compressionRatio(ir: PromptIR, upstream: unknown): number {
  const data = asRecord(upstream)
  const reduction = data ? data.reduction_pct : undefined
  if (typeof reduction === "number" && isFinite(reduction)) {
    const normalized = reduction > 1 ? reduction / 100 : reduction
    return clampUnit(normalized)
  }

  const notes = ir.optimization_notes
  if (notes) {
    const m = notes.match(/compression\s*=\s*([0-9]*\.?[0-9]+)\s*%?/i)
    if (m) {
      const v = parseFloat(m[1])
      if (isFinite(v)) {
        const normalized = v > 1 ? v / 100 : v
        return clampUnit(normalized)
      }
    }
  }

  const orig = ir.total_original_tokens
  const opt = ir.total_optimized_tokens
  if (orig > 0 && opt <= orig) return clampUnit((orig - opt) / orig)
  return 0
}
