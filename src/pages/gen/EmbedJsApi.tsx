// Generated from the docs canvas board EmbedJsApi.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./EmbedJsApi.css"

export default function EmbedJsApi() {
  return (
    <div className="pg-EmbedJsApi">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="embed-js" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Forms embed "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>JavaScript API &amp; events</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">JavaScript API &amp; events</span>
              </h1>{" "}
              <p className="lead">
                {"The script exposes "}
                <span className="ic">window.Metigan.forms</span>
                {" for mounting forms by hand, and fires DOM events you can hook analytics or your own flow into."}
              </p>
              <MobileToc
                items={[
                  ["mount", "mount"],
                  ["scan", "scan and version"],
                  ["events", "Events"],
                  ["core", "Headless core"],
                ]}
              />{" "}
              <h2 className="h2" id="mount">
                mount
              </h2>{" "}
              <p className="p">
                <span className="ic">Metigan.forms.mount(elementOrSelector, options)</span>
                {" draws a form in an element and returns a handle. Use it when you need options that do not fit in attributes, like "}
                <span className="ic">classNames</span>
                {" or callbacks."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">app.js</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"const"}</span>
                  {" form = window.Metigan.forms.mount("}
                  <span className="s">{'"#contact"'}</span>
                  {", {\n  formId: "}
                  <span className="s">{'"form-6710f3a2c9e77b1a2d4e5f60"'}</span>
                  {",\n  theme: "}
                  <span className="s">{'"none"'}</span>
                  {",\n  lang: "}
                  <span className="s">{'"en"'}</span>
                  {",\n  classNames: { input: "}
                  <span className="s">{'"form-control"'}</span>
                  {", submit: "}
                  <span className="s">{'"btn btn-primary"'}</span>
                  {", error: "}
                  <span className="s">{'"invalid-feedback"'}</span>
                  {" },\n  prefill: { email: currentUser.email },\n  onSubmit: ({ data }) => {\n    "}
                  <span className="k">{"if"}</span>
                  {" (!data.email) "}
                  <span className="k">{"return"}</span> <span className="k">{"false"}</span>
                  {"   "}
                  <span className="c">{"// return false to cancel"}</span>
                  {"\n  },\n  onSuccess: ({ message }) => console.log(message),\n})\n\nform.reset()     "}
                  <span className="c">{"// back to an empty form"}</span>
                  {"\nform.unmount()   "}
                  <span className="c">{"// remove it, e.g. when a modal closes"}</span>
                </pre>
              </div>{" "}
              <p className="p">
                <span className="ic">mount</span>
                {" on a "}
                <span className="ic">{"<form>"}</span>
                {
                  " uses enhance mode; on any other element it draws the form. Calling it again on the same element returns the existing handle. Options you pass win over the element’s "
                }
                <span className="ic">data-*</span>
                {" attributes. It throws if the selector matches nothing."}
              </p>{" "}
              <p className="p">
                {"The script loads with "}
                <span className="ic">async</span>, so wait for it before calling the API:
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">app.js</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"function"}</span>
                  {" whenMetigan(cb) {\n  "}
                  <span className="k">{"if"}</span>
                  {" (window.Metigan?.forms) "}
                  <span className="k">{"return"}</span>
                  {" cb(window.Metigan.forms)\n  document.querySelector("}
                  <span className="s">{"'script[src*=\"f.metigan.io/embed\"]'"}</span>
                  {")\n    .addEventListener("}
                  <span className="s">{'"load"'}</span>
                  {", () => cb(window.Metigan.forms))\n}"}
                </pre>
              </div>{" "}
              <h3 className="h3">Options</h3>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Option</th>
                      <th>Type</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">formId</span>
                      </td>
                      <td>string</td>
                      <td>
                        {"Required (unless the element has "}
                        <span className="ic">data-metigan-form</span>).
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">theme</span>
                      </td>
                      <td>
                        <span className="ic">"metigan" | "minimal" | "none"</span>
                      </td>
                      <td>
                        {"Default "}
                        <span className="ic">"metigan"</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">lang</span>
                      </td>
                      <td>
                        <span className="ic">"pt" | "en" | "es"</span>
                      </td>
                      <td>Script texts.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">classNames</span>
                      </td>
                      <td>object</td>
                      <td>
                        <span className="ic">form</span> <span className="ic">field</span> <span className="ic">label</span> <span className="ic">input</span>{" "}
                        <span className="ic">choice</span> <span className="ic">help</span> <span className="ic">error</span> <span className="ic">submit</span>{" "}
                        <span className="ic">back</span> <span className="ic">next</span> <span className="ic">success</span>{" "}
                        <span className="ic">formError</span>
                        {": classes added next to the "}
                        <span className="ic">mtg-*</span>
                        {" ones."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">prefill</span>
                      </td>
                      <td>object</td>
                      <td>Values by field name.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">redirect</span>
                      </td>
                      <td>string</td>
                      <td>URL to open after success.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">analytics</span>
                      </td>
                      <td>boolean</td>
                      <td>
                        <span className="ic">false</span>
                        {" is the same as "}
                        <span className="ic">data-analytics="off"</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">urlPrefill</span>
                      </td>
                      <td>boolean</td>
                      <td>
                        <span className="ic">false</span>
                        {" stops reading "}
                        <span className="ic">{"?<name>="}</span>
                        {" from the page URL. Default "}
                        <span className="ic">true</span>
                        {"; "}
                        <span className="ic">prefill</span>
                        {" wins over the URL."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">nonce</span>
                      </td>
                      <td>string</td>
                      <td>
                        {"CSP nonce for the theme "}
                        <span className="ic">{"<style>"}</span>. By default the nonce of the script tag is copied.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">apiBase</span>
                      </td>
                      <td>string</td>
                      <td>Only for testing.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"onReady({ form })"}</span>
                      </td>
                      <td>function</td>
                      <td>
                        {"Called with the same detail as "}
                        <span className="ic">metigan:ready</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"onSubmit({ data })"}</span>
                      </td>
                      <td>function</td>
                      <td>
                        {"Before sending. Return "}
                        <span className="ic">false</span>
                        {" to cancel: nothing is sent and "}
                        <span className="ic">metigan:submit</span>
                        {" does not fire."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"onSuccess({ message, redirect })"}</span>
                      </td>
                      <td>function</td>
                      <td>
                        {"Same as "}
                        <span className="ic">metigan:success</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"onError({ message, status, code })"}</span>
                      </td>
                      <td>function</td>
                      <td>
                        {"Same as "}
                        <span className="ic">metigan:error</span>.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <h2 className="h2" id="scan">
                scan and version
              </h2>{" "}
              <p className="p">
                <span className="ic">Metigan.forms.scan(root?)</span>
                {" mounts every "}
                <span className="ic">[data-metigan-form]</span>
                {" under "}
                <span className="ic">root</span>
                {" (default "}
                <span className="ic">document</span>) that has no form yet, and unmounts forms whose element left the page. The script already does this on load
                and whenever elements are added or removed, so you only need it for content the observer cannot see, such as a shadow root. Calling it twice is
                harmless.
              </p>{" "}
              <p className="p">
                <span className="ic">Metigan.forms.version</span>
                {" is the version of the loaded script: "}
                <span className="ic">"1.0.0"</span>
                {" today. "}
                <span className="ic">v1.js</span>
                {" gets fixes within v1; the markup, classes and events on these pages stay the same. To freeze the file, "}
                <a href="/forms-embed/html#pin" className="lk">
                  pin a version with SRI
                </a>
                .
              </p>{" "}
              <h2 className="h2" id="events">
                Events
              </h2>{" "}
              <p className="p">
                {"Events bubble from the element you mounted the form in (the div, or your own "}
                <span className="ic">{"<form>"}</span>
                {"), so one listener on "}
                <span className="ic">document</span>
                {" catches every form."}
              </p>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Event</th>
                      <th>Detail</th>
                      <th>When</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">metigan:ready</span>
                      </td>
                      <td>
                        <span className="ic">{"{ form }"}</span>
                      </td>
                      <td>The definition is loaded and the form is drawn.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">metigan:submit</span>
                      </td>
                      <td>
                        <span className="ic">{"{ data }"}</span>
                      </td>
                      <td>
                        {"Answers passed validation and are being sent. "}
                        <span className="ic">data</span>
                        {" is keyed by field name."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">metigan:success</span>
                      </td>
                      <td>
                        <span className="ic">{"{ message, redirect? }"}</span>
                      </td>
                      <td>
                        {"Metigan accepted the answer. "}
                        <span className="ic">redirect</span>
                        {" is set when the page is about to navigate (see "}
                        <a href="/forms-embed/html#redirects" className="lk">
                          Redirects
                        </a>
                        ).
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">metigan:error</span>
                      </td>
                      <td>
                        <span className="ic">{"{ message, status, code? }"}</span>
                      </td>
                      <td>
                        {"Loading or submitting failed. "}
                        <span className="ic">status</span>
                        {" is the HTTP status ("}
                        <span className="ic">0</span>
                        {" for a network error); "}
                        <span className="ic">code</span>
                        {" is set for errors such as "}
                        <span className="ic">captcha_failed</span>
                        {" and "}
                        <span className="ic">origin_not_allowed</span>.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <h3 className="h3">Send conversions to Google Analytics</h3>{" "}
              <TabCard k="EmbedJsApi#0" labels={["GA4 (gtag)", "Tag Manager", "Meta Pixel"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  <div className="bar">
                    <Tab i={0}>GA4 (gtag)</Tab>
                    <Tab i={1}>Tag Manager</Tab>
                    <Tab i={2}>Meta Pixel</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      {"document.addEventListener("}
                      <span className="s">{'"metigan:success"'}</span>
                      {", (e) => {\n  "}
                      <span className="k">{"const"}</span>
                      {" formId = e.target.getAttribute("}
                      <span className="s">{'"data-metigan-form"'}</span>
                      {")\n  gtag("}
                      <span className="s">{'"event"'}</span>
                      {", "}
                      <span className="s">{'"generate_lead"'}</span>
                      {", { form_id: formId })\n})\n\ndocument.addEventListener("}
                      <span className="s">{'"metigan:error"'}</span>
                      {", (e) => {\n  gtag("}
                      <span className="s">{'"event"'}</span>
                      {", "}
                      <span className="s">{'"form_error"'}</span>
                      {", { error_code: e.detail.code || e.detail.status })\n})"}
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
                  Do not send answers (<span className="ic">detail.data</span>) to analytics tools: they hold personal data such as e-mail addresses.
                </span>
              </div>{" "}
              <h2 className="h2" id="core">
                Headless core
              </h2>{" "}
              <p className="p">
                <span className="ic">@metigan/forms</span>
                {
                  " (no framework) exports the pieces the script and components are built on. Use them to build a form for another framework with the same validation as the server."
                }
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">core.js</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"import"}</span>
                  {" { loadForm, validate, submitForm, createFormController } "}
                  <span className="k">{"from"}</span> <span className="s">{'"@metigan/forms"'}</span>
                  {"\n\n"}
                  <span className="k">{"const"}</span>
                  {" form = "}
                  <span className="k">{"await"}</span>
                  {" loadForm("}
                  <span className="s">{'"form-6710f3a2c9e77b1a2d4e5f60"'}</span>
                  {")\n"}
                  <span className="k">{"const"}</span>
                  {" { valid, errors } = validate(form.fields, { email: "}
                  <span className="s">{'"nope"'}</span>
                  {" })\n"}
                  <span className="c">{'// errors by field id: { field_ab12: "invalid email address" }'}</span>
                  {"\n\n"}
                  <span className="k">{"const"}</span>
                  {" r = "}
                  <span className="k">{"await"}</span>
                  {" submitForm(form.id, { email: "}
                  <span className="s">{'"ana@client.com"'}</span>
                  {" })\n"}
                  <span className="c">{"// { ok, status, message, code?, fieldId?, reason? }"}</span>
                  {"\n\n"}
                  <span className="c">{"// or the full state machine (steps, captcha, analytics, honeypot)"}</span>
                  {"\n"}
                  <span className="k">{"const"}</span>
                  {" c = createFormController({ formId: "}
                  <span className="s">{'"form-6710f3a2c9e77b1a2d4e5f60"'}</span>
                  {", lang: "}
                  <span className="s">{'"en"'}</span>
                  {" })\nc.subscribe((state) => render(state))\n"}
                  <span className="c">{"// state: { status, form, fields, steps, step, values, errors, formError, message, blocked }"}</span>
                  {"\n"}
                  <span className="k">{"await"}</span>
                  {" c.load()\nc.setValue("}
                  <span className="s">{'"email"'}</span>
                  {", "}
                  <span className="s">{'"ana@client.com"'}</span>
                  {")\n"}
                  <span className="k">{"await"}</span>
                  {" c.submit()"}
                </pre>
              </div>{" "}
              <p className="p">
                <span className="ic">import "@metigan/forms/embed"</span>
                {" does what the script does from inside your bundle: it auto-mounts "}
                <span className="ic">[data-metigan-form]</span>
                {" and sets "}
                <span className="ic">window.Metigan.forms</span>.
              </p>{" "}
              <div className="pager">
                <a href="/forms-embed/styling">← Styling</a>
                <a href="/forms-embed/security">Security &amp; spam →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#mount" className="toc-a on">
              mount
            </TocA>
            <TocA href="#scan" className="toc-a">
              scan and version
            </TocA>
            <TocA href="#events" className="toc-a">
              Events
            </TocA>
            <TocA href="#core" className="toc-a">
              Headless core
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
