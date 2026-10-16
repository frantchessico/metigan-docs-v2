import { Header, Sidebar } from "../components"

export default function NotFound() {
  return (
    <div className="pg-NotFound" style={{ background: "#060509", color: "#F4F2F8", fontFamily: "Poppins, system-ui, sans-serif", minHeight: "100vh" }}>
      <Header section="guides" />
      <div style={{ display: "flex", alignItems: "stretch", maxWidth: 1440, margin: "0 auto" }}>
        <div className="side" style={{ flex: "none" }}><Sidebar active="" /></div>
        <main style={{ flex: "999 1 560px", minWidth: 0, padding: "96px 56px", boxSizing: "border-box" }}>
          <p style={{ margin: 0, fontFamily: "JetBrains Mono, monospace", fontSize: 13, color: "#D2C0FF" }}>404</p>
          <h1 style={{ margin: "14px 0 0", fontSize: 46, fontWeight: 500, letterSpacing: "-0.045em", background: "linear-gradient(180deg,#FFFFFF 30%,#A7A2B8 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>This page moved or never existed</h1>
          <p style={{ margin: "14px 0 0", maxWidth: 560, fontSize: 17, lineHeight: 1.75, fontWeight: 300, color: "#A6A1B5" }}>Search the docs with ⌘K, or start from one of these.</p>
          <div style={{ marginTop: 28, display: "flex", gap: 10, flexWrap: "wrap" }}>
            {[["Quickstart", "/quickstart"], ["API reference", "/api"], ["SDKs", "/sdks"], ["Webhooks", "/webhooks"]].map(([l, h]) => (
              <a key={h} href={h} style={{ display: "inline-flex", alignItems: "center", height: 40, padding: "0 16px", borderRadius: 999, fontSize: 13.5, color: "#FFFFFF", boxShadow: "inset 0 0 0 1px rgba(255,255,255,.14)", background: "rgba(255,255,255,.03)" }}>{l}</a>
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}
