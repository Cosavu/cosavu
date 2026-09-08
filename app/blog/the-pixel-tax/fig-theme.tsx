"use client"

import { useTheme } from "next-themes"
import { useEffect } from "react"

/** Keeps figure zoom links pointed at the visible light/dark artboard. */
export function FigThemeSync() {
  const { resolvedTheme } = useTheme()

  useEffect(() => {
    const dark = resolvedTheme === "dark"
    document.querySelectorAll<HTMLAnchorElement>("a.fig-zoom[data-dark][data-light]").forEach((a) => {
      const target = dark ? a.dataset.dark : a.dataset.light
      if (target) a.href = target
    })
  }, [resolvedTheme])

  return null
}
