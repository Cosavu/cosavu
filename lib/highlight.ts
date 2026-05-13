export type Lang = "ts" | "py" | "bash" | "json"

const tsKws = ["import", "from", "const", "let", "await", "async", "new", "for", "of", "return", "function", "if", "else", "process", "type", "interface"]
const pyKws = ["import", "from", "for", "in", "print", "await", "def", "return", "class", "if", "else", "elif", "True", "False", "None", "os"]

export function highlight(code: string, lang: Lang): string {
  if (lang === "bash") {
    return code
      .split("\n")
      .map((line) => {
        const l = line
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
        const trimmed = l.trimStart()
        if (trimmed.startsWith("#")) {
          return `<span style="color:#9ca3af">${l}</span>`
        }
        if (trimmed.startsWith("$")) {
          return l.replace(/^(\s*)(\$)(\s)/, '$1<span style="color:#9ca3af">$2</span>$3')
        }
        return `<span style="color:#9ca3af">${l}</span>`
      })
      .join("\n")
  }

  if (lang === "json") {
    return code
      .split("\n")
      .map((line) => {
        let l = line
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")

        l = l.replace(/("[^"]*"\s*:)/g, '<span style="color:#3b82f6">$1</span>')
        l = l.replace(/(?<!:)("[^"]*")(?!\s*:)/g, '<span style="color:#16a34a">$1</span>')
        l = l.replace(/:\s*("[^"]*")/g, (m) => m.replace(/("[^"]*")/, '<span style="color:#16a34a">$1</span>'))
        l = l.replace(/\b(\d+\.?\d*)\b/g, '<span style="color:#f97316">$1</span>')
        l = l.replace(/\b(true|false|null)\b/g, '<span style="color:#3b82f6">$1</span>')
        return l || "&nbsp;"
      })
      .join("\n")
  }

  return code
    .split("\n")
    .map((line) => {
      let l = line
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")

      const trimmed = l.trimStart()
      if (trimmed.startsWith("//") || trimmed.startsWith("#")) {
        return `<span style="color:#9ca3af">${l}</span>`
      }

      const strs: string[] = []
      l = l.replace(/"[^"\\]*(?:\\.[^"\\]*)*"|'[^'\\]*(?:\\.[^'\\]*)*'|`[^`\\]*(?:\\.[^`\\]*)*`/g, (m) => {
        strs.push(m)
        return `\x00S${strs.length - 1}\x00`
      })

      const kws = lang === "py" ? pyKws : tsKws
      for (const kw of kws) {
        l = l.replace(new RegExp(`\\b(${kw})\\b`, "g"), `\x01$1\x01`)
      }

      l = l.replace(/\b(\d+\.?\d*)\b/g, `\x02$1\x02`)

      l = l
        .replace(/\x01([^\x01]+)\x01/g, '<span style="color:#3b82f6">$1</span>')
        .replace(/\x02([^\x02]+)\x02/g, '<span style="color:#f97316">$1</span>')

      strs.forEach((s, i) => {
        l = l.replace(`\x00S${i}\x00`, `<span style="color:#16a34a">${s}</span>`)
      })

      return l || "&nbsp;"
    })
    .join("\n")
}
