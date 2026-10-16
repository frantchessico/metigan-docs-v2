import { useActiveHeading } from "../lib/scrollspy"

/** "On this page" for phones and narrow windows, from the Mobile board. */
export function MobileToc({ items }: { items: [string, string][] }) {
  const active = useActiveHeading()
  return (
    <details className="mtoc" style={{ marginTop: 20, borderRadius: 14, background: "rgba(255,255,255,.03)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.08)" }}>
      <summary style={{ listStyle: "none", cursor: "pointer", display: "flex", alignItems: "center", height: 46, padding: "0 14px", fontSize: 13.5, color: "#D6D3E0" }}>
        On this page<span style={{ flex: 1 }} />
        <span style={{ fontSize: 12, color: "#6F6A80" }}>{items.length} sections</span>
        <svg className="mtoc-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8D899C" strokeWidth="2" strokeLinecap="round" aria-hidden="true" style={{ marginLeft: 8 }}><path d="M6 9l6 6 6-6" /></svg>
      </summary>
      <div style={{ padding: "2px 14px 12px" }}>
        {items.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? "mtoc-a on" : "mtoc-a"} onClick={(e) => (e.currentTarget.closest("details") as HTMLDetailsElement | null)?.removeAttribute("open")}>
            {label}
          </a>
        ))}
      </div>
    </details>
  )
}
