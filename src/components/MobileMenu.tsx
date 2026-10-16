import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import { GROUPS, itemForPath } from "../nav"
import { overlay, useOverlay } from "../lib/store"
import { Logo } from "."

/** The phone menu, from the canvas MobileMenu board. */
export default function MobileMenu() {
  const open = useOverlay() === "menu"
  const { pathname } = useLocation()
  const here = itemForPath(pathname)
  const api = here?.group === "API reference"

  useEffect(() => {
    if (!open) return
    document.documentElement.style.overflow = "hidden"
    const esc = (e: KeyboardEvent) => e.key === "Escape" && overlay.set("none")
    window.addEventListener("keydown", esc)
    requestAnimationFrame(() => document.querySelector(".mm .side-a.on")?.scrollIntoView({ block: "center" }))
    return () => {
      document.documentElement.style.overflow = ""
      window.removeEventListener("keydown", esc)
    }
  }, [open])

  if (!open) return null
  return (
    <div className="mm" role="dialog" aria-modal="true" aria-label="Menu">
      <header style={{ height: 58, flex: "none", padding: "0 12px 0 18px", display: "flex", alignItems: "center", gap: 8, borderBottom: "1px solid rgba(255,255,255,.07)" }}>
        <Logo size={20} text={16} chip={11} />
        <span style={{ flex: 1 }} />
        <button type="button" aria-label="Close the menu" onClick={() => overlay.set("none")} style={{ width: 44, height: 44, border: 0, borderRadius: 99, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.06)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.12)", cursor: "pointer" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </header>

      <div style={{ padding: "14px 12px 0", flex: "none" }}>
        <a href="#search" onClick={(e) => { e.preventDefault(); overlay.set("search") }} style={{ display: "flex", alignItems: "center", gap: 10, height: 46, padding: "0 14px", borderRadius: 14, background: "rgba(255,255,255,.04)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.1)", fontSize: 14, color: "#6F6A80" }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8D899C" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>Search docs…
        </a>
        <div style={{ marginTop: 12, display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 8 }}>
          <a href="/quickstart" className={api ? "mm-seg" : "mm-seg on"}>Guides</a>
          <a href="/api" className={api ? "mm-seg on" : "mm-seg"}>API reference</a>
        </div>
      </div>

      <nav aria-label="Docs" style={{ padding: "4px 12px 120px", flex: 1, overflowY: "auto", boxSizing: "border-box" }}>
        {GROUPS.map((g) => (
          <div key={g.title}>
            <p className="side-h">{g.title}</p>
            {g.items.map((it) => (
              <a key={it.id} href={it.path} className={it.path === pathname ? "side-a on" : "side-a"}>
                {it.label}
              </a>
            ))}
          </div>
        ))}
      </nav>

      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, padding: "14px 12px 18px", background: "linear-gradient(180deg, rgba(6,5,9,0), #060509 30%)" }}>
        <a href="https://app.metigan.io" style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 50, borderRadius: 999, color: "#FFFFFF", fontSize: 15, fontWeight: 500, background: "linear-gradient(180deg, #A47BFF, #7C3AED)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.35), 0 0 0 1px rgba(124,58,237,.6)" }}>
          Open the dashboard
        </a>
      </div>
    </div>
  )
}
