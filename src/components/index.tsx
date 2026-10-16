/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState, type CSSProperties, type MouseEvent, type ReactNode } from "react"
import { useLocation } from "react-router-dom"
import { GROUPS, METHOD_COLORS, itemForPath } from "../nav"
import { SNIPPETS } from "../snippets"
import { highlight } from "../lib/highlight"
import { LANGS, lang as langStore, overlay, useLang } from "../lib/store"
import { useActiveHeading } from "../lib/scrollspy"

export { MobileToc } from "./MobileToc"

const LOGO = "M84 270V190A70 70 0 0 1 224 190V270H176V190A22 22 0 0 0 132 190V270ZM176 270V150A70 70 0 0 1 316 150V270H268V150A22 22 0 0 0 224 150V270Z"

function openSearch(e?: MouseEvent) {
  e?.preventDefault()
  overlay.set("search")
}
function openMenu(e?: MouseEvent) {
  e?.preventDefault()
  overlay.set("menu")
}

const TABS: [string, string, string][] = [
  ["guides", "Guides", "/quickstart"],
  ["api", "API reference", "/api"],
  ["sdks", "SDKs", "/sdks"],
  ["webhooks", "Webhooks", "/webhooks"],
]

export function Logo({ size = 22, text = 17, chip = 11.5 }: { size?: number; text?: number; chip?: number }) {
  return (
    <a href="/" aria-label="Metigan Docs" style={{ display: "inline-flex", alignItems: "center", gap: size > 20 ? 9 : 8, color: "#FFFFFF", textDecoration: "none" }}>
      <svg width={size} height={Math.round((size * 18) / 22)} viewBox="84 80 232 190" aria-hidden="true">
        <path d={LOGO} fill="#FFFFFF" />
      </svg>
      <span style={{ fontSize: text, fontWeight: 600, letterSpacing: "-0.04em" }}>metigan</span>
      <span style={{ height: size > 20 ? 22 : 20, padding: size > 20 ? "0 9px" : "0 8px", borderRadius: 999, background: "rgba(159,103,255,.16)", color: "#D2C0FF", fontSize: chip, fontWeight: 500, display: "inline-flex", alignItems: "center" }}>Docs</span>
    </a>
  )
}

/** The canvas Header component, plus the phone header from the Mobile board. */
export function Header({ section }: { section: string }) {
  return (
    <div className="docs-header" style={{ position: "sticky", top: 0, zIndex: 30 }}>
      <header className="hdr-desk" style={{ height: 64, padding: "0 28px", display: "flex", alignItems: "center", gap: 22, borderBottom: "1px solid rgba(255,255,255,.07)", background: "rgba(6,5,9,.88)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", color: "#F4F2F8", fontFamily: "Poppins, system-ui, sans-serif" }}>
        <Logo />
        <nav className="hdr-tabs" style={{ display: "flex", gap: 22, marginLeft: 18, fontSize: 13.5 }}>
          {TABS.map(([id, label, href]) => (
            <a key={id} href={href} className="hdr-tab" style={{ textDecoration: "none", color: id === section ? "#FFFFFF" : "#A9A5B6" }}>
              {label}
            </a>
          ))}
        </nav>
        <span style={{ flex: 1 }} />
        <a href="#search" onClick={openSearch} className="hdr-search" style={{ display: "flex", alignItems: "center", gap: 10, width: 260, height: 38, padding: "0 8px 0 14px", borderRadius: 999, background: "rgba(255,255,255,.04)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.1)", fontSize: 13, color: "#6F6A80", boxSizing: "border-box", textDecoration: "none" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8D899C" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <span style={{ flex: 1 }}>Search docs…</span>
          <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 22, height: 22, padding: "0 6px", borderRadius: 6, fontFamily: "JetBrains Mono, monospace", fontSize: 11, color: "#A9A5B6", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.14)" }}>⌘K</span>
        </a>
        <a href="https://app.metigan.io" className="btn-dash" style={{ display: "inline-flex", alignItems: "center", height: 38, padding: "0 16px", borderRadius: 999, fontSize: 13, fontWeight: 500, color: "#FFFFFF", textDecoration: "none", background: "linear-gradient(180deg, #A47BFF, #7C3AED)", boxShadow: "inset 0 1px 0 rgba(255,255,255,.35), 0 0 0 1px rgba(124,58,237,.6)" }}>
          Dashboard
        </a>
      </header>

      <MobileHeader />
    </div>
  )
}

/** The phone header and breadcrumb from the Mobile board (shown under 800px). */
export function MobileHeader() {
  const { pathname } = useLocation()
  const here = pathname === "/" ? undefined : itemForPath(pathname)
  return (
    <>
    <header className="hdr-mob" style={{ height: 58, padding: "0 12px 0 18px", alignItems: "center", gap: 8, borderBottom: "1px solid rgba(255,255,255,.07)", background: "rgba(6,5,9,.9)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", color: "#F4F2F8", fontFamily: "Poppins, system-ui, sans-serif" }}>
      <Logo size={20} text={16} chip={11} />
      <span style={{ flex: 1 }} />
      <a href="#search" onClick={openSearch} aria-label="Search" style={{ width: 44, height: 44, borderRadius: 99, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#D6D3E0" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
      </a>
      <a href="#menu" onClick={openMenu} aria-label="Open the menu" style={{ width: 44, height: 44, borderRadius: 99, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.12)" }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 9h16M4 15h16" /></svg>
      </a>
    </header>
    {here && (
      <a href="#menu" onClick={openMenu} className="hdr-crumb" style={{ alignItems: "center", gap: 8, height: 48, padding: "0 18px", borderBottom: "1px solid rgba(255,255,255,.06)", background: "#060509", fontSize: 13, color: "#A9A5B6", fontFamily: "Poppins, system-ui, sans-serif", textDecoration: "none" }}>
        <span>{here.group}</span>
        <span>›</span>
        <span style={{ color: "#FFFFFF" }}>{here.label}</span>
        <span style={{ flex: 1 }} />
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8D899C" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
      </a>
    )}
    </>
  )
}

/** The canvas Sidebar component. */
export function Sidebar({ active }: { active: string }) {
  const base: CSSProperties = { display: "flex", alignItems: "center", gap: 8, padding: "7px 12px", borderRadius: 10, fontSize: 13.5, textDecoration: "none" }
  return (
    <nav aria-label="Docs" className="docs-side" style={{ width: 264, boxSizing: "border-box", padding: "18px 16px 48px 28px", borderRight: "1px solid rgba(255,255,255,.06)", background: "#060509", color: "#A9A5B6", fontFamily: "Poppins, system-ui, sans-serif", minHeight: "100%" }}>
      <div className="docs-side-in">
        {GROUPS.map((g) => (
          <div key={g.title}>
            <p style={{ margin: "22px 0 6px", fontSize: 11.5, fontWeight: 500, letterSpacing: ".12em", textTransform: "uppercase", color: "#6F6A80" }}>{g.title}</p>
            {g.items.map((it) => {
              const on = it.id === active
              const c = it.method ? METHOD_COLORS[it.method] : null
              return (
                <a key={it.id} href={it.path} className={on ? "side-link on" : "side-link"} aria-current={on ? "page" : undefined} style={{ ...base, ...(on ? { background: "rgba(159,103,255,.12)", color: "#FFFFFF", boxShadow: "inset 2px 0 0 #A783FF" } : { color: "#A9A5B6" }) }}>
                  {c && <span style={{ display: "inline-flex", alignItems: "center", height: 18, padding: "0 6px", borderRadius: 5, fontFamily: "JetBrains Mono, monospace", fontSize: 9.5, fontWeight: 500, background: c[0], color: c[1] }}>{it.method}</span>}
                  {it.label}
                </a>
              )
            })}
          </div>
        ))}
      </div>
    </nav>
  )
}

// ---- code cards ------------------------------------------------------------

type TabCtx = { k: string; labels: string[]; initial: number; active: number; pick: (i: number) => void }
const TabContext = createContext<TabCtx | null>(null)

/** A board card whose tab bar switches the code below it. */
export function TabCard({ k, labels, initial, children }: { k: string; labels: string[]; initial: number; children: ReactNode }) {
  const [local, setLocal] = useState(initial)
  const chosen = useLang()
  const synced = labels.some((l) => LANGS.has(l))
  const ci = chosen ? labels.indexOf(chosen) : -1
  const usable = synced && ci >= 0 && (ci === initial || SNIPPETS[k]?.[labels[ci]] !== undefined)
  const active = usable ? ci : local
  const pick = (i: number) => {
    setLocal(i)
    if (synced && LANGS.has(labels[i])) langStore.set(labels[i])
  }
  return <TabContext.Provider value={{ k, labels, initial, active, pick }}>{children}</TabContext.Provider>
}

export function Tab({ i, children, style, ...rest }: { i: number; children: ReactNode; style?: CSSProperties; [k: string]: unknown }) {
  const ctx = useContext(TabContext)
  const on = ctx ? ctx.active === i : false
  return (
    <span
      {...rest}
      role="tab"
      tabIndex={0}
      aria-selected={on}
      className={on ? "tab on" : "tab"}
      style={{ ...style, cursor: "pointer" }}
      onClick={() => ctx?.pick(i)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault()
          ctx?.pick(i)
        }
      }}
    >
      {children}
    </span>
  )
}

export function TabBody({ children }: { children: ReactNode }) {
  const ctx = useContext(TabContext)
  if (!ctx || ctx.active === ctx.initial) return <>{children}</>
  const label = ctx.labels[ctx.active]
  const snip = SNIPPETS[ctx.k]?.[label]
  if (!snip) return <>{children}</>
  return <>{highlight(snip.code, snip.lang)}</>
}

/** "Copy" on a card: copies the code (or the URL / command) next to it. */
export function Copy({ children, style, ...rest }: { children: ReactNode; style?: CSSProperties; [k: string]: unknown }) {
  const [done, setDone] = useState(false)
  return (
    <span
      {...rest}
      role="button"
      tabIndex={0}
      style={{ ...style, cursor: "pointer" }}
      onClick={(e) => {
        const el = e.currentTarget as HTMLElement
        const box = el.closest(".card, .ep, [class*='card']") as HTMLElement | null
        let text = ""
        const pre = box?.querySelector("pre")
        if (pre) text = pre.innerText
        else if (box) text = box.innerText.replace(/\bCopy(ed)?\b/g, "").replace(/^(Install|POST|GET|PATCH|PUT|DELETE)\s*/, "").trim()
        text = text.replace(/^\$ /gm, "")
        navigator.clipboard?.writeText(text).then(() => {
          setDone(true)
          setTimeout(() => setDone(false), 1400)
        })
      }}
    >
      {done ? "Copied" : children}
    </span>
  )
}

/** "On this page" link that lights up for the section in view. */
export function TocA({ href, className, children, ...rest }: { href: string; className?: string; children: ReactNode; [k: string]: unknown }) {
  const active = useActiveHeading()
  const id = href.replace(/^#/, "")
  const on = active ? active === id : (className || "").split(" ").includes("on")
  return (
    <a {...rest} href={href} className={on ? "toc-a on" : "toc-a"}>
      {children}
    </a>
  )
}

export function useCloseOnRoute() {
  const { pathname } = useLocation()
  useEffect(() => {
    overlay.set("none")
  }, [pathname])
}
