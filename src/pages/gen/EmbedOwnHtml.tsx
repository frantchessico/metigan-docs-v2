// Generated from the docs canvas board EmbedOwnHtml.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./EmbedOwnHtml.css"

export default function EmbedOwnHtml() {
  return (
    <div className="pg-EmbedOwnHtml">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="embed-own" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Forms embed "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Your own HTML</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Your own HTML</span>
              </h1>{" "}
              <p className="lead">
                Keep your own form markup. With the script, it is validated and sent without leaving the page. Without JavaScript, the same form posts to
                Metigan and redirects.
              </p>
              <MobileToc
                items={[
                  ["names", "Field names"],
                  ["enhance", "With the script (enhance mode)"],
                  ["no-js", "Without JavaScript"],
                  ["redirects", "Redirects and errors"],
                ]}
              />{" "}
              <h2 className="h2" id="names">
                Field names
              </h2>{" "}
              <p className="p">
                {"Each field that takes an answer has an integration name: lowercase letters, digits and "}
                <span className="ic">_</span>
                {", starting with a letter (for example "}
                <span className="ic">email</span>
                {", "}
                <span className="ic">full_name</span>
                {", "}
                <span className="ic">company_size</span>
                {
                  "). Metigan makes it from the label the first time the form is saved; after that it stays the same when the label changes. Your inputs use these names in their "
                }
                <span className="ic">name</span>
                {" attribute. The field id works too."}
              </p>{" "}
              <p className="p">
                {"See and edit them in the Embed dialog, under "}
                <b>Integration names</b>. They are also in the public definition (
                <span className="ic">{"GET https://api.metigan.io/api/v2/forms/{formId}/public"}</span>
                {", "}
                <span className="ic">fields[].name</span>
                {"). Name changes go live when you click "}
                <b>Save to link</b>, and changing a name breaks pages, SDK calls and webhooks that use the old one.
              </p>{" "}
              <p className="p">
                {"The "}
                <b>Your own HTML</b>
                {" and "}
                <b>No JavaScript</b>
                {" tabs of the Embed dialog generate a complete form from your fields, ready to restyle."}
              </p>{" "}
              <h2 className="h2" id="enhance">
                With the script (enhance mode)
              </h2>{" "}
              <p className="p">
                {"Put "}
                <span className="ic">data-metigan-form</span>
                {" on a "}
                <span className="ic">{"<form>"}</span>
                {
                  " instead of a div. The script keeps your markup and adds the rest: it validates each input by name against the form’s rules, sends the answer as JSON, shows errors and the success message, and adds the honeypot and the captcha."
                }
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">contact.html</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"<form"}</span>
                  {" data-metigan-form="}
                  <span className="s">{'"form-6710f3a2c9e77b1a2d4e5f60"'}</span>
                  {"\n      action="}
                  <span className="s">{'"https://api.metigan.io/f/form-6710f3a2c9e77b1a2d4e5f60/submit"'}</span>
                  {" method="}
                  <span className="s">{'"POST"'}</span>
                  {">\n  "}
                  <span className="k">{"<label"}</span>
                  {">Name "}
                  <span className="k">{"<input"}</span>
                  {" name="}
                  <span className="s">{'"full_name"'}</span>
                  {" class="}
                  <span className="s">{'"input"'}</span>
                  {" required>"}
                  <span className="k">{"</label"}</span>
                  {">\n  "}
                  <span className="k">{"<label"}</span>
                  {">E-mail "}
                  <span className="k">{"<input"}</span>
                  {" name="}
                  <span className="s">{'"email"'}</span>
                  {" type="}
                  <span className="s">{'"email"'}</span>
                  {" class="}
                  <span className="s">{'"input"'}</span>
                  {" required>"}
                  <span className="k">{"</label"}</span>
                  {">\n  "}
                  <span className="k">{"<label"}</span>
                  {">Message "}
                  <span className="k">{"<textarea"}</span>
                  {" name="}
                  <span className="s">{'"message"'}</span>
                  {" class="}
                  <span className="s">{'"input"'}</span>
                  {">"}
                  <span className="k">{"</textarea"}</span>
                  {">"}
                  <span className="k">{"</label"}</span>
                  {">\n\n  "}
                  <span className="k">{"<label"}</span>
                  {">"}
                  <span className="k">{"<input"}</span>
                  {" type="}
                  <span className="s">{'"checkbox"'}</span>
                  {" name="}
                  <span className="s">{'"topics"'}</span>
                  {" value="}
                  <span className="s">{'"Pricing"'}</span>
                  {"> Pricing"}
                  <span className="k">{"</label"}</span>
                  {">\n  "}
                  <span className="k">{"<label"}</span>
                  {">"}
                  <span className="k">{"<input"}</span>
                  {" type="}
                  <span className="s">{'"checkbox"'}</span>
                  {" name="}
                  <span className="s">{'"topics"'}</span>
                  {" value="}
                  <span className="s">{'"Support"'}</span>
                  {"> Support"}
                  <span className="k">{"</label"}</span>
                  {">\n\n  "}
                  <span className="k">{"<button"}</span>
                  {" class="}
                  <span className="s">{'"btn btn-primary"'}</span>
                  {">Send"}
                  <span className="k">{"</button"}</span>
                  {">\n"}
                  <span className="k">{"</form"}</span>
                  {">\n\n"}
                  <span className="k">{"<script"}</span>
                  {" src="}
                  <span className="s">{'"https://f.metigan.io/embed/v1.js"'}</span>
                  {" async>"}
                  <span className="k">{"</script"}</span>
                  {">"}
                </pre>
              </div>{" "}
              <p className="p">
                {"Keep "}
                <span className="ic">action</span>
                {" and "}
                <span className="ic">method</span>: they are what makes the form still work when the script cannot run.
              </p>{" "}
              <h3 className="h3">Where errors appear</h3>{" "}
              <p className="p">
                {"For each field, the script writes its error message into the first of: an element with "}
                <span className="ic">{'data-mtg-error="<name>"'}</span>
                {", a "}
                <span className="ic">.mtg-error</span>
                {" inside the control’s "}
                <span className="ic">.mtg-field</span>
                {" wrapper, or a "}
                <span className="ic">{'<p class="mtg-error">'}</span>
                {" it creates right after the control."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">contact.html</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"<label"}</span>
                  {">E-mail "}
                  <span className="k">{"<input"}</span>
                  {" name="}
                  <span className="s">{'"email"'}</span>
                  {" type="}
                  <span className="s">{'"email"'}</span>
                  {">"}
                  <span className="k">{"</label"}</span>
                  {">\n"}
                  <span className="k">{"<small"}</span>
                  {" class="}
                  <span className="s">{'"text-red-600"'}</span>
                  {" data-mtg-error="}
                  <span className="s">{'"email"'}</span>
                  {">"}
                  <span className="k">{"</small"}</span>
                  {">"}
                </pre>
              </div>{" "}
              <p className="p">
                {"A hidden "}
                <span className="ic">_mtg_redirect</span>
                {" input is used by the script too, after "}
                <span className="ic">data-redirect</span>
                {" and before the form’s own redirect URL."}
              </p>{" "}
              <h2 className="h2" id="no-js">
                Without JavaScript
              </h2>{" "}
              <p className="p">
                {"Leave out the script and the form is a normal HTML form. The browser posts it to "}
                <span className="ic">{"https://api.metigan.io/f/{formId}/submit"}</span>
                {" and Metigan answers with a redirect."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">contact.html</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"<form"}</span>
                  {" action="}
                  <span className="s">{'"https://api.metigan.io/f/form-6710f3a2c9e77b1a2d4e5f60/submit"'}</span>
                  {" method="}
                  <span className="s">{'"POST"'}</span>
                  {">\n  "}
                  <span className="k">{"<input"}</span>
                  {" name="}
                  <span className="s">{'"full_name"'}</span>
                  {" required>\n  "}
                  <span className="k">{"<input"}</span>
                  {" name="}
                  <span className="s">{'"email"'}</span>
                  {" type="}
                  <span className="s">{'"email"'}</span>
                  {" required>\n  "}
                  <span className="k">{"<textarea"}</span>
                  {" name="}
                  <span className="s">{'"message"'}</span>
                  {">"}
                  <span className="k">{"</textarea"}</span>
                  {">\n\n  "}
                  <span className="c">{"<!-- honeypot: keep it empty and hidden from people -->"}</span>
                  {"\n  "}
                  <span className="k">{"<input"}</span>
                  {" type="}
                  <span className="s">{'"text"'}</span>
                  {" name="}
                  <span className="s">{'"_mtg_hp"'}</span>
                  {" value="}
                  <span className="s">{'""'}</span>
                  {" tabindex="}
                  <span className="s">{'"-1"'}</span>
                  {" autocomplete="}
                  <span className="s">{'"off"'}</span>
                  {" aria-hidden="}
                  <span className="s">{'"true"'}</span>
                  {"\n         style="}
                  <span className="s">{'"position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden"'}</span>
                  {">\n\n  "}
                  <span className="c">{"<!-- optional: where to go on success (same site as this page) -->"}</span>
                  {"\n  "}
                  <span className="k">{"<input"}</span>
                  {" type="}
                  <span className="s">{'"hidden"'}</span>
                  {" name="}
                  <span className="s">{'"_mtg_redirect"'}</span>
                  {" value="}
                  <span className="s">{'"https://shop.com/thanks"'}</span>
                  {">\n\n  "}
                  <span className="k">{"<button"}</span>
                  {">Send"}
                  <span className="k">{"</button"}</span>
                  {">\n"}
                  <span className="k">{"</form"}</span>
                  {">"}
                </pre>
              </div>{" "}
              <div className="call warn">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FCD34D"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "2px" }}
                >
                  <path d="M12 4l9 16H3z" />
                  <path d="M12 10v4M12 17h.01" />
                </svg>
                <span>
                  {"A form with "}
                  <b>Bot protection</b>
                  {" (captcha) on cannot be sent without JavaScript: the captcha needs the script. For a no-JS form, turn it off in the Embed dialog under "}
                  <b>Domains and security</b>, or add the script, which fills in the token.
                </span>
              </div>{" "}
              <h3 className="h3">Reserved fields</h3> <p className="p">These names are never stored as answers.</p>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Field</th>
                      <th>What it is</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">_mtg_hp</span>
                      </td>
                      <td>Honeypot. Must be empty; a filled one is treated as a bot.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">_mtg_redirect</span>
                      </td>
                      <td>Page to open on success. Must have the same origin as the page with the form.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">cf-turnstile-response</span>
                        {" · "}
                        <span className="ic">_mtg_captcha</span>
                      </td>
                      <td>Captcha token, when the form uses captcha.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">_mtg_elapsed</span>
                      </td>
                      <td>Milliseconds the visitor spent on the form. Optional.</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <h3 className="h3">Values</h3>{" "}
              <p className="p">
                {"Repeat a name for several values: checkboxes with the same "}
                <span className="ic">name</span>
                {" arrive as a list. A single value for a checkbox field becomes a one-item list. Dates are "}
                <span className="ic">YYYY-MM-DD</span>
                {" (what "}
                <span className="ic">{'<input type="date">'}</span>
                {" sends). Both "}
                <span className="ic">application/x-www-form-urlencoded</span>
                {" and "}
                <span className="ic">multipart/form-data</span>
                {" work, up to 64 KB; files are ignored. A matrix field with rows has no plain-HTML equivalent: use the script for those forms."}
              </p>{" "}
              <h2 className="h2" id="redirects">
                Redirects and errors
              </h2>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Result</th>
                      <th>What happens</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Success</td>
                      <td>
                        <span className="ic">303</span>
                        {" to "}
                        <span className="ic">_mtg_redirect</span>, else the form’s redirect URL, else Metigan’s thank-you page (
                        <span className="ic">{"https://f.metigan.io/f/{slug}/thanks"}</span>).
                      </td>
                    </tr>
                    <tr>
                      <td>Error</td>
                      <td>
                        <span className="ic">303</span>
                        {" back to the page that sent it, with "}
                        <span className="ic">{"mtg_error=<message>&mtg_form=<formId>"}</span>
                        {" added to the query."}
                      </td>
                    </tr>
                    <tr>
                      <td>Error, no referrer</td>
                      <td>
                        {"A plain "}
                        <span className="ic">400</span>
                        {" page with the message."}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <p className="p">Show the error on your page:</p>{" "}
              <TabCard k="EmbedOwnHtml#0" labels={["PHP", "JavaScript"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  <div className="bar">
                    <Tab i={0}>PHP</Tab>
                    <Tab i={1}>JavaScript</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      <span className="k">{"<?php"}</span> <span className="k">{"if"}</span>
                      {" (($_GET["}
                      <span className="s">{"'mtg_form'"}</span>
                      {"] ?? "}
                      <span className="s">{"''"}</span>
                      {") === "}
                      <span className="s">{"'form-6710f3a2c9e77b1a2d4e5f60'"}</span>
                      {" && "}
                      <span className="k">{"isset"}</span>
                      {"($_GET["}
                      <span className="s">{"'mtg_error'"}</span>
                      {"])): "}
                      <span className="k">{"?>"}</span>
                      {"\n  "}
                      <span className="k">{"<p"}</span> <span className="k">{"class"}</span>
                      {"="}
                      <span className="s">{'"form-error"'}</span>
                      {">"}
                      <span className="k">{"<?="}</span>
                      {" htmlspecialchars($_GET["}
                      <span className="s">{"'mtg_error'"}</span>
                      {"], ENT_QUOTES) "}
                      <span className="k">{"?>"}</span>
                      <span className="k">{"</p"}</span>
                      {">\n"}
                      <span className="k">{"<?php"}</span> <span className="k">{"endif"}</span>
                      {"; "}
                      <span className="k">{"?>"}</span>
                    </TabBody>
                  </pre>
                </div>
              </TabCard>{" "}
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
                  Keep the default referrer policy (<span className="ic">strict-origin-when-cross-origin</span>
                  {"). With "}
                  <span className="ic">no-referrer</span>, errors cannot come back to your page, and a form with allowed domains refuses the post because the
                  browser sends no origin.
                </span>
              </div>{" "}
              <div className="pager">
                <a href="/forms-embed/angular">← Angular</a>
                <a href="/forms-embed/server-side">Server-side →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#names" className="toc-a on">
              Field names
            </TocA>
            <TocA href="#enhance" className="toc-a">
              With the script (enhance mode)
            </TocA>
            <TocA href="#no-js" className="toc-a">
              Without JavaScript
            </TocA>
            <TocA href="#redirects" className="toc-a">
              Redirects and errors
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
