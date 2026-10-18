// Generated from the docs canvas board EmbedAngular.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./EmbedAngular.css"

export default function EmbedAngular() {
  return (
    <div className="pg-EmbedAngular">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="embed-angular" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Forms embed "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Angular</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Angular</span>
              </h1>{" "}
              <p className="lead">
                Load the embed script once and put a div in any template. It works with standalone components, modules and server-side rendering.
              </p>
              <MobileToc
                items={[
                  ["script", "Load the script"],
                  ["template", "Add the form"],
                  ["scan", "Rendering later"],
                ]}
              />{" "}
              <h2 className="h2" id="script">
                Load the script
              </h2>{" "}
              <TabCard k="EmbedAngular#0" labels={["src/index.html", "main.ts (npm)"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  <div className="bar">
                    <Tab i={0}>src/index.html</Tab>
                    <Tab i={1}>main.ts (npm)</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      <span className="k">{"<body"}</span>
                      {">\n  "}
                      <span className="k">{"<app-root"}</span>
                      {">"}
                      <span className="k">{"</app-root"}</span>
                      {">\n  "}
                      <span className="k">{"<script"}</span>
                      {" src="}
                      <span className="s">{'"https://f.metigan.io/embed/v1.js"'}</span>
                      {" async>"}
                      <span className="k">{"</script"}</span>
                      {">\n"}
                      <span className="k">{"</body"}</span>
                      {">"}
                    </TabBody>
                  </pre>
                </div>
              </TabCard>{" "}
              <p className="p">
                {"The "}
                <span className="ic">scripts</span>
                {" array in "}
                <span className="ic">angular.json</span>
                {" only takes files from your project, not URLs. Use "}
                <span className="ic">index.html</span>
                {", or import "}
                <span className="ic">@metigan/forms/embed</span>
                {" as above."}
              </p>{" "}
              <h2 className="h2" id="template">
                Add the form
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">contact.component.ts</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"import"}</span>
                  {" { AfterViewInit, Component, ElementRef, OnDestroy, ViewChild } "}
                  <span className="k">{"from"}</span> <span className="s">{'"@angular/core"'}</span>
                  {"\n"}
                  <span className="k">{"import"}</span>
                  {" { Router } "}
                  <span className="k">{"from"}</span> <span className="s">{'"@angular/router"'}</span>
                  {"\n\n@Component({\n  selector: "}
                  <span className="s">{'"app-contact"'}</span>
                  {",\n  standalone: "}
                  <span className="k">{"true"}</span>
                  {",\n  template: "}
                  <span className="s">{'`<div #form data-metigan-form="form-6710f3a2c9e77b1a2d4e5f60" data-theme="minimal"></div>`'}</span>
                  {",\n})\n"}
                  <span className="k">{"export"}</span> <span className="k">{"class"}</span>
                  {" ContactComponent "}
                  <span className="k">{"implements"}</span>
                  {" AfterViewInit, OnDestroy {\n  @ViewChild("}
                  <span className="s">{'"form"'}</span>
                  {", { static: "}
                  <span className="k">{"true"}</span>
                  {" }) form!: ElementRef"}
                  <span className="k">{"<HTMLElement"}</span>
                  {">\n\n  constructor(private router: Router) {}\n\n  private onSuccess = () => this.router.navigate(["}
                  <span className="s">{'"/thanks"'}</span>
                  {"])\n\n  ngAfterViewInit() {\n    this.form.nativeElement.addEventListener("}
                  <span className="s">{'"metigan:success"'}</span>
                  {", this.onSuccess)\n  }\n\n  ngOnDestroy() {\n    this.form.nativeElement.removeEventListener("}
                  <span className="s">{'"metigan:success"'}</span>
                  {", this.onSuccess)\n  }\n}"}
                </pre>
              </div>{" "}
              <p className="p">
                {"It is a plain div, so no "}
                <span className="ic">CUSTOM_ELEMENTS_SCHEMA</span>
                {" is needed. For an id that comes from a variable, bind the attribute: "}
                <span className="ic">{'<div [attr.data-metigan-form]="formId"></div>'}</span>.
              </p>{" "}
              <div className="call info">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#D2C0FF"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "2px" }}
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 8h.01M11 12h1v5h1" />
                </svg>
                <span>
                  {"Listen with "}
                  <span className="ic">addEventListener</span>
                  {", as above. A template binding like "}
                  <span className="ic">(metigan:success)</span>
                  {" does not work: Angular reads the part before the colon as a target, like "}
                  <span className="ic">window:resize</span>.
                </span>
              </div>{" "}
              <h2 className="h2" id="scan">
                Rendering later
              </h2>{" "}
              <p className="p">
                {"The script watches the page with a "}
                <span className="ic">MutationObserver</span>
                {", so a div that appears after "}
                <span className="ic">*ngIf</span>
                {", "}
                <span className="ic">@if</span>, a route change or a dialog mounts on its own. If you render the div in a way the observer cannot see (inside a
                shadow root, for example), mount it yourself:
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">contact.component.ts</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"declare"}</span>
                  {" global {\n  "}
                  <span className="k">{"interface"}</span>
                  {
                    " Window {\n    Metigan?: {\n      forms: {\n        version: string\n        scan(root?: ParentNode): void\n        mount(el: Element | string, options?: object): { unmount(): void; reset(): void }\n      }\n    }\n  }\n}\n\n"
                  }
                  <span className="c">{"// after the div is in the DOM"}</span>
                  {"\nwindow.Metigan?.forms.scan()"}
                </pre>
              </div>{" "}
              <p className="p">
                <span className="ic">scan()</span>
                {" is safe to call any time: a div that already has its form is left alone, and forms whose element left the page are unmounted. Pass a root ("}
                <span className="ic">scan(shadowRoot)</span>) to look inside it.
              </p>{" "}
              <div className="pager">
                <a href="/forms-embed/vue">← Vue &amp; Nuxt</a>
                <a href="/forms-embed/your-own-html">Your own HTML →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#script" className="toc-a on">
              Load the script
            </TocA>
            <TocA href="#template" className="toc-a">
              Add the form
            </TocA>
            <TocA href="#scan" className="toc-a">
              Rendering later
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
