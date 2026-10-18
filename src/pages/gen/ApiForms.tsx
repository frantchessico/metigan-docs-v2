// Generated from the docs canvas board ApiForms.dc.html by convert.py. Edit the canvas, then regenerate.
import { Header, Sidebar } from "../../components"
import "./ApiForms.css"

export default function ApiForms() {
  return (
    <div className="pg-ApiForms">
      <div className="page">
        {" "}
        <Header section="api" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="api-forms" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "1100px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"API reference "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Forms</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Forms</span>
              </h1>{" "}
              <p className="lead">
                {"Create forms, publish them on a hosted link and read the answers. Guides: "}
                <a href="/audiences/forms" className="lk">
                  Forms
                </a>
                {", and "}
                <a href="/forms/actions" className="lk">
                  After a submission
                </a>
                {" for what runs on each answer (audience, sequences, workflows, webhooks, notification email)."}
              </p>{" "}
              <section className="sec" id="create" style={{ marginTop: "36px" }}>
                {" "}
                <h2>Create a form</h2>{" "}
                <div className="ep">
                  <span className="m post">POST</span>https://api.metigan.io<b>/api/forms</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      Up to 200 fields. Answers with the form, not yet published.
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Body
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">title</span>
                        <span className="pt">string</span>
                        <span className="req">required</span>
                        <p className="pd">Shown at the top.</p>
                      </div>
                      <div className="param">
                        <span className="pn">fields</span>
                        <span className="pt">object[]</span>
                        <span className="req">required</span>
                        <p className="pd">
                          {"Each with "}
                          <span className="ic">id</span>
                          {", "}
                          <span className="ic">type</span>
                          {", "}
                          <span className="ic">label</span>
                          {"; optional "}
                          <span className="ic">required</span>
                          {", "}
                          <span className="ic">options</span>
                          {", "}
                          <span className="ic">placeholder</span>
                          {", "}
                          <span className="ic">helpText</span>
                          {", "}
                          <span className="ic">validation</span>.
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">description</span>
                        <span className="pt">string</span>
                        <p className="pd">Text under the title.</p>
                      </div>
                      <div className="param">
                        <span className="pn">audienceId</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          {"Audience the respondents join as contacts (see "}
                          <a href="/forms/actions#contact" className="lk">
                            After a submission
                          </a>
                          ).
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
                          <span className="ic">notifyEmail</span>
                          {" (up to 5 addresses of people of your account, comma separated), "}
                          <span className="ic">allowMultipleSubmissions</span>
                          {", "}
                          <span className="ic">showProgressBar</span>…
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">appearance</span>
                        <span className="pt">object</span>
                        <p className="pd">Background, input style, theme and accent colour.</p>
                      </div>
                      <div className="param">
                        <span className="pn">buttonCustomization</span>
                        <span className="pt">object</span>
                        <p className="pd">Button text, style, size and position.</p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                      </div>{" "}
                      <pre className="code sm">
                        {"curl -X "}
                        <span className="k">{"POST"}</span>
                        {" https://api.metigan.io/api/forms \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                        {" \\\n  -H "}
                        <span className="s">{'"Content-Type: application/json"'}</span>
                        {" \\\n  -d "}
                        <span className="s">
                          {'\'{"title": "Join the beta", "fields": [{"id": "email", "type": "email", "label": "Work email", "required": true}]}\''}
                        </span>
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="list">
                {" "}
                <h2>List forms</h2>{" "}
                <div className="ep">
                  <span className="m get">GET</span>https://api.metigan.io<b>/api/forms</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"One page of forms. "}
                      <span className="ic">{"GET /api/forms/{id}"}</span>
                      {" returns one."}
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Query
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">page</span>
                        <span className="pt">integer</span>
                        <p className="pd">Default 1.</p>
                      </div>
                      <div className="param">
                        <span className="pn">limit</span>
                        <span className="pt">integer</span>
                        <p className="pd">Page size.</p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                      </div>{" "}
                      <pre className="code sm">
                        {"curl https://api.metigan.io/api/forms \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="update">
                {" "}
                <h2>Update a form</h2>{" "}
                <div className="ep">
                  <span className="m put">PUT</span>https://api.metigan.io<b>{"/api/forms/{id}"}</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"Send the fields to change. "}
                      <span className="ic">DELETE</span>
                      {" on this path deletes the form."}
                    </p>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                      </div>{" "}
                      <pre className="code sm">
                        {"curl -X "}
                        <span className="k">{"PUT"}</span>
                        {" https://api.metigan.io/api/forms/6b10… \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                        {" \\\n  -H "}
                        <span className="s">{'"Content-Type: application/json"'}</span>
                        {" \\\n  -d "}
                        <span className="s">{'\'{"title": "Join the private beta"}\''}</span>
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="publish">
                {" "}
                <h2>Publish a form</h2>{" "}
                <div className="ep">
                  <span className="m post">POST</span>https://api.metigan.io<b>{"/api/forms/{id}/publish"}</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"Puts the form online at "}
                      <span className="ic">f.metigan.io</span>
                      {". A taken slug answers "}
                      <span className="ic">409 Slug already in use</span>
                      {". "}
                      <span className="ic">DELETE</span>
                      {" on this path unpublishes."}
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Body
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">slug</span>
                        <span className="pt">string</span>
                        <p className="pd">The link’s last part. Made from the title when left out.</p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                      </div>{" "}
                      <pre className="code sm">
                        {"curl -X "}
                        <span className="k">{"POST"}</span>
                        {" https://api.metigan.io/api/forms/6b10…/publish \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                        {" \\\n  -H "}
                        <span className="s">{'"Content-Type: application/json"'}</span>
                        {" \\\n  -d "}
                        <span className="s">{'\'{"slug": "join-the-beta"}\''}</span>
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
                        <span className="w">{'"publishedUrl"'}</span>
                        {": "}
                        <span className="s">{'"https://f.metigan.io/f/join-the-beta"'}</span>
                        {",\n  "}
                        <span className="w">{'"slug"'}</span>
                        {": "}
                        <span className="s">{'"join-the-beta"'}</span>
                        {"\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="analytics">
                {" "}
                <h2>Form analytics</h2>{" "}
                <div className="ep">
                  <span className="m get">GET</span>https://api.metigan.io<b>{"/api/forms/{id}/analytics"}</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      Views, unique visitors, submissions and average completion time.
                    </p>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                      </div>{" "}
                      <pre className="code sm">
                        {"curl https://api.metigan.io/api/forms/6b10…/analytics \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="submit">
                {" "}
                <h2>Submit an answer</h2>{" "}
                <div className="ep">
                  <span className="m post">POST</span>https://api.metigan.io<b>/api/submissions</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"For your own backend. Call it from your server: it needs your API key. Browsers use the public "}
                      <a href="/api/forms-embed#submit-json" className="lk">
                        embed endpoint
                      </a>
                      {" instead. A form that isn’t accepting answers returns "}
                      <span className="ic">403</span>
                      {". Accepted answers run the form’s "}
                      <a href="/forms/actions" className="lk">
                        actions
                      </a>
                      {" a few seconds later, as answers from the hosted page do."}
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
                        <p className="pd">Answers by field id, up to 200 keys.</p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                      </div>{" "}
                      <pre className="code sm">
                        {"curl -X "}
                        <span className="k">{"POST"}</span>
                        {" https://api.metigan.io/api/submissions \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                        {" \\\n  -H "}
                        <span className="s">{'"Content-Type: application/json"'}</span>
                        {" \\\n  -d "}
                        <span className="s">{'\'{"formId": "6b10…", "data": {"email": "ana@client.com"}}\''}</span>
                      </pre>
                    </div>
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">Response</span>
                        <span style={{ flex: "1" }}></span>
                        <span className="sc ok" style={{ height: "18px", padding: "0 6px", marginRight: "6px" }}>
                          201
                        </span>
                      </div>{" "}
                      <pre className="code sm">
                        {"{\n  "}
                        <span className="w">{'"success"'}</span>
                        {": "}
                        <span className="k">{"true"}</span>
                        {",\n  "}
                        <span className="w">{'"message"'}</span>
                        {": "}
                        <span className="s">{'"…"'}</span>
                        {",\n  "}
                        <span className="w">{'"id"'}</span>
                        {": "}
                        <span className="s">{'"6c22…"'}</span>
                        {",\n  "}
                        <span className="w">{'"submissionId"'}</span>
                        {": "}
                        <span className="s">{'"6c22…"'}</span>
                        {",\n  "}
                        <span className="w">{'"formId"'}</span>
                        {": "}
                        <span className="s">{'"6b10…"'}</span>
                        {",\n  "}
                        <span className="w">{'"submittedAt"'}</span>
                        {": "}
                        <span className="s">{'"2026-10-16T09:00:00.000Z"'}</span>
                        {"\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="submissions">
                {" "}
                <h2>List answers</h2>{" "}
                <div className="ep">
                  <span className="m get">GET</span>https://api.metigan.io<b>/api/submissions</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {
                        "Every answer to one form, a page at a time. What ran after each answer (contact, webhook, workflows, notification) is shown on the submission in the dashboard; see "
                      }
                      <a href="/forms/actions#outcome" className="lk">
                        See what ran
                      </a>
                      .
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Query
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">formId</span>
                        <span className="pt">string</span>
                        <span className="req">required</span>
                        <p className="pd">The form.</p>
                      </div>
                      <div className="param">
                        <span className="pn">page</span>
                        <span className="pt">integer</span>
                        <p className="pd">Default 1.</p>
                      </div>
                      <div className="param">
                        <span className="pn">limit</span>
                        <span className="pt">integer</span>
                        <p className="pd">Page size.</p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                      </div>{" "}
                      <pre className="code sm">
                        {"curl https://api.metigan.io/api/submissions?formId=6b10… \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <div className="pager">
                <a href="/api/templates">← Templates</a>
                <a href="/api/forms-embed">Forms embed →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
