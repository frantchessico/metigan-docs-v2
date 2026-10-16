import { useEffect } from "react"
import { BrowserRouter, Route, Routes, useLocation, useNavigate } from "react-router-dom"
import { ROUTES } from "./routes.gen"
import Search from "./components/Search"
import MobileMenu from "./components/MobileMenu"
import { useCloseOnRoute } from "./components"
import { overlay } from "./lib/store"
import NotFound from "./pages/NotFound"

// Pages are plain <a href="/…"> from the canvas; route them in the app.
function LinkRouter() {
  const navigate = useNavigate()
  useEffect(() => {
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const a = (e.target as HTMLElement).closest("a")
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return
      const href = a.getAttribute("href")
      if (!href) return
      if (href === "#") {
        e.preventDefault()
        return
      }
      if (href === "#search" || href === "#menu") {
        e.preventDefault()
        overlay.set(href === "#search" ? "search" : "menu")
        return
      }
      if (href.startsWith("#")) {
        const el = document.getElementById(href.slice(1))
        if (el) {
          e.preventDefault()
          history.replaceState(null, "", href)
          el.scrollIntoView({ behavior: "smooth", block: "start" })
        }
        return
      }
      if (href.startsWith("/") && !href.startsWith("//")) {
        e.preventDefault()
        navigate(href)
      }
    }
    document.addEventListener("click", click)
    return () => document.removeEventListener("click", click)
  }, [navigate])
  return null
}

// New page: top of the page, or the #section in the link.
function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    const route = ROUTES.find((r) => r.path === pathname)
    document.title = route ? (route.path === "/" ? "Metigan Docs" : `${route.title} · Metigan Docs`) : "Not found · Metigan Docs"
    if (hash) {
      requestAnimationFrame(() => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView({ block: "start" }))
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])
  useCloseOnRoute()
  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <LinkRouter />
      <ScrollManager />
      <Routes>
        {ROUTES.map(({ path, Page }) => (
          <Route key={path} path={path} element={<Page />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Search />
      <MobileMenu />
    </BrowserRouter>
  )
}
