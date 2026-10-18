// Generated from the docs canvas board ApiFormsEmbed.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, TocA } from "../../components"
import "./ApiFormsEmbed.css"

export default function ApiFormsEmbed() {
  return (
    <div className="pg-ApiFormsEmbed">
      <div className="page">
        {" "}
        <Header section="api" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="api-forms-embed" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "1100px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"API reference "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Forms embed</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Forms embed</span>
              </h1>{" "}
              <p className="lead">
                {"The public endpoints that the embed script, the components and HTML forms use. They need no API key and answer to any origin (CORS "}
                <span className="ic">*</span>
                {"). Guide: "}
                <a href="/forms-embed" className="lk">
                  Forms embed
                </a>
                .
              </p>
              <MobileToc
                items={[
                  ["definition", "Get a published form"],
                  ["submit-json", "Submit an answer (JSON)"],
                  ["submit-html", "Submit an HTML form"],
                  ["errors", "Errors"],
                  ["values", "Value shapes"],
                  ["names", "Field names"],
                ]}
              />{" "}
              <section className="sec" id="definition" style={{ marginTop: "36px" }}>
                {" "}
                <h2>Get a published form</h2>{" "}
                <div className="ep">
                  <span className="m get">GET</span>https://api.metigan.io<b>{"/api/v2/forms/{formId}/public"}</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"The published form, without any owner data. "}
                      <span className="ic">formId</span>
                      {" is "}
                      <span className="ic">form-…</span>
                      {" or the bare 24-character id. The same body is served at "}
                      <span className="ic">{"GET /f/{slug}/api"}</span>.
                    </p>
                    <p className="p">
                      {"Cached: "}
                      <span className="ic">Cache-Control: public, max-age=60, stale-while-revalidate=300</span>
                      {", with an "}
                      <span className="ic">ETag</span>
                      {" (send "}
                      <span className="ic">If-None-Match</span>
                      {" for a "}
                      <span className="ic">304</span>
                      {"). A form that is missing or not published answers "}
                      <span className="ic">{'404 {"error": "Form not found"}'}</span>.
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Notable fields
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">fields[]</span>
                        <span className="pt">object[]</span>
                        <p className="pd">
                          {"Each with "}
                          <span className="ic">id</span>
                          {", "}
                          <span className="ic">name</span>
                          {", "}
                          <span className="ic">type</span>
                          {", "}
                          <span className="ic">label</span>
                          {", "}
                          <span className="ic">required</span>
                          {", "}
                          <span className="ic">options</span>
                          {", "}
                          <span className="ic">placeholder</span>
                          {", "}
                          <span className="ic">helpText</span>
                          {", "}
                          <span className="ic">validation</span>
                          {" ("}
                          <span className="ic">pattern</span>
                          {", "}
                          <span className="ic">minLength</span>
                          {", "}
                          <span className="ic">maxLength</span>
                          {", "}
                          <span className="ic">min</span>
                          {", "}
                          <span className="ic">max</span>
                          {", "}
                          <span className="ic">step</span>) and type-specific keys (<span className="ic">display</span>
                          {", "}
                          <span className="ic">allowOther</span>
                          {", "}
                          <span className="ic">rows</span>
                          {", "}
                          <span className="ic">labels</span>
                          {", "}
                          <span className="ic">images</span>).
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">settings</span>
                        <span className="pt">object</span>
                        <p className="pd">
                          <span className="ic">successMessage</span>
                          {", "}
                          <span className="ic">redirectUrl</span>
                          {", "}
                          <span className="ic">processingMessage</span>
                          {", "}
                          <span className="ic">enableCaptcha</span>
                          {", "}
                          <span className="ic">showProgressBar</span>
                          {", "}
                          <span className="ic">layout</span>…
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">appearance</span>
                        <span className="pt">object</span>
                        <p className="pd">
                          <span className="ic">theme</span>
                          {" ("}
                          <span className="ic">claro</span>
                          {", "}
                          <span className="ic">papel</span>
                          {", "}
                          <span className="ic">noite</span>
                          {", "}
                          <span className="ic">marca</span>
                          {"), "}
                          <span className="ic">accentColor</span>
                          {", "}
                          <span className="ic">inputStyle</span>
                          {", "}
                          <span className="ic">backgroundType</span>.
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">branding</span>
                        <span className="pt">boolean</span>
                        <p className="pd">
                          <span className="ic">true</span>
                          {" on the Free plan: show “Made with Metigan”."}
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">captcha</span>
                        <span className="pt">object | null</span>
                        <p className="pd">
                          <span className="ic">{'{ "provider": "turnstile", "siteKey": "…" }'}</span>
                          {" when submissions need a captcha token; absent or "}
                          <span className="ic">null</span>
                          {" otherwise."}
                        </p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                        <Copy className="lbl" style={{ marginRight: "6px" }}>
                          Copy
                        </Copy>
                      </div>{" "}
                      <pre className="code sm">
                        <span className="k">{"curl"}</span>
                        {" https://api.metigan.io/api/v2/forms/form-6710f3a2c9e77b1a2d4e5f60/public"}
                      </pre>
                    </div>
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">Response</span>
                        <span style={{ flex: "1" }}></span>
                        <span className="sc ok" style={{ height: "18px", padding: "0 6px", marginRight: "6px" }}>
                          200
                        </span>
                      </div>{" "}
                      <pre className="code sm">
                        {"{\n  "}
                        <span className="s">{'"id"'}</span>
                        {": "}
                        <span className="s">{'"form-6710f3a2c9e77b1a2d4e5f60"'}</span>
                        {",\n  "}
                        <span className="s">{'"title"'}</span>
                        {": "}
                        <span className="s">{'"Contact"'}</span>
                        {",\n  "}
                        <span className="s">{'"description"'}</span>
                        {": "}
                        <span className="s">{'"We reply within a day."'}</span>
                        {",\n  "}
                        <span className="s">{'"fields"'}</span>
                        {": [\n    { "}
                        <span className="s">{'"id"'}</span>
                        {": "}
                        <span className="s">{'"field_ab12"'}</span>
                        {", "}
                        <span className="s">{'"name"'}</span>
                        {": "}
                        <span className="s">{'"email"'}</span>
                        {", "}
                        <span className="s">{'"type"'}</span>
                        {": "}
                        <span className="s">{'"email"'}</span>
                        {", "}
                        <span className="s">{'"label"'}</span>
                        {": "}
                        <span className="s">{'"E-mail"'}</span>
                        {", "}
                        <span className="s">{'"required"'}</span>
                        {": "}
                        <span className="k">{"true"}</span>
                        {" },\n    { "}
                        <span className="s">{'"id"'}</span>
                        {": "}
                        <span className="s">{'"field_cd34"'}</span>
                        {", "}
                        <span className="s">{'"name"'}</span>
                        {": "}
                        <span className="s">{'"topics"'}</span>
                        {", "}
                        <span className="s">{'"type"'}</span>
                        {": "}
                        <span className="s">{'"checkbox"'}</span>
                        {", "}
                        <span className="s">{'"label"'}</span>
                        {": "}
                        <span className="s">{'"Topics"'}</span>
                        {",\n      "}
                        <span className="s">{'"options"'}</span>
                        {": ["}
                        <span className="s">{'"Pricing"'}</span>
                        {", "}
                        <span className="s">{'"Support"'}</span>
                        {"] }\n  ],\n  "}
                        <span className="s">{'"buttonCustomization"'}</span>
                        {": { "}
                        <span className="s">{'"text"'}</span>
                        {": "}
                        <span className="s">{'"Send"'}</span>
                        {", "}
                        <span className="s">{'"fullWidth"'}</span>
                        {": "}
                        <span className="k">{"true"}</span>
                        {" },\n  "}
                        <span className="s">{'"appearance"'}</span>
                        {": { "}
                        <span className="s">{'"theme"'}</span>
                        {": "}
                        <span className="s">{'"claro"'}</span>
                        {", "}
                        <span className="s">{'"accentColor"'}</span>
                        {": "}
                        <span className="s">{'"#0e6b5c"'}</span>
                        {" },\n  "}
                        <span className="s">{'"settings"'}</span>
                        {": { "}
                        <span className="s">{'"successMessage"'}</span>
                        {": "}
                        <span className="s">{'"Thanks!"'}</span>
                        {", "}
                        <span className="s">{'"redirectUrl"'}</span>
                        {": "}
                        <span className="s">{'""'}</span>
                        {", "}
                        <span className="s">{'"enableCaptcha"'}</span>
                        {": "}
                        <span className="k">{"true"}</span>
                        {" },\n  "}
                        <span className="s">{'"published"'}</span>
                        {": "}
                        <span className="k">{"true"}</span>
                        {",\n  "}
                        <span className="s">{'"slug"'}</span>
                        {": "}
                        <span className="s">{'"contact"'}</span>
                        {",\n  "}
                        <span className="s">{'"branding"'}</span>
                        {": "}
                        <span className="k">{"true"}</span>
                        {",\n  "}
                        <span className="s">{'"captcha"'}</span>
                        {": { "}
                        <span className="s">{'"provider"'}</span>
                        {": "}
                        <span className="s">{'"turnstile"'}</span>
                        {", "}
                        <span className="s">{'"siteKey"'}</span>
                        {": "}
                        <span className="s">{'"0x4AAAA…"'}</span>
                        {" }\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="submit-json">
                {" "}
                <h2>Submit an answer (JSON)</h2>{" "}
                <div className="ep">
                  <span className="m post">POST</span>https://api.metigan.io<b>/api/v2/submissions</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {
                        "What the script and the components call. No API key; the checks, in order, are: the form exists and is published, allowed domains, rate limits, honeypot and timing, captcha, then the answers. Server code with an API key uses "
                      }
                      <a href="/api/forms#submit" className="lk">
                        POST /api/submissions
                      </a>
                      {" instead."}
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Body
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">formId</span>
                        <span className="pt">string</span>
                        <span className="req">required</span>
                        <p className="pd">The form.</p>
                      </div>
                      <div className="param">
                        <span className="pn">data</span>
                        <span className="pt">object</span>
                        <span className="req">required</span>
                        <p className="pd">
                          {"Answers keyed by field name or field id. See "}
                          <a href="#values" className="lk">
                            value shapes
                          </a>
                          .
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">meta.channel</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          <span className="ic">embed</span>
                          {" (script, npm) or "}
                          <span className="ic">hosted</span>
                          {" (the f.metigan.io page)."}
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">meta.captchaToken</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          {"Required when the definition has "}
                          <span className="ic">captcha</span>. Single use, valid about 5 minutes: get it right before sending.
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">meta.hp</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          {"Honeypot value. Must be empty; a filled one gets a "}
                          <span className="ic">200</span>
                          {" and nothing is stored."}
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">meta.startedAt · meta.elapsedMs</span>
                        <span className="pt">number</span>
                        <p className="pd">
                          {"When the form was shown (ms epoch) and how long it was open. An "}
                          <span className="ic">elapsedMs</span>
                          {" from 1 to 1499 is treated as a bot ("}
                          <span className="ic">200</span>, nothing stored).
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">meta.visitorId</span>
                        <span className="pt">string</span>
                        <p className="pd">Anonymous visitor id, for unique-visitor counts.</p>
                      </div>
                      <div className="param">
                        <span className="pn">meta.utm</span>
                        <span className="pt">object</span>
                        <p className="pd">
                          <span className="ic">source</span>
                          {", "}
                          <span className="ic">medium</span>
                          {", "}
                          <span className="ic">campaign</span>
                          {", "}
                          <span className="ic">term</span>
                          {", "}
                          <span className="ic">content</span>.
                        </p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                        <Copy className="lbl" style={{ marginRight: "6px" }}>
                          Copy
                        </Copy>
                      </div>{" "}
                      <pre className="code sm">
                        <span className="k">{"curl"}</span>
                        {" -X POST https://api.metigan.io/api/v2/submissions \\\n  -H "}
                        <span className="s">{'"Content-Type: application/json"'}</span>
                        {" \\\n  -d '{\n    "}
                        <span className="s">{'"formId"'}</span>
                        {": "}
                        <span className="s">{'"form-6710f3a2c9e77b1a2d4e5f60"'}</span>
                        {",\n    "}
                        <span className="s">{'"data"'}</span>
                        {": { "}
                        <span className="s">{'"email"'}</span>
                        {": "}
                        <span className="s">{'"ana@client.com"'}</span>
                        {", "}
                        <span className="s">{'"topics"'}</span>
                        {": ["}
                        <span className="s">{'"Pricing"'}</span>
                        {"], "}
                        <span className="s">{'"nps"'}</span>
                        {": "}
                        <span className="v">{"9"}</span>
                        {" },\n    "}
                        <span className="s">{'"meta"'}</span>
                        {": { "}
                        <span className="s">{'"channel"'}</span>
                        {": "}
                        <span className="s">{'"embed"'}</span>
                        {", "}
                        <span className="s">{'"elapsedMs"'}</span>
                        {": "}
                        <span className="v">{"8400"}</span>
                        {", "}
                        <span className="s">{'"hp"'}</span>
                        {": "}
                        <span className="s">{'""'}</span>
                        {",\n              "}
                        <span className="s">{'"captchaToken"'}</span>
                        {": "}
                        <span className="s">{'"…"'}</span>
                        {", "}
                        <span className="s">{'"utm"'}</span>
                        {": { "}
                        <span className="s">{'"source"'}</span>
                        {": "}
                        <span className="s">{'"google"'}</span>
                        {" } }\n  }'"}
                      </pre>
                    </div>
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">Response</span>
                        <span style={{ flex: "1" }}></span>
                        <span className="sc ok" style={{ height: "18px", padding: "0 6px", marginRight: "6px" }}>
                          200
                        </span>
                      </div>{" "}
                      <pre className="code sm">
                        {"{\n  "}
                        <span className="s">{'"success"'}</span>
                        {": "}
                        <span className="k">{"true"}</span>
                        {",\n  "}
                        <span className="s">{'"message"'}</span>
                        {": "}
                        <span className="s">{'"Thanks!"'}</span>
                        {"\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="submit-html">
                {" "}
                <h2>Submit an HTML form</h2>{" "}
                <div className="ep">
                  <span className="m post">POST</span>https://api.metigan.io<b>{"/f/{formId}/submit"}</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"For a plain "}
                      <span className="ic">{'<form action method="POST">'}</span>
                      {", no JavaScript. "}
                      <span className="ic">application/x-www-form-urlencoded</span>
                      {" or "}
                      <span className="ic">multipart/form-data</span>
                      {", up to 64 KB; files are ignored. Keys are field names or ids; a repeated key becomes a list. "}
                      <span className="ic">utm_*</span>
                      {" keys are saved as the submission’s "}
                      <span className="ic">utm</span>.
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Reserved keys
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">_mtg_hp</span>
                        <span className="pt">string</span>
                        <p className="pd">Honeypot, must be empty.</p>
                      </div>
                      <div className="param">
                        <span className="pn">_mtg_redirect</span>
                        <span className="pt">URL</span>
                        <p className="pd">Success page. Same origin as the page that posts.</p>
                      </div>
                      <div className="param">
                        <span className="pn">cf-turnstile-response · _mtg_captcha</span>
                        <span className="pt">string</span>
                        <p className="pd">Captcha token.</p>
                      </div>
                      <div className="param">
                        <span className="pn">_mtg_elapsed</span>
                        <span className="pt">number</span>
                        <p className="pd">Milliseconds the form was open.</p>
                      </div>
                    </div>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Responses
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">303 success</span>
                        <span className="pt">Location</span>
                        <p className="pd">
                          <span className="ic">_mtg_redirect</span>
                          {", else the form’s "}
                          <span className="ic">redirectUrl</span>
                          {", else "}
                          <span className="ic">{"https://f.metigan.io/f/{slug}/thanks"}</span>.
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">303 error</span>
                        <span className="pt">Location</span>
                        <p className="pd">
                          {"The "}
                          <span className="ic">Referer</span>
                          {", with "}
                          <span className="ic">{"mtg_error=<message>&mtg_form=<formId>"}</span>
                          {" added to its query."}
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">400 error</span>
                        <span className="pt">text/html</span>
                        <p className="pd">
                          {"When there is no usable "}
                          <span className="ic">Referer</span>: a page with the message.
                        </p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">HTML</span>
                        <span style={{ flex: "1" }}></span>
                        <Copy className="lbl" style={{ marginRight: "6px" }}>
                          Copy
                        </Copy>
                      </div>{" "}
                      <pre className="code sm">
                        <span className="k">{"<form"}</span>
                        {" action="}
                        <span className="s">{'"https://api.metigan.io/f/form-6710f3a2c9e77b1a2d4e5f60/submit"'}</span>
                        {" method="}
                        <span className="s">{'"POST"'}</span>
                        {">\n  "}
                        <span className="k">{"<input"}</span>
                        {" name="}
                        <span className="s">{'"email"'}</span>
                        {" type="}
                        <span className="s">{'"email"'}</span>
                        {" required>\n  "}
                        <span className="k">{"<input"}</span>
                        {" name="}
                        <span className="s">{'"topics"'}</span>
                        {" type="}
                        <span className="s">{'"checkbox"'}</span>
                        {" value="}
                        <span className="s">{'"Pricing"'}</span>
                        {">\n  "}
                        <span className="k">{"<input"}</span>
                        {" name="}
                        <span className="s">{'"topics"'}</span>
                        {" type="}
                        <span className="s">{'"checkbox"'}</span>
                        {" value="}
                        <span className="s">{'"Support"'}</span>
                        {">\n  "}
                        <span className="k">{"<input"}</span>
                        {" name="}
                        <span className="s">{'"_mtg_hp"'}</span>
                        {" tabindex="}
                        <span className="s">{'"-1"'}</span>
                        {" autocomplete="}
                        <span className="s">{'"off"'}</span>
                        {" style="}
                        <span className="s">{'"position:absolute;left:-9999px"'}</span>
                        {">\n  "}
                        <span className="k">{"<button"}</span>
                        {">Send"}
                        <span className="k">{"</button"}</span>
                        {">\n"}
                        <span className="k">{"</form"}</span>
                        {">"}
                      </pre>
                    </div>
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">Response</span>
                        <span style={{ flex: "1" }}></span>
                        <span className="sc amb" style={{ height: "18px", padding: "0 6px", marginRight: "6px" }}>
                          303
                        </span>
                      </div>{" "}
                      <pre className="code sm">
                        {"HTTP/"}
                        <span className="v">{"1.1"}</span> <span className="v">{"303"}</span>
                        {" See Other\nLocation: https://f.metigan.io/f/contact/thanks"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="errors">
                {" "}
                <h2>Errors</h2>{" "}
                <p className="p">
                  {"JSON errors have an "}
                  <span className="ic">error</span>
                  {" message and, for some, a "}
                  <span className="ic">code</span>
                  {". The HTML endpoint sends the same message in "}
                  <span className="ic">mtg_error</span>.
                </p>
                <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                  <table className="tbl">
                    <thead>
                      <tr>
                        <th>Status</th>
                        <th>Body</th>
                        <th>Meaning</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <span className="sc ok">200</span>
                        </td>
                        <td>
                          <span className="ic">{'{"success": true, "message": "…"}'}</span>
                        </td>
                        <td>Accepted. Suspected bots get the same answer, but nothing is stored.</td>
                      </tr>
                      <tr>
                        <td>
                          <span className="sc bad">400</span>
                        </td>
                        <td>
                          <span className="ic">{'{"error": "Validation error", "message": "field_ab12: …"}'}</span>
                        </td>
                        <td>Invalid data. When it is about one field, the message starts with that field’s id.</td>
                      </tr>
                      <tr>
                        <td>
                          <span className="sc bad">400</span>
                        </td>
                        <td>
                          <span className="ic">{'{"error": "Captcha verification failed", "code": "captcha_failed"}'}</span>
                        </td>
                        <td>Token missing, invalid or expired. Get a new token and retry once.</td>
                      </tr>
                      <tr>
                        <td>
                          <span className="sc bad">403</span>
                        </td>
                        <td>
                          <span className="ic">{'{"error": "…", "code": "origin_not_allowed"}'}</span>
                        </td>
                        <td>The page’s origin is not in the allowed domains, or embedding is disabled.</td>
                      </tr>
                      <tr>
                        <td>
                          <span className="sc bad">403</span>
                        </td>
                        <td>
                          <span className="ic">{'{"error": "This form is not currently accepting submissions"}'}</span>
                        </td>
                        <td>The form is not published.</td>
                      </tr>
                      <tr>
                        <td>
                          <span className="sc bad">404</span>
                        </td>
                        <td>
                          <span className="ic">{'{"error": "Form not found"}'}</span>
                        </td>
                        <td>Wrong id.</td>
                      </tr>
                      <tr>
                        <td>
                          <span className="sc bad">409</span>
                        </td>
                        <td>
                          <span className="ic">{'{"error": "…"}'}</span>
                        </td>
                        <td>The form allows one answer per person and this person already answered.</td>
                      </tr>
                      <tr>
                        <td>
                          <span className="sc bad">429</span>
                        </td>
                        <td>rate limited</td>
                        <td>
                          {"10 a minute per IP or 120 a minute per form. Wait for "}
                          <span className="ic">Retry-After</span>
                          {" seconds."}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>{" "}
              </section>{" "}
              <section className="sec" id="values">
                {" "}
                <h2>Value shapes</h2>{" "}
                <p className="p">
                  {"What each field type expects in "}
                  <span className="ic">data</span>. Numeric strings are accepted for numbers.
                </p>
                <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                  <table className="tbl">
                    <thead>
                      <tr>
                        <th>Field type</th>
                        <th>Value</th>
                        <th>Example</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>
                          <span className="ic">text</span> <span className="ic">email</span> <span className="ic">url</span> <span className="ic">phone</span>{" "}
                          <span className="ic">password</span> <span className="ic">textarea</span>
                        </td>
                        <td>string</td>
                        <td>
                          <span className="ic">"ana@client.com"</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="ic">select</span> <span className="ic">radio</span> <span className="ic">image-choice</span>
                        </td>
                        <td>string, one of the options</td>
                        <td>
                          <span className="ic">"Pricing"</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="ic">checkbox</span>
                        </td>
                        <td>array of option strings</td>
                        <td>
                          <span className="ic">["Pricing", "Support"]</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="ic">date</span>
                        </td>
                        <td>
                          <span className="ic">"YYYY-MM-DD"</span>
                        </td>
                        <td>
                          <span className="ic">"2026-10-18"</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="ic">number</span>
                        </td>
                        <td>number</td>
                        <td>
                          <span className="ic">42</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="ic">rating</span>
                        </td>
                        <td>
                          {"number, 1–5 unless the field sets "}
                          <span className="ic">min</span>/<span className="ic">max</span>
                        </td>
                        <td>
                          <span className="ic">4</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="ic">slider</span>
                        </td>
                        <td>
                          {"number, 0–10 unless the field sets "}
                          <span className="ic">min</span>/<span className="ic">max</span>
                        </td>
                        <td>
                          <span className="ic">7</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="ic">matrix</span>
                          {" with rows"}
                        </td>
                        <td>object, row → option</td>
                        <td>
                          <span className="ic">{'{"Price": "Good", "Support": "Great"}'}</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="ic">matrix</span>
                          {" without rows"}
                        </td>
                        <td>string</td>
                        <td>
                          <span className="ic">"Good"</span>
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="ic">heading</span> <span className="ic">step</span>
                        </td>
                        <td>no value (display only)</td>
                        <td>—</td>
                      </tr>
                      <tr>
                        <td>
                          <span className="ic">file</span>
                        </td>
                        <td>not supported when embedded in v1 (ignored by the HTML endpoint)</td>
                        <td>—</td>
                      </tr>
                    </tbody>
                  </table>
                </div>{" "}
              </section>{" "}
              <section className="sec" id="names">
                {" "}
                <h2>Field names</h2>{" "}
                <p className="p">
                  {"Every field that takes an answer has a "}
                  <span className="ic">name</span>
                  {", matching "}
                  <span className="ic">{"^[a-z][a-z0-9_]{0,63}$"}</span>
                  {
                    " and unique in the form. Metigan makes it from the label when you do not set one: accents removed, lowercase, other characters turned into "
                  }
                  <span className="ic">_</span>
                  {", "}
                  <span className="ic">f_</span>
                  {" added before a leading digit, and "}
                  <span className="ic">_2</span>
                  {", "}
                  <span className="ic">_3</span>
                  {"… for duplicates. “E-mail” becomes "}
                  <span className="ic">e_mail</span>
                  {", “Tamanho da empresa” becomes "}
                  <span className="ic">tamanho_da_empresa</span>.
                </p>
                <p className="p">
                  {
                    "Once saved, a name does not change when the label changes. Answers are stored by field id. The API accepts keys by id or by name and maps names to ids (when both are sent, the id wins), so changing a field’s "
                  }
                  <span className="ic">name</span>
                  {" breaks forms that post the old name; changing its label does not. Names starting with "}
                  <span className="ic">_mtg</span>
                  {" are reserved. Edit names in the Embed dialog under "}
                  <b>Integration names</b>.
                </p>{" "}
              </section>{" "}
              <div className="pager">
                <a href="/api/forms">← Forms</a>
                <a href="/sdks/node">Node.js SDK →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#definition" className="toc-a on">
              Get a published form
            </TocA>
            <TocA href="#submit-json" className="toc-a">
              Submit an answer (JSON)
            </TocA>
            <TocA href="#submit-html" className="toc-a">
              Submit an HTML form
            </TocA>
            <TocA href="#errors" className="toc-a">
              Errors
            </TocA>
            <TocA href="#values" className="toc-a">
              Value shapes
            </TocA>
            <TocA href="#names" className="toc-a">
              Field names
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
