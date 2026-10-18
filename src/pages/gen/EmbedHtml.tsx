// Generated from the docs canvas board EmbedHtml.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./EmbedHtml.css"

export default function EmbedHtml() {
  return (
    <div className="pg-EmbedHtml">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="embed-html" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Forms embed "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>HTML, PHP &amp; CMS</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">HTML, PHP &amp; CMS</span>
              </h1>{" "}
              <p className="lead">
                {"The script works on any page that accepts a "}
                <span className="ic">{"<script>"}</span>
                {" tag. Paste a div where the form goes and the script once per page."}
              </p>
              <MobileToc
                items={[
                  ["html", "Plain HTML"],
                  ["attributes", "Attributes"],
                  ["pin", "Pin a version (SRI)"],
                  ["php", "PHP templates"],
                  ["webflow", "Webflow"],
                  ["shopify", "Shopify"],
                  ["wix", "Wix and other builders"],
                  ["static", "Vite, Svelte, Astro"],
                  ["iframe", "Iframe"],
                ]}
              />{" "}
              <h2 className="h2" id="html">
                Plain HTML
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">index.html</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="c">{"<!-- where the form goes -->"}</span>
                  {"\n"}
                  <span className="k">{"<div"}</span>
                  {" data-metigan-form="}
                  <span className="s">{'"form-6710f3a2c9e77b1a2d4e5f60"'}</span>
                  {" data-theme="}
                  <span className="s">{'"minimal"'}</span>
                  {" data-lang="}
                  <span className="s">{'"en"'}</span>
                  {">"}
                  <span className="k">{"</div"}</span>
                  {">\n\n"}
                  <span className="c">{"<!-- once per page, anywhere (end of <body> is fine) -->"}</span>
                  {"\n"}
                  <span className="k">{"<script"}</span>
                  {" src="}
                  <span className="s">{'"https://f.metigan.io/embed/v1.js"'}</span>
                  {" async>"}
                  <span className="k">{"</script"}</span>
                  {">"}
                </pre>
              </div>{" "}
              <p className="p">
                The div can be empty or hold a fallback (a link to the hosted form, a loading text): the script replaces its content. Several forms on one page
                each get their own div.
              </p>{" "}
              <h2 className="h2" id="attributes">
                Attributes
              </h2>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Attribute</th>
                      <th>Values</th>
                      <th>What it does</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">data-metigan-form</span>
                      </td>
                      <td>form id</td>
                      <td>
                        {"Required. "}
                        <span className="ic">form-…</span>
                        {" or the bare 24-character id."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">data-theme</span>
                      </td>
                      <td>
                        <span className="ic">metigan</span>
                        {" · "}
                        <span className="ic">minimal</span>
                        {" · "}
                        <span className="ic">none</span>
                      </td>
                      <td>
                        {"Default "}
                        <span className="ic">metigan</span>
                        {", the builder’s look. See "}
                        <a href="/forms-embed/styling#themes" className="lk">
                          Themes
                        </a>
                        .
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">data-lang</span>
                      </td>
                      <td>
                        <span className="ic">pt</span>
                        {" · "}
                        <span className="ic">en</span>
                        {" · "}
                        <span className="ic">es</span>
                      </td>
                      <td>
                        {"Language of the script’s own texts (buttons, errors). Default: the page’s "}
                        <span className="ic">{"<html lang>"}</span>
                        {", then the browser, then "}
                        <span className="ic">en</span>. Field labels come from the builder.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">data-redirect</span>
                      </td>
                      <td>https URL</td>
                      <td>
                        {"Go to this page after a successful answer, instead of showing the success message. Wins over the form’s own redirect URL (see "}
                        <a href="#redirects" className="lk">
                          Redirects
                        </a>
                        ).
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"data-prefill-<name>"}</span>
                      </td>
                      <td>text</td>
                      <td>
                        {"Fill the field whose name is "}
                        <span className="ic">{"<name>"}</span>
                        {", for example "}
                        <span className="ic">data-prefill-email</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">data-analytics</span>
                      </td>
                      <td>
                        <span className="ic">off</span>
                      </td>
                      <td>
                        {"Send no view/start events and keep nothing in "}
                        <span className="ic">localStorage</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">data-api</span>
                      </td>
                      <td>URL</td>
                      <td>Another API base. Only for testing; leave it out in production.</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <h3 className="h3">Prefill from the URL</h3>{" "}
              <p className="p">
                {"A page opened as "}
                <span className="ic">/contact?email=ana@client.com</span>
                {" fills the field named "}
                <span className="ic">email</span>
                {". Any field whose name matches a query parameter is filled. A "}
                <span className="ic">data-prefill-…</span>
                {" attribute wins over the URL. "}
                <span className="ic">utm_source</span>
                {", "}
                <span className="ic">utm_medium</span>
                {", "}
                <span className="ic">utm_campaign</span>
                {", "}
                <span className="ic">utm_term</span>
                {" and "}
                <span className="ic">utm_content</span>
                {" are saved with the answer on their own."}
              </p>{" "}
              <h3 className="h3" id="redirects">
                Redirects
              </h3>{" "}
              <p className="p">
                {"After a successful answer the script goes to the first of: "}
                <span className="ic">data-redirect</span>
                {" (or the "}
                <span className="ic">redirect</span>
                {" option), then a hidden "}
                <span className="ic">_mtg_redirect</span>
                {" input inside your own "}
                <span className="ic">{"<form>"}</span>
                {" (enhance mode), then the redirect URL in the form’s settings. With none of them, it shows the success message in place."}
              </p>{" "}
              <h2 className="h2" id="pin">
                Pin a version (SRI)
              </h2>{" "}
              <p className="p">
                <span className="ic">v1.js</span>
                {
                  " gets fixes and improvements within v1 (the markup, classes and events stay the same). If your policy requires Subresource Integrity, load the pinned file instead: "
                }
                <span className="ic">1.0.0.js</span>
                {" never changes, and it is served with "}
                <span className="ic">Access-Control-Allow-Origin: *</span>
                {" so "}
                <span className="ic">crossorigin="anonymous"</span>
                {" works."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">index.html</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"<script"}</span>
                  {" src="}
                  <span className="s">{'"https://f.metigan.io/embed/1.0.0.js"'}</span>
                  {"\n        integrity="}
                  <span className="s">{'"sha384-cCfBGLf+JCWrD3ZrurwKJRJ5Ta66BAEyTvfFs0OMEm3XfdYJWy9VevlUUGQVEKz1"'}</span>
                  {"\n        crossorigin="}
                  <span className="s">{'"anonymous"'}</span>
                  {" async>"}
                  <span className="k">{"</script"}</span>
                  {">"}
                </pre>
              </div>{" "}
              <p className="p">
                {"The hash of each pinned version is published next to it, at "}
                <span className="ic">https://f.metigan.io/embed/1.0.0.js.sri.txt</span>. A pinned file does not get fixes: move to a newer version on purpose.
              </p>{" "}
              <h2 className="h2" id="php">
                PHP templates
              </h2>{" "}
              <p className="p">Same two lines. Escape any value you print into an attribute.</p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">contact.php</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"<div"}</span>
                  {" data-metigan-form="}
                  <span className="s">{'"form-6710f3a2c9e77b1a2d4e5f60"'}</span>
                  {"\n     data-theme="}
                  <span className="s">{'"minimal"'}</span>
                  {"\n     data-prefill-email="}
                  <span className="s">{"\"<?= htmlspecialchars($user->email ?? '', ENT_QUOTES) ?>\""}</span>
                  {">"}
                  <span className="k">{"</div"}</span>
                  {">\n"}
                  <span className="k">{"<script"}</span>
                  {" src="}
                  <span className="s">{'"https://f.metigan.io/embed/v1.js"'}</span>
                  {" async>"}
                  <span className="k">{"</script"}</span>
                  {">"}
                </pre>
              </div>{" "}
              <p className="p">
                {"Blade, Twig and other template engines work the same way: "}
                <span className="ic">{"{{ $user->email }}"}</span>
                {" and "}
                <span className="ic">{"{{ user.email }}"}</span>
                {" already escape."}
              </p>{" "}
              <h2 className="h2" id="webflow">
                Webflow
              </h2>{" "}
              <ul className="p" style={{ paddingLeft: "20px", marginBottom: "0" }}>
                <li style={{ marginTop: "8px" }}>
                  {"Drag a "}
                  <b>Code Embed</b>
                  {" element where the form goes and paste both lines."}
                </li>
                <li style={{ marginTop: "8px" }}>
                  {"Or put the "}
                  <span className="ic">{"<script>"}</span>
                  {" once in "}
                  <b>Site settings → Custom code → Footer code</b>
                  {" and use Code Embed elements with only the div."}
                </li>
                <li style={{ marginTop: "8px" }}>Custom code runs on the published site, not in the Designer. Publish and check the live page.</li>
              </ul>{" "}
              <h2 className="h2" id="shopify">
                Shopify
              </h2>{" "}
              <ul className="p" style={{ paddingLeft: "20px", marginBottom: "0" }}>
                <li style={{ marginTop: "8px" }}>
                  {"In "}
                  <b>Online Store → Themes → Customize</b>
                  {", add a "}
                  <b>Custom Liquid</b>
                  {" section (or block) where the form goes and paste both lines."}
                </li>
                <li style={{ marginTop: "8px" }}>
                  {"If you set allowed domains, add both your "}
                  <span className="ic">*.myshopify.com</span>
                  {" address and your own domain."}
                </li>
              </ul>{" "}
              <h2 className="h2" id="wix">
                Wix and other builders
              </h2>{" "}
              <p className="p">
                {"Wix: "}
                <b>Add → Embed code → Embed HTML</b>
                {
                  " and paste both lines. Wix runs that code inside its own iframe, on a Wix domain rather than yours, so give the element enough height and, if the form has allowed domains, check which origin the answers come from (it is shown on each submission) and add it. When that gets in the way, embed the hosted form link with the iframe below."
                }
              </p>{" "}
              <p className="p">Squarespace, Framer, Carrd, Ghost and similar builders: use their “code” or “HTML embed” block with the same two lines.</p>{" "}
              <h2 className="h2" id="static">
                Vite, Svelte, Astro
              </h2>{" "}
              <p className="p">
                The script only uses the DOM, so it works with any framework. Load it once in the page shell and render the div in a component. It also catches
                divs added after client-side navigation.
              </p>{" "}
              <TabCard k="EmbedHtml#0" labels={["Vite · index.html", "SvelteKit", "Astro"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  <div className="bar">
                    <Tab i={0}>Vite · index.html</Tab>
                    <Tab i={1}>SvelteKit</Tab>
                    <Tab i={2}>Astro</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      <span className="k">{"<body"}</span>
                      {">\n  "}
                      <span className="k">{"<div"}</span>
                      {" id="}
                      <span className="s">{'"app"'}</span>
                      {">"}
                      <span className="k">{"</div"}</span>
                      {">\n  "}
                      <span className="k">{"<script"}</span>
                      {" type="}
                      <span className="s">{'"module"'}</span>
                      {" src="}
                      <span className="s">{'"/src/main.ts"'}</span>
                      {">"}
                      <span className="k">{"</script"}</span>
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
                {"In Astro, "}
                <span className="ic">is:inline</span>
                {" keeps the tag as it is instead of bundling it."}
              </p>{" "}
              <h2 className="h2" id="iframe">
                Iframe
              </h2>{" "}
              <p className="p">
                {"The iframe shows the hosted form page with the form’s Appearance, untouched by your CSS. Add "}
                <span className="ic">data-metigan-frame</span>
                {" and "}
                <span className="ic">?embed=1</span>, and load the script: the iframe then grows and shrinks with its content, so there is no inner scrollbar.
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">index.html</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"<iframe"}</span>
                  {" data-metigan-frame\n        src="}
                  <span className="s">{'"https://f.metigan.io/f/contact?embed=1"'}</span>
                  {"\n        style="}
                  <span className="s">{'"width:100%;border:0"'}</span>
                  {"\n        title="}
                  <span className="s">{'"Contact form"'}</span>
                  {">"}
                  <span className="k">{"</iframe"}</span>
                  {">\n"}
                  <span className="k">{"<script"}</span>
                  {" src="}
                  <span className="s">{'"https://f.metigan.io/embed/v1.js"'}</span>
                  {" async>"}
                  <span className="k">{"</script"}</span>
                  {">"}
                </pre>
              </div>{" "}
              <p className="p">
                <span className="ic">contact</span>
                {
                  " is the form’s slug, set when you publish; the Embed dialog fills it in. The hosted page posts its height to the parent page and the script resizes every "
                }
                <span className="ic">iframe[data-metigan-frame]</span>
                {" it came from. Without the script, give the iframe a fixed height."}
              </p>{" "}
              <ul className="p" style={{ paddingLeft: "20px", marginBottom: "0" }}>
                <li style={{ marginTop: "8px" }}>
                  {"Auto-height works for iframes on "}
                  <span className="ic">f.metigan.io</span>. An iframe that points at the form’s custom domain needs a fixed height.
                </li>
                <li style={{ marginTop: "8px" }}>
                  {"Answers from the iframe count as "}
                  <span className="ic">hosted</span>, and the allowed-domains list does not apply, because the form runs on Metigan’s page.
                </li>
                <li style={{ marginTop: "8px" }}>
                  {"Pass prefill and UTM values in the link: "}
                  <span className="ic">…/f/contact?embed=1&amp;email=ana@client.com&amp;utm_source=site</span>.
                </li>
              </ul>{" "}
              <p className="p">Prefer the script when you want the form to blend into the page.</p>{" "}
              <div className="pager">
                <a href="/forms-embed">← Forms embed</a>
                <a href="/forms-embed/wordpress">WordPress →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#html" className="toc-a on">
              Plain HTML
            </TocA>
            <TocA href="#attributes" className="toc-a">
              Attributes
            </TocA>
            <TocA href="#pin" className="toc-a">
              Pin a version (SRI)
            </TocA>
            <TocA href="#php" className="toc-a">
              PHP templates
            </TocA>
            <TocA href="#webflow" className="toc-a">
              Webflow
            </TocA>
            <TocA href="#shopify" className="toc-a">
              Shopify
            </TocA>
            <TocA href="#wix" className="toc-a">
              Wix and other builders
            </TocA>
            <TocA href="#static" className="toc-a">
              Vite, Svelte, Astro
            </TocA>
            <TocA href="#iframe" className="toc-a">
              Iframe
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
