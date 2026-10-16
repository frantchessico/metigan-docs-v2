import { useSyncExternalStore } from "react"

// Tiny shared stores: the open overlays, and the code language the reader
// picked last (every code card with that tab follows it, like the canvas).
function store<T>(initial: T) {
  let value = initial
  const subs = new Set<() => void>()
  return {
    get: () => value,
    set(v: T) {
      value = v
      subs.forEach((f) => f())
    },
    sub(f: () => void) {
      subs.add(f)
      return () => {
        subs.delete(f)
      }
    },
  }
}

export type Overlay = "none" | "search" | "menu"
export const overlay = store<Overlay>("none")
export function useOverlay() {
  return useSyncExternalStore(overlay.sub, overlay.get)
}

function readLang(): string | null {
  try {
    return localStorage.getItem("docs.lang")
  } catch {
    return null
  }
}
export const lang = store<string | null>(readLang())
lang.sub(() => {
  try {
    const v = lang.get()
    if (v) localStorage.setItem("docs.lang", v)
  } catch {
    /* private mode */
  }
})
export function useLang() {
  return useSyncExternalStore(lang.sub, lang.get)
}

// Labels that name a language; tabs like "200" or "Request" stay per card.
export const LANGS = new Set(["Node.js", "Go", "Python", "PHP", "cURL"])
