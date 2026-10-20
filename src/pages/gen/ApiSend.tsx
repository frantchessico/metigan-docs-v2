// Generated from the docs canvas board ApiSend.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, Sidebar, Tab, TabBody, TabCard } from "../../components"
import "./ApiSend.css"

export default function ApiSend() {
  return (
    <div className="pg-ApiSend">
      <div className="page">
        {" "}
        <Header section="api" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="api-send" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 48px 96px", boxSizing: "border-box" }}>
            {" "}
            <nav aria-label="Breadcrumb" className="lbl" style={{ fontSize: "13px" }}>
              {"API reference "}
              <span style={{ margin: "0 6px" }}>/</span>
              {" Email "}
              <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Send an email</span>
            </nav>{" "}
            <h1 style={{ margin: "16px 0 0", fontSize: "42px", fontWeight: "500", letterSpacing: "-0.045em" }}>
              <span className="silver">Send an email</span>
            </h1>{" "}
            <div
              style={{
                marginTop: "16px",
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                height: "44px",
                padding: "0 8px 0 10px",
                borderRadius: "12px",
                background: "#0E0C15",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,.1)",
              }}
            >
              <span className="m m-post" style={{ height: "24px", fontSize: "11px", padding: "0 9px" }}>
                POST
              </span>
              <span className="mono" style={{ fontSize: "14px", color: "#FFFFFF" }}>
                https://api.metigan.io<b style={{ fontWeight: "500", color: "#D2C0FF" }}>/api/email/send</b>
              </span>
              <Copy className="lbl" style={{ marginLeft: "6px", padding: "0 8px" }}>
                Copy
              </Copy>
            </div>{" "}
            <div
              className="split"
              style={{ marginTop: "32px", display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(0, 520px)", gap: "40px", alignItems: "start" }}
            >
              {" "}
              <div>
                {" "}
                <p className="p" style={{ marginTop: "0" }}>
                  {"Sends one email to up to 1,000 recipients from a verified domain or "}
                  <span className="ic">onboarding@metigan.io</span>
                  {". Each recipient gets its own message and "}
                  <span className="ic">emailId</span>. The request is accepted and queued; delivery is reported through statuses and webhooks.
                </p>{" "}
                <h2 className="h2">Headers</h2>{" "}
                <div style={{ marginTop: "8px" }}>
                  {" "}
                  <div className="param">
                    <span className="pn">X-API-Key</span>
                    <span className="pt">string</span>
                    <span className="req">required</span>
                    <p className="pd">
                      Your API key (<span className="ic">mtg_live_…</span>). A key with sending access is enough.
                    </p>
                  </div>{" "}
                  <div className="param">
                    <span className="pn">Content-Type</span>
                    <span className="pt">string</span>
                    <p className="pd">
                      <span className="ic">application/json</span>
                      {", or "}
                      <span className="ic">multipart/form-data</span>
                      {" to upload attachments as files."}
                    </p>
                  </div>{" "}
                </div>{" "}
                <h2 className="h2">Body</h2>{" "}
                <div style={{ marginTop: "8px" }}>
                  {" "}
                  <div className="param">
                    <span className="pn">from</span>
                    <span className="pt">string</span>
                    <span className="req">required</span>
                    <p className="pd">
                      {"Sender as "}
                      <span className="ic">email</span>
                      {" or "}
                      <span className="ic">{"Name <email>"}</span>. Its domain must be verified in the workspace of the API key.
                    </p>
                  </div>{" "}
                  <div className="param">
                    <span className="pn">recipients</span>
                    <span className="pt">string[]</span>
                    <span className="req">required</span>
                    <p className="pd">Up to 1,000 addresses. Each one receives its own copy.</p>
                  </div>{" "}
                  <div className="param">
                    <span className="pn">subject</span>
                    <span className="pt">string</span>
                    <span className="req">required</span>
                    <p className="pd">
                      {"Subject line. Supports "}
                      <span className="ic">{"{{variables}}"}</span>.
                    </p>
                  </div>{" "}
                  <div className="param">
                    <span className="pn">content</span>
                    <span className="pt">string</span>
                    <p className="pd">
                      {"HTML body. Required unless you send "}
                      <span className="ic">templateId</span>.
                    </p>
                  </div>{" "}
                  <div className="param">
                    <span className="pn">text</span>
                    <span className="pt">string</span>
                    <p className="pd">Plain-text version. Built from the HTML when left out.</p>
                  </div>{" "}
                  <div className="param">
                    <span className="pn">type</span>
                    <span className="pt">"transactional" | "marketing"</span>
                    <p className="pd">
                      {
                        "Transactional mail (codes, receipts) goes out right away, without List-Unsubscribe or link tracking, to at most 5 recipients. Left out, one recipient means transactional. A send typed "
                      }
                      <span className="ic">marketing</span>
                      {" is refused with "}
                      <span className="ic">409 list_cleanup_required</span>
                      {" while your audiences still hold addresses that bounced; transactional mail is never held ("}
                      <a href="/audiences/list-health" className="lk" style={{ color: "#D2C0FF" }}>
                        list health
                      </a>
                      ).
                    </p>
                  </div>{" "}
                  <div className="param">
                    <span className="pn">templateId</span>
                    <span className="pt">string</span>
                    <p className="pd">
                      {"A template made in the dashboard. Fill it with "}
                      <span className="ic">variables</span>.
                    </p>
                  </div>{" "}
                  <div className="param">
                    <span className="pn">variables</span>
                    <span className="pt">object</span>
                    <p className="pd">
                      {"Values for "}
                      <span className="ic">{"{{name}}"}</span>
                      {" placeholders in the subject, content or template."}
                    </p>
                  </div>{" "}
                  <div className="param">
                    <span className="pn">cc</span>
                    {", "}
                    <span className="pn">bcc</span>
                    <span className="pt">string[]</span>
                    <p className="pd">Copies; at most 49 addresses between them.</p>
                  </div>{" "}
                  <div className="param">
                    <span className="pn">replyTo</span>
                    <span className="pt">string</span>
                    <p className="pd">Where replies go.</p>
                  </div>{" "}
                  <div className="param">
                    <span className="pn">attachments</span>
                    <span className="pt">object[]</span>
                    <p className="pd">
                      {"Up to 10 files of 7 MB each: "}
                      <span className="ic">filename</span>
                      {", "}
                      <span className="ic">content</span>
                      {" (base64), "}
                      <span className="ic">contentType</span>
                      {", and "}
                      <span className="ic">contentId</span>
                      {" to show an image inline."}
                    </p>
                  </div>{" "}
                  <div className="param">
                    <span className="pn">trackOpens</span>
                    {", "}
                    <span className="pn">trackClicks</span>
                    <span className="pt">boolean</span>
                    <p className="pd">Turn open and click tracking on or off for this send.</p>
                  </div>{" "}
                  <div className="param">
                    <span className="pn">unsubscribe</span>
                    <span className="pt">boolean</span>
                    <p className="pd">Adds the one-click unsubscribe header and link to marketing mail.</p>
                  </div>{" "}
                  <div className="param">
                    <span className="pn">headers</span>
                    <span className="pt">object</span>
                    <p className="pd">Extra email headers.</p>
                  </div>{" "}
                  <div className="param">
                    <span className="pn">idempotencyKey</span>
                    <span className="pt">string</span>
                    <p className="pd">
                      {"Retry safely: the same key sends once, and the first response is replayed for 24 hours. Also accepted as the "}
                      <span className="ic">Idempotency-Key</span>
                      {" header."}
                    </p>
                  </div>{" "}
                </div>{" "}
                <h2 className="h2">Errors</h2>{" "}
                <div className="card" style={{ marginTop: "14px", overflow: "hidden" }}>
                  {" "}
                  <table className="err" style={{ width: "100%", borderCollapse: "collapse" }}>
                    <tbody>
                      <tr>
                        <td style={{ width: "80px", borderTop: "0" }}>
                          <span className="chip amb mono">400</span>
                        </td>
                        <td style={{ borderTop: "0" }}>
                          {"A field is missing or invalid — "}
                          <span className="ic">Missing required fields</span>
                          {", "}
                          <span className="ic">Invalid sender</span>
                          {", "}
                          <span className="ic">Too many recipients</span>
                          {", "}
                          <span className="ic">Too many attachments</span>…
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="chip amb mono">401</span>
                        </td>
                        <td>
                          <span className="ic">No API key provided</span>.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="chip bad mono">403</span>
                        </td>
                        <td>
                          <span className="ic">Invalid API key</span>
                          {", or "}
                          <span className="ic">domain_not_verified</span>: the sender's domain is not verified in this workspace.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="chip amb mono">404</span>
                        </td>
                        <td>
                          <span className="ic">Template not found</span>.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="chip amb mono">409</span>
                        </td>
                        <td>
                          {"A request with the same "}
                          <span className="ic">Idempotency-Key</span>
                          {" is still running, or "}
                          <span className="ic">list_cleanup_required</span>
                          {": a "}
                          <span className="ic">type: "marketing"</span>
                          {" send while contacts that bounced are still in your audiences. Clean the list ("}
                          <a href="/api/list-health#clean" style={{ color: "#D2C0FF" }}>
                            POST /api/v1/list-health/clean
                          </a>
                          {" or "}
                          <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Contacts → List health</b>) and send again.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="chip amb mono">413</span>
                        </td>
                        <td>
                          <span className="ic">Payload too large</span>
                          {" — the body is over 40 MB."}
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="chip bad mono">429</span>
                        </td>
                        <td>
                          <span className="ic">rate_limited</span>, or the monthly or daily email limit was reached.
                        </td>
                      </tr>
                    </tbody>
                  </table>{" "}
                </div>{" "}
                <div className="card" style={{ marginTop: "16px", overflow: "hidden" }}>
                  {" "}
                  <div style={{ display: "flex", alignItems: "center", gap: "4px", padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                    <span className="tab on">
                      <span className="chip amb mono" style={{ height: "18px", padding: "0 6px", marginRight: "6px" }}>
                        409
                      </span>
                      list_cleanup_required
                    </span>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ alignSelf: "center", marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    {"{\n  "}
                    <span className="s">{'"success"'}</span>
                    {": "}
                    <span className="k">{"false"}</span>
                    {",\n  "}
                    <span className="s">{'"code"'}</span>
                    {": "}
                    <span className="s">{'"list_cleanup_required"'}</span>
                    {",\n  "}
                    <span className="s">{'"error"'}</span>
                    {": "}
                    <span className="s">{'"List cleanup required"'}</span>
                    {",\n  "}
                    <span className="s">{'"message"'}</span>
                    {": "}
                    <span className="s">
                      {
                        '"12 contacts in your audiences already bounced. Clean the list (POST /api/v1/list-health/clean or Contacts → List health) before sending marketing email."'
                      }
                    </span>
                    {",\n  "}
                    <span className="s">{'"dirtyContacts"'}</span>
                    {": 12\n}"}
                  </pre>{" "}
                </div>{" "}
              </div>{" "}
              <div className="stick" style={{ position: "sticky", top: "88px", display: "flex", flexDirection: "column", gap: "16px" }}>
                {" "}
                <TabCard k="ApiSend#0" labels={["cURL", "Node.js", "Go", "Python", "PHP"]} initial={0}>
                  <div className="card" style={{ overflow: "hidden" }}>
                    {" "}
                    <div style={{ display: "flex", gap: "4px", padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                      <Tab i={0}>cURL</Tab>
                      <Tab i={1}>Node.js</Tab>
                      <Tab i={2}>Go</Tab>
                      <Tab i={3}>Python</Tab>
                      <Tab i={4}>PHP</Tab>
                      <span style={{ flex: "1" }}></span>
                      <Copy className="lbl" style={{ alignSelf: "center", marginRight: "6px" }}>
                        Copy
                      </Copy>
                    </div>{" "}
                    <pre className="code">
                      <TabBody>
                        {"curl -X "}
                        <span className="k">{"POST"}</span>
                        {" https://api.metigan.io/api/email/send \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                        {" \\\n  -H "}
                        <span className="s">{'"Content-Type: application/json"'}</span>
                        {" \\\n  -d "}
                        <span className="s">
                          {
                            '\'{\n    "from": "Acme <orders@acme.com>",\n    "recipients": ["ana@client.com"],\n    "subject": "Your receipt",\n    "content": "<p>Thanks for your order!</p>",\n    "type": "transactional"\n  }\''
                          }
                        </span>
                      </TabBody>
                    </pre>{" "}
                  </div>
                </TabCard>{" "}
                <TabCard k="ApiSend#1" labels={["200Response", "400", "403", "429"]} initial={0}>
                  <div className="card" style={{ overflow: "hidden" }}>
                    {" "}
                    <div style={{ display: "flex", alignItems: "center", gap: "4px", padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                      <Tab i={0}>
                        <span className="chip ok mono" style={{ height: "18px", padding: "0 6px", marginRight: "6px" }}>
                          200
                        </span>
                        Response
                      </Tab>
                      <Tab i={1}>400</Tab>
                      <Tab i={2}>403</Tab>
                      <Tab i={3}>429</Tab>
                    </div>{" "}
                    <pre className="code">
                      <TabBody>
                        {"{\n  "}
                        <span className="s">{'"success"'}</span>
                        {": "}
                        <span className="k">{"true"}</span>
                        {",\n  "}
                        <span className="s">{'"message"'}</span>
                        {": "}
                        <span className="s">{'"Emails queued for processing"'}</span>
                        {",\n  "}
                        <span className="s">{'"recipientCount"'}</span>
                        {": 1,\n  "}
                        <span className="s">{'"successfulEmails"'}</span>
                        {": [\n    {\n      "}
                        <span className="s">{'"success"'}</span>
                        {": "}
                        <span className="k">{"true"}</span>
                        {",\n      "}
                        <span className="s">{'"recipient"'}</span>
                        {": "}
                        <span className="s">{'"ana@client.com"'}</span>
                        {",\n      "}
                        <span className="s">{'"emailId"'}</span>
                        {": "}
                        <span className="s">{'"afa90b8b-3665-4646-afd9-…"'}</span>
                        {",\n      "}
                        <span className="s">{'"trackingId"'}</span>
                        {": "}
                        <span className="s">{'"a4168101-2a58-408d-aadc-…"'}</span>
                        {"\n    }\n  ],\n  "}
                        <span className="s">{'"failedEmails"'}</span>
                        {": [],\n  "}
                        <span className="s">{'"emailsRemaining"'}</span>
                        {": 2958,\n  "}
                        <span className="s">{'"hasAttachments"'}</span>
                        {": "}
                        <span className="k">{"false"}</span>
                        {",\n  "}
                        <span className="s">{'"attachmentsCount"'}</span>
                        {": 0\n}"}
                      </TabBody>
                    </pre>{" "}
                  </div>
                </TabCard>{" "}
              </div>{" "}
            </div>{" "}
            <div
              style={{
                marginTop: "56px",
                paddingTop: "22px",
                borderTop: "1px solid rgba(255,255,255,.07)",
                display: "flex",
                justifyContent: "space-between",
                fontSize: "13px",
                color: "#A9A5B6",
              }}
            >
              <a href="/api">← Overview</a>
              <a href="/api/transactional">Send a transactional email →</a>
            </div>{" "}
          </main>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
