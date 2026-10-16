import { useEffect, useState } from "react"

// The id of the heading the reader is on: the last section heading above
// the top quarter of the window.
export function useActiveHeading(): string | null {
  const [id, setId] = useState<string | null>(null)
  useEffect(() => {
    let raf = 0
    const run = () => {
      raf = 0
      const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(".toc-a, .mtoc-a"))
      const ids = Array.from(new Set(links.map((a) => a.getAttribute("href")?.slice(1)).filter(Boolean) as string[]))
      const line = window.innerHeight * 0.25
      let cur: string | null = ids[0] ?? null
      for (const h of ids) {
        const el = document.getElementById(h)
        if (el && el.getBoundingClientRect().top - line <= 0) cur = h
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4 && ids.length) cur = ids[ids.length - 1]
      setId(cur)
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(run)
    }
    run()
    window.addEventListener("scroll", on, { passive: true })
    window.addEventListener("resize", on)
    return () => {
      window.removeEventListener("scroll", on)
      window.removeEventListener("resize", on)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])
  return id
}
