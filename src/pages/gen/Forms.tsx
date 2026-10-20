// Generated from the docs canvas board Forms.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./Forms.css"

export default function Forms() {
  return (
    <div className="pg-Forms">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="forms" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Audiences "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Forms</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Forms</span>
              </h1>{" "}
              <p className="lead">Build sign-up, feedback or booking forms, publish them on a link Metigan hosts, and read every answer from the API.</p>
              <MobileToc
                items={[
                  ["create", "Create a form"],
                  ["fields", "Field types"],
                  ["publish", "Publish it"],
                  ["answers", "Read the answers"],
                  ["after", "After a submission"],
                ]}
              />{" "}
              <h2 className="h2" id="create">
                Create a form
              </h2>{" "}
              <p className="p">
                {"A form needs a "}
                <span className="ic">title</span>
                {" and at least one field. Each field has an "}
                <span className="ic">id</span>
                {", a "}
                <span className="ic">type</span>
                {" and a "}
                <span className="ic">label</span>.
              </p>{" "}
              <TabCard k="Forms#0" labels={["cURL", "Node.js", "Go"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  {" "}
                  <div className="bar">
                    <Tab i={0}>cURL</Tab>
                    <Tab i={1}>Node.js</Tab>
                    <Tab i={2}>Go</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      {"curl -X "}
                      <span className="k">{"POST"}</span>
                      {" https://api.metigan.io/api/forms \\\n  -H "}
                      <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                      {" \\\n  -H "}
                      <span className="s">{'"Content-Type: application/json"'}</span>
                      {" \\\n  -d "}
                      <span className="s">
                        {
                          '\'{\n    "title": "Join the beta",\n    "fields": [\n      { "id": "name",  "type": "text",  "label": "Your name", "required": true },\n      { "id": "email", "type": "email", "label": "Work email", "required": true },\n      { "id": "team",  "type": "select", "label": "Team size",\n        "options": ["1–5", "6–20", "21+"] }\n    ],\n    "settings": { "successMessage": "Thanks! We will be in touch." }\n  }\''
                        }
                      </span>
                    </TabBody>
                  </pre>{" "}
                </div>
              </TabCard>{" "}
              <h2 className="h2" id="fields">
                Field types
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", padding: "18px 20px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {" "}
                <span className="ic">text</span>
                <span className="ic">email</span>
                <span className="ic">number</span>
                <span className="ic">textarea</span>
                <span className="ic">select</span>
                <span className="ic">radio</span>
                <span className="ic">checkbox</span>
                <span className="ic">date</span>
                <span className="ic">phone</span>
                <span className="ic">url</span>
                <span className="ic">password</span>
                <span className="ic">file</span>
                <span className="ic">rating</span>
                <span className="ic">slider</span>
                <span className="ic">image-choice</span>
                <span className="ic">matrix</span>
                <span className="ic">heading</span>
                <span className="ic">step</span>{" "}
              </div>{" "}
              <p className="p">
                {"Use "}
                <span className="ic">validation</span>
                {" for rules like "}
                <span className="ic">minLength</span>
                {", "}
                <span className="ic">max</span>
                {" or a "}
                <span className="ic">pattern</span>
                {". "}
                <span className="ic">step</span>
                {" splits the form into pages; "}
                <span className="ic">heading</span>
                {" adds a title between fields."}
              </p>{" "}
              <h2 className="h2" id="publish">
                Publish it
              </h2>{" "}
              <p className="p">
                <span className="ic">{"POST /api/forms/{id}/publish"}</span>
                {" puts the form online. Pick a "}
                <span className="ic">slug</span>
                {" or let Metigan make one from the title."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <pre className="code">
                  {"{\n  "}
                  <span className="w">{'"publishedUrl"'}</span>
                  {": "}
                  <span className="s">{'"https://f.metigan.io/f/join-the-beta"'}</span>
                  {",\n  "}
                  <span className="w">{'"slug"'}</span>
                  {": "}
                  <span className="s">{'"join-the-beta"'}</span>
                  {"\n}"}
                </pre>{" "}
              </div>{" "}
              <p className="p">
                {"A slug someone else has answers "}
                <span className="ic">409 Slug already in use</span>
                {". "}
                <span className="ic">{"DELETE /api/forms/{id}/publish"}</span>
                {" takes the form offline; it then answers "}
                <span className="ic">403</span>
                {" to new submissions."}
              </p>{" "}
              <h2 className="h2" id="answers">
                Read the answers
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>/api/submissions?formId=</code>
                  <span>
                    {"Every answer, with "}
                    <span className="ic">page</span>
                    {" and "}
                    <span className="ic">limit</span>
                  </span>
                </div>{" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>{"/api/forms/{id}/analytics"}</code>
                  <span>Views, unique visitors, submissions and completion time</span>
                </div>{" "}
                <div className="route">
                  <span className="m post">POST</span>
                  <code>/api/submissions</code>
                  <span>
                    {"Submit from your own UI: "}
                    <span className="ic">formId</span>
                    {" and "}
                    <span className="ic">data</span>
                  </span>
                </div>{" "}
              </div>{" "}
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
                  {"To put the form on your own website, use the "}
                  <a href="/forms-embed" className="lk">
                    Forms embed
                  </a>
                  {": a script, React and Vue components or a plain HTML form, none of which need a key. "}
                  <span className="ic">POST /api/submissions</span>
                  {" with your API key is for your server only, never the browser."}
                </span>
              </div>{" "}
              <h2 className="h2" id="after">
                After a submission
              </h2>{" "}
              <p className="p">
                {"Each accepted answer can add the person to an audience (which starts your welcome sequences), send the "}
                <span className="ic">form.submitted</span>
                {" webhook, fire your "}
                <b>Form submitted</b>
                {" workflows and email you the answers. Link the form to an audience and set a notification address in the builder; see "}
                <a href="/forms/actions" className="lk">
                  After a submission
                </a>
                {" for how answers become contacts and how to send a welcome email."}
              </p>{" "}
              <div className="pager">
                <a href="/audiences/list-health">← List health</a>
                <a href="/forms/actions">After a submission →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#create" className="toc-a on">
              Create a form
            </TocA>
            <TocA href="#fields" className="toc-a">
              Field types
            </TocA>
            <TocA href="#publish" className="toc-a">
              Publish it
            </TocA>
            <TocA href="#answers" className="toc-a">
              Read the answers
            </TocA>
            <TocA href="#after" className="toc-a">
              After a submission
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
