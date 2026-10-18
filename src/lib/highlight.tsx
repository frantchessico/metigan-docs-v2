import type { ReactNode } from "react"
import type { Lang } from "../snippets"

// A small highlighter that paints with the boards' code classes:
// .k keyword, .s string, .c comment, .v number.
const KEYWORDS: Record<Lang, string[]> = {
  js: ["import", "from", "const", "let", "await", "async", "new", "export", "function", "return", "if", "try", "catch", "class", "constructor", "private", "readonly", "true", "false", "null"],
  go: ["import", "package", "func", "var", "const", "if", "return", "nil", "for", "range", "switch", "case", "err", "ctx", "true", "false", "defer", "type", "struct"],
  py: ["from", "import", "def", "return", "with", "as", "if", "not", "or", "and", "try", "except", "True", "False", "None", "for", "in"],
  php: ["use", "new", "function", "return", "if", "try", "catch", "true", "false", "null", "fn"],
  sh: ["curl", "go", "pip", "npm", "composer", "swaks"],
  json: ["true", "false", "null"],
  http: ["POST", "GET"],
  html: ["async", "defer"],
  css: ["layer", "media", "import"],
}

const COMMENT: Record<Lang, RegExp | null> = {
  js: /\/\/.*$/,
  go: /\/\/.*$/,
  py: /#.*$/,
  php: /\/\/.*$/,
  sh: /(^|\s)#.*$/,
  json: null,
  http: null,
  html: /<!--.*-->/,
  css: /\/\*.*\*\//,
}

export function highlight(code: string, lang: Lang): ReactNode[] {
  const kw = new RegExp(`\\b(${KEYWORDS[lang].map((k) => k.replace(/\$/g, "\\$")).join("|")})\\b`, "g")
  const out: ReactNode[] = []
  let key = 0
  code.split("\n").forEach((line, li) => {
    if (li) out.push("\n")
    let rest = line
    let tail: ReactNode = null
    const cm = COMMENT[lang]
    if (cm) {
      const m = cm.exec(rest)
      // Only a comment when it is not inside a string.
      if (m && (rest.slice(0, m.index).split('"').length % 2 === 1) && (rest.slice(0, m.index).split("'").length % 2 === 1) && !/:\/\/$/.test(rest.slice(0, m.index + 2))) {
        tail = <span key={key++} className="c">{rest.slice(m.index)}</span>
        rest = rest.slice(0, m.index)
      }
    }
    if (lang === "sh" && rest.startsWith("$ ")) {
      out.push(<span key={key++} className="c">$</span>)
      rest = rest.slice(1)
    }
    const parts = rest.split(/("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`[^`]*`)/)
    parts.forEach((p, i) => {
      if (!p) return
      if (i % 2) {
        out.push(<span key={key++} className="s">{p}</span>)
        return
      }
      let last = 0
      const segs: ReactNode[] = []
      p.replace(/\b\d+(?:\.\d+)?\b/g, "\u0000$&\u0000")
        .split("\u0000")
        .forEach((seg, j) => {
          if (j % 2) {
            segs.push(<span key={key++} className="v">{seg}</span>)
            return
          }
          kw.lastIndex = 0
          last = 0
          let m: RegExpExecArray | null
          while ((m = kw.exec(seg))) {
            if (m.index > last) segs.push(seg.slice(last, m.index))
            segs.push(<span key={key++} className="k">{m[0]}</span>)
            last = m.index + m[0].length
          }
          if (last < seg.length) segs.push(seg.slice(last))
        })
      out.push(...segs)
    })
    if (tail) out.push(tail)
  })
  return out
}
