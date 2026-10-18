// Generated from the docs canvas board EmbedWordpress.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, TocA } from "../../components"
import "./EmbedWordpress.css"

export default function EmbedWordpress() {
  return (
    <div className="pg-EmbedWordpress">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="embed-wp" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Forms embed "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>WordPress</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">WordPress</span>
              </h1>{" "}
              <p className="lead">Install the Metigan Forms plugin and add forms with a shortcode or a block. No plugin? A Custom HTML block works too.</p>
              <MobileToc
                items={[
                  ["install", "Install the plugin"],
                  ["shortcode", "Shortcode"],
                  ["block", "Gutenberg block"],
                  ["custom-html", "Without the plugin"],
                  ["caching", "Caching and optimisation plugins"],
                ]}
              />{" "}
              <h2 className="h2" id="install">
                Install the plugin
              </h2>{" "}
              <ul className="p" style={{ paddingLeft: "20px", marginBottom: "0" }}>
                <li style={{ marginTop: "8px" }}>
                  {"Download "}
                  <a href="https://f.metigan.io/downloads/metigan-forms-wordpress.zip" className="lk">
                    metigan-forms-wordpress.zip
                  </a>
                  .
                </li>
                <li style={{ marginTop: "8px" }}>
                  {"In WordPress, open "}
                  <b>Plugins → Add New → Upload Plugin</b>
                  {", choose the zip, then "}
                  <b>Install Now</b>
                  {" and "}
                  <b>Activate</b>.
                </li>
                <li style={{ marginTop: "8px" }}>
                  {"Optional: "}
                  <b>Settings → Metigan Forms</b>
                  {" sets the default theme and language for every form on the site."}
                </li>
              </ul>{" "}
              <p className="p">
                The plugin needs WordPress 6.0 and PHP 7.4 or newer. It stores no keys and makes no calls of its own: it prints the div and loads the embed
                script once, only on pages that have a form.
              </p>{" "}
              <h2 className="h2" id="shortcode">
                Shortcode
              </h2>{" "}
              <p className="p">
                {"The "}
                <b>WordPress</b>
                {" tab of the Embed dialog gives you the shortcode with the form id filled in."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">Shortcode</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"[metigan_form id="}
                  <span className="s">{'"form-6710f3a2c9e77b1a2d4e5f60"'}</span>
                  {" theme="}
                  <span className="s">{'"minimal"'}</span>
                  {" lang="}
                  <span className="s">{'"pt"'}</span>
                  {"]"}
                </pre>
              </div>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Attribute</th>
                      <th>Values</th>
                      <th>Default</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">id</span>
                      </td>
                      <td>
                        form id (<span className="ic">form-…</span>
                        {" or 24 hex characters)"}
                      </td>
                      <td>Required. An invalid id prints nothing.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">theme</span>
                      </td>
                      <td>
                        <span className="ic">metigan</span>
                        {" · "}
                        <span className="ic">minimal</span>
                        {" · "}
                        <span className="ic">none</span>
                      </td>
                      <td>
                        {"The plugin setting, else "}
                        <span className="ic">metigan</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">lang</span>
                      </td>
                      <td>
                        <span className="ic">pt</span>
                        {" · "}
                        <span className="ic">en</span>
                        {" · "}
                        <span className="ic">es</span>
                      </td>
                      <td>The plugin setting, else the site language</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">redirect</span>
                      </td>
                      <td>https URL</td>
                      <td>Show the success message</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">analytics</span>
                      </td>
                      <td>
                        <span className="ic">off</span>
                      </td>
                      <td>On</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <p className="p">The shortcode works in posts, pages, widgets and page builders (Elementor’s Shortcode widget, Divi’s Code module, and so on).</p>{" "}
              <h2 className="h2" id="block">
                Gutenberg block
              </h2>{" "}
              <p className="p">
                {"In the block editor, add the "}
                <b>Metigan Form</b>
                {
                  " block. In the block sidebar, paste the form id and pick the theme and language. The editor shows a placeholder with the id; the form itself appears on the published page."
                }
              </p>{" "}
              <h2 className="h2" id="custom-html">
                Without the plugin
              </h2>{" "}
              <p className="p">
                {"Add a "}
                <b>Custom HTML</b>
                {" block and paste the two lines:"}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">Custom HTML block</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"<div"}</span>
                  {" data-metigan-form="}
                  <span className="s">{'"form-6710f3a2c9e77b1a2d4e5f60"'}</span>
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
              <h2 className="h2" id="caching">
                Caching and optimisation plugins
              </h2>{" "}
              <p className="p">
                {
                  "Plugins that delay or combine JavaScript (WP Rocket “Delay JavaScript execution”, Autoptimize, LiteSpeed, Perfmatters) can hold the form back until the visitor scrolls or clicks. Exclude "
                }
                <span className="ic">f.metigan.io/embed/v1.js</span>
                {" from delay and combine. Page caching is fine: the form loads its definition in the browser."}
              </p>{" "}
              <div className="pager">
                <a href="/forms-embed/html">← HTML, PHP &amp; CMS</a>
                <a href="/forms-embed/react">React &amp; Next.js →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#install" className="toc-a on">
              Install the plugin
            </TocA>
            <TocA href="#shortcode" className="toc-a">
              Shortcode
            </TocA>
            <TocA href="#block" className="toc-a">
              Gutenberg block
            </TocA>
            <TocA href="#custom-html" className="toc-a">
              Without the plugin
            </TocA>
            <TocA href="#caching" className="toc-a">
              Caching and optimisation plugins
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
