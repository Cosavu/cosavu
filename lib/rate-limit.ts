type Bucket = { count: number; resetAt: number }

const buckets = new Map<string, Bucket>()

const DEFAULT_MAX = 20
const DEFAULT_WINDOW_MS = 60_000

function maxRequests(): number {
  const n = Number(process.env.RATE_LIMIT_MAX)
  return Number.isFinite(n) && n > 0 ? n : DEFAULT_MAX
}

function windowMs(): number {
  const n = Number(process.env.RATE_LIMIT_WINDOW_MS)
  return Number.isFinite(n) && n > 0 ? n : DEFAULT_WINDOW_MS
}

/** Client IP behind Vercel/proxies. */
export function clientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for")
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim()
    if (first) return first
  }
  const real = req.headers.get("x-real-ip")?.trim()
  if (real) return real
  return "unknown"
}

export type RateLimitResult = {
  ok: boolean
  limit: number
  remaining: number
  resetAt: number
  retryAfterSec: number
}

export function rateLimit(key: string): RateLimitResult {
  const limit = maxRequests()
  const window = windowMs()
  const now = Date.now()

  let bucket = buckets.get(key)
  if (!bucket || now >= bucket.resetAt) {
    bucket = { count: 0, resetAt: now + window }
    buckets.set(key, bucket)
  }

  bucket.count += 1
  const remaining = Math.max(0, limit - bucket.count)
  const retryAfterSec = Math.max(1, Math.ceil((bucket.resetAt - now) / 1000))

  // Occasional cleanup to avoid unbounded map growth
  if (buckets.size > 5000) {
    for (const [k, b] of buckets) {
      if (now >= b.resetAt) buckets.delete(k)
    }
  }

  return {
    ok: bucket.count <= limit,
    limit,
    remaining,
    resetAt: bucket.resetAt,
    retryAfterSec,
  }
}

export function rateLimitHeaders(result: RateLimitResult): HeadersInit {
  return {
    "X-RateLimit-Limit": String(result.limit),
    "X-RateLimit-Remaining": String(result.remaining),
    "X-RateLimit-Reset": String(Math.floor(result.resetAt / 1000)),
    ...(result.ok ? {} : { "Retry-After": String(result.retryAfterSec) }),
  }
}
