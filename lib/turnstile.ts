import { clientIp } from "@/lib/rate-limit"

type TurnstileVerifyResponse = {
  success: boolean
  "error-codes"?: string[]
}

export async function verifyTurnstileToken(
  token: unknown,
  req?: Request,
): Promise<{ ok: boolean; error?: string }> {
  const secret = process.env.TURNSTILE_SECRET_KEY
  if (!secret) {
    // Allow skip only for local/dev or an explicit bypass flag.
    const bypass =
      process.env.TURNSTILE_BYPASS === "1" ||
      process.env.NODE_ENV === "development"
    if (bypass) return { ok: true }
    return { ok: false, error: "Captcha is not configured on the server" }
  }

  if (typeof token !== "string" || !token.trim()) {
    return { ok: false, error: "Captcha required" }
  }

  const body = new URLSearchParams()
  body.set("secret", secret)
  body.set("response", token.trim())
  if (req) {
    const ip = clientIp(req)
    if (ip && ip !== "unknown") body.set("remoteip", ip)
  }

  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      cache: "no-store",
    })
    const data = (await res.json()) as TurnstileVerifyResponse
    if (!data.success) {
      return { ok: false, error: "Captcha verification failed" }
    }
    return { ok: true }
  } catch {
    return { ok: false, error: "Captcha verification unavailable" }
  }
}
