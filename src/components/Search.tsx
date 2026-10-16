import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { useNavigate } from "react-router-dom"
import { INDEX, type Entry } from "../search.gen"
import { overlay, useOverlay } from "../lib/store"
import "./Search.css"

const SDK_ABBR: Record<string, string> = { "Node.js": "JS", Go: "Go", Python: "Py", PHP: "PHP", NestJS: "Ns", Angular: "Ng" }

function bucket(e: Entry) {
  if (e.group === "API reference") return "API reference"
  if (e.group === "SDKs") return "SDKs"
  return "Guides"
}

function score(e: Entry, words: string[]) {
  const title = e.title.toLowerCase()
  const hay = `${e.title} ${e.page ?? ""} ${e.text ?? ""} ${e.group} ${e.path}`.toLowerCase()
  let s = 0
  for (const w of words) {
    if (!hay.includes(w)) return 0
    if (title.startsWith(w)) s += 6
    else if (title.includes(w)) s += 4
    else s += 1
  }
  if (e.kind === "page") s += 1.5
  return s
}

function mark(text: string, words: string[]): ReactNode {
  if (!words.length) return text
  const re = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "ig")
  return text.split(re).map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : p))
}

const SUGGESTED = ["/quickstart", "/sending/send-an-email", "/api/send-an-email", "/webhooks", "/domains", "/sdks/node"]

function Icon({ e }: { e: Entry }) {
  if (e.method) return <span className="ri"><span className={`m m-${({ GET: "get", POST: "post", PATCH: "patch", PUT: "patch", DELETE: "del" } as Record<string, string>)[e.method] ?? "post"}`}>{e.method === "DELETE" ? "DEL" : e.method}</span></span>
  if (e.group === "SDKs" && e.kind === "page") return <span className="ri mono" style={{ fontSize: 11 }}>{SDK_ABBR[e.title] ?? "SDK"}</span>
  if (e.kind === "page")
    return (
      <span className="ri"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 5a2 2 0 012-2h12v16H6a2 2 0 00-2 2z" /><path d="M4 19V5" /></svg></span>
    )
  return (
    <span className="ri"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10" /></svg></span>
  )
}

export default function Search() {
  const open = useOverlay() === "search"
  const [q, setQ] = useState("")
  const [sel, setSel] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const list = useRef<HTMLDivElement>(null)
  const navigate = useNavigate()

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        overlay.set(overlay.get() === "search" ? "none" : "search")
      } else if (e.key === "/" && overlay.get() === "none" && !(e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)) {
        e.preventDefault()
        overlay.set("search")
      }
    }
    window.addEventListener("keydown", key)
    return () => window.removeEventListener("keydown", key)
  }, [])

  useEffect(() => {
    if (open) {
      setSel(0)
      requestAnimationFrame(() => input.current?.select())
      document.documentElement.style.overflow = "hidden"
      return () => {
        document.documentElement.style.overflow = ""
      }
    }
  }, [open])

  const words = useMemo(() => q.toLowerCase().split(/\s+/).filter(Boolean), [q])
  const results = useMemo(() => {
    if (!words.length) return SUGGESTED.map((p) => INDEX.find((e) => e.path === p)).filter(Boolean) as Entry[]
    return INDEX.map((e) => [e, score(e, words)] as const)
      .filter(([, s]) => s > 0)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([e]) => e)
  }, [words])

  // Results in display order (grouped), so the arrow keys follow the screen.
  const groups = useMemo(() => {
    const order = ["Guides", "API reference", "SDKs"]
    return order.map((g) => [g, results.filter((r) => bucket(r) === g)] as const).filter(([, r]) => r.length)
  }, [results])
  const flat = groups.flatMap(([, r]) => r)

  useEffect(() => setSel(0), [q])
  useEffect(() => {
    list.current?.querySelector(".res.on")?.scrollIntoView({ block: "nearest" })
  }, [sel])

  if (!open) return null
  const go = (e: Entry) => {
    overlay.set("none")
    setQ("")
    navigate(e.path)
  }
  const close = () => overlay.set("none")

  return (
    <div className="srch" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the docs"
        className="srch-box"
        onKeyDown={(e) => {
          if (e.key === "Escape") close()
          else if (e.key === "ArrowDown") {
            e.preventDefault()
            setSel((s) => Math.min(s + 1, flat.length - 1))
          } else if (e.key === "ArrowUp") {
            e.preventDefault()
            setSel((s) => Math.max(s - 1, 0))
          } else if (e.key === "Enter" && flat[sel]) {
            e.preventDefault()
            go(flat[sel])
          }
        }}
      >
        <label className="srch-in">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B9A4FF" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
          <input ref={input} type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search docs…" aria-label="Search" autoComplete="off" spellCheck={false} />
          <span className="kbd" role="button" tabIndex={-1} onClick={close} style={{ cursor: "pointer" }}>esc</span>
        </label>
        <div className="srch-list" ref={list}>
          {!flat.length && <p className="srch-empty">No results for “{q}”. Try “webhook”, “contacts” or “smtp”.</p>}
          {groups.map(([g, rs]) => (
            <div key={g}>
              <p className="grp">{words.length ? g : g === "Guides" ? "Popular" : g}</p>
              {rs.map((e) => {
                const i = flat.indexOf(e)
                const sub = e.kind === "page" ? (e.text ? `${e.group} · ${e.text}` : e.group) : `${e.page ?? e.group} › ${e.text ? e.text : e.title}`
                return (
                  <a key={e.path} href={e.path} className={i === sel ? "res on" : "res"} onMouseMove={() => setSel(i)} onClick={(ev) => { ev.preventDefault(); go(e) }}>
                    <Icon e={e} />
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <span className="rt" style={{ display: "block" }}>{mark(e.kind === "page" || !e.page ? e.title : e.title, words)}</span>
                      <span className="rp" style={{ display: "block" }}>{mark(sub, words)}</span>
                    </span>
                    {i === sel && <span className="kbd">↵</span>}
                  </a>
                )
              })}
            </div>
          ))}
        </div>
        <div className="srch-foot">
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span className="kbd">↑</span><span className="kbd">↓</span>Move</span>
          <span style={{ display: "flex", alignItems: "center", gap: 6 }}><span className="kbd">↵</span>Open</span>
          <span className="srch-hide-sm" style={{ display: "flex", alignItems: "center", gap: 6 }}><span className="kbd">esc</span>Close</span>
          <span style={{ flex: 1 }} />
          <span>{flat.length} {flat.length === 1 ? "result" : "results"}</span>
        </div>
      </div>
    </div>
  )
}
