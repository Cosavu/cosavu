const DEFAULT_ALLOWED_ORIGINS = [
  "https://www.cosavu.com",
  "https://cosavu.com",
  "http://localhost:3000",
]

/** Origins allowed to call public demo API proxies. Override with ALLOWED_ORIGINS (comma-separated). */
export function getAllowedOrigins(): string[] {
  const fromEnv = process.env.ALLOWED_ORIGINS?.split(",")
    .map((o) => o.trim())
    .filter(Boolean)
  return fromEnv && fromEnv.length > 0 ? fromEnv : DEFAULT_ALLOWED_ORIGINS
}

export function isAllowedOrigin(req: Request): boolean {
  const allowed = getAllowedOrigins()
  const origin = req.headers.get("origin")
  const referer = req.headers.get("referer")

  if (origin && allowed.includes(origin)) return true
  if (referer && allowed.some((a) => referer.startsWith(a))) return true
  return false
}
