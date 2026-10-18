// Generated from the docs canvas board EmbedVue.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./EmbedVue.css"

export default function EmbedVue() {
  return (
    <div className="pg-EmbedVue">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="embed-vue" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Forms embed "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Vue &amp; Nuxt</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Vue &amp; Nuxt</span>
              </h1>{" "}
              <p className="lead">
                {"Use the Vue component from "}
                <span className="ic">@metigan/forms/vue</span>, or the plain script with a div in your template.
              </p>
              <MobileToc
                items={[
                  ["component", "The component"],
                  ["script", "With the script"],
                ]}
              />{" "}
              <h2 className="h2" id="component">
                The component
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">npm</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"$ "}
                  <span className="k">{"npm"}</span>
                  {" i @metigan/forms"}
                </pre>
              </div>{" "}
              <TabCard k="EmbedVue#0" labels={["Vue", "Nuxt"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  <div className="bar">
                    <Tab i={0}>Vue</Tab>
                    <Tab i={1}>Nuxt</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      <span className="c">{"<!-- Contact.vue -->"}</span>
                      {"\n"}
                      <span className="k">{"<script"}</span>
                      {" setup>\nimport { MetiganForm } from "}
                      <span className="s">{'"@metigan/forms/vue"'}</span>
                      {"\n\nfunction onSuccess({ message }) {\n  console.log(message)\n}\n"}
                      <span className="k">{"</script"}</span>
                      {">\n\n"}
                      <span className="k">{"<template"}</span>
                      {">\n  "}
                      <span className="k">{"<MetiganForm"}</span>
                      {"\n    form-id="}
                      <span className="s">{'"form-6710f3a2c9e77b1a2d4e5f60"'}</span>
                      {"\n    theme="}
                      <span className="s">{'"minimal"'}</span>
                      {"\n    :class-names="}
                      <span className="s">{"\"{ input: 'input input-bordered w-full', submit: 'btn btn-primary' }\""}</span>
                      {"\n    @success="}
                      <span className="s">{'"onSuccess"'}</span>
                      {"\n  />\n"}
                      <span className="k">{"</template"}</span>
                      {">"}
                    </TabBody>
                  </pre>
                </div>
              </TabCard>{" "}
              <p className="p">
                {"Props: "}
                <span className="ic">form-id</span>
                {" (required), "}
                <span className="ic">theme</span>
                {", "}
                <span className="ic">lang</span>
                {", "}
                <span className="ic">class-names</span>
                {", "}
                <span className="ic">prefill</span>
                {", "}
                <span className="ic">redirect</span>
                {", "}
                <span className="ic">analytics</span>
                {" ("}
                <span className="ic">false</span>
                {" or "}
                <span className="ic">"off"</span>
                {"), "}
                <span className="ic">nonce</span>
                {", "}
                <span className="ic">api-base</span>
                {". Events, with the same payloads as the React callbacks: "}
                <span className="ic">ready</span>
                {" ("}
                <span className="ic">{"{ form }"}</span>
                {"), "}
                <span className="ic">submit</span>
                {" ("}
                <span className="ic">{"{ data }"}</span>
                {"), "}
                <span className="ic">success</span>
                {" ("}
                <span className="ic">{"{ message, redirect }"}</span>
                {"), "}
                <span className="ic">error</span>
                {" ("}
                <span className="ic">{"{ message, status, code }"}</span>).
              </p>{" "}
              <p className="p">
                {"The component mounts in "}
                <span className="ic">onMounted</span>
                {", so it is safe in Nuxt SSR without "}
                <span className="ic">{"<ClientOnly>"}</span>: the server renders an empty container and the form loads in the browser.
              </p>{" "}
              <p className="p">
                <span className="ic">useMetiganForm</span>
                {" from "}
                <span className="ic">@metigan/forms/vue</span>
                {" is the headless composable. It returns the same shape as the "}
                <a href="/forms-embed/react#headless" className="lk">
                  React hook
                </a>
                {", as refs, and "}
                <span className="ic">register()</span>
                {" returns props for "}
                <span className="ic">v-bind</span>.
              </p>{" "}
              <h2 className="h2" id="script">
                With the script
              </h2>{" "}
              <p className="p">No package needed. Load the script once and render the div; dynamic ids work with a binding.</p>{" "}
              <TabCard k="EmbedVue#1" labels={["Vue · index.html", "nuxt.config.ts"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  <div className="bar">
                    <Tab i={0}>Vue · index.html</Tab>
                    <Tab i={1}>nuxt.config.ts</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      <span className="k">{"<script"}</span>
                      {" src="}
                      <span className="s">{'"https://f.metigan.io/embed/v1.js"'}</span>
                      {" async>"}
                      <span className="k">{"</script"}</span>
                      {">\n\n"}
                      <span className="c">{"<!-- in any component -->"}</span>
                      {"\n"}
                      <span className="k">{"<div"}</span>
                      {" :data-metigan-form="}
                      <span className="s">{'"formId"'}</span>
                      {" data-theme="}
                      <span className="s">{'"minimal"'}</span>
                      {">"}
                      <span className="k">{"</div"}</span>
                      {">"}
                    </TabBody>
                  </pre>
                </div>
              </TabCard>{" "}
              <p className="p">
                {"The script finds divs added later, so forms on client-side routes, in modals or behind "}
                <span className="ic">v-if</span>
                {" mount on their own."}
              </p>{" "}
              <div className="pager">
                <a href="/forms-embed/react">← React &amp; Next.js</a>
                <a href="/forms-embed/angular">Angular →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#component" className="toc-a on">
              The component
            </TocA>
            <TocA href="#script" className="toc-a">
              With the script
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
