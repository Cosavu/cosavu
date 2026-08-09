declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement | string,
        options: Record<string, unknown>,
      ) => string
      execute: (widgetId: string) => void
      reset: (widgetId: string) => void
      remove: (widgetId: string) => void
    }
  }
}

const SCRIPT_ID = "cf-turnstile-script"
const CONTAINER_ID = "cf-turnstile-container"

let scriptPromise: Promise<void> | null = null
let widgetId: string | null = null

function loadScript(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject(new Error("No window"))
  if (window.turnstile) return Promise.resolve()
  if (scriptPromise) return scriptPromise

  const fail = (reject: (err: Error) => void, message: string) => {
    document.getElementById(SCRIPT_ID)?.remove()
    scriptPromise = null
    reject(new Error(message))
  }

  scriptPromise = new Promise((resolve, reject) => {
    const existing = document.getElementById(SCRIPT_ID)
    if (existing) {
      existing.addEventListener("load", () => resolve())
      existing.addEventListener("error", () => fail(reject, "Turnstile script failed"))
      if (window.turnstile) resolve()
      return
    }
    const script = document.createElement("script")
    script.id = SCRIPT_ID
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
    script.async = true
    script.onload = () => resolve()
    script.onerror = () => fail(reject, "Turnstile script failed to load")
    document.head.appendChild(script)
  })

  return scriptPromise
}

function ensureContainer(): HTMLElement {
  let el = document.getElementById(CONTAINER_ID)
  if (!el) {
    el = document.createElement("div")
    el.id = CONTAINER_ID
    el.style.cssText = "position:fixed;left:-9999px;bottom:0;width:1px;height:1px;overflow:hidden;"
    document.body.appendChild(el)
  }
  return el
}

export async function getTurnstileToken(): Promise<string> {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  if (!siteKey) return ""

  await loadScript()
  if (!window.turnstile) throw new Error("Turnstile unavailable")

  const container = ensureContainer()

  return new Promise<string>((resolve, reject) => {
    let settled = false
    const finish = (fn: () => void) => {
      if (settled) return
      settled = true
      fn()
    }

    try {
      if (widgetId) {
        window.turnstile!.reset(widgetId)
        window.turnstile!.remove(widgetId)
        widgetId = null
        container.innerHTML = ""
      }

      widgetId = window.turnstile!.render(container, {
        sitekey: siteKey,
        appearance: "interaction-only",
        execution: "execute",
        retry: "auto",
        callback: (token: string) => finish(() => resolve(token)),
        "error-callback": () => finish(() => reject(new Error("Captcha failed"))),
        "timeout-callback": () => finish(() => reject(new Error("Captcha timed out"))),
      })

      window.turnstile!.execute(widgetId)
    } catch (e) {
      finish(() =>
        reject(e instanceof Error ? e : new Error("Captcha failed to start")),
      )
    }
  })
}
