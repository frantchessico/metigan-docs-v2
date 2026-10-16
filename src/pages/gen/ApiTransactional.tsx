// Generated from the docs canvas board ApiTransactional.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, Sidebar, Tab, TabBody, TabCard } from "../../components"
import "./ApiTransactional.css"

export default function ApiTransactional() {
  return (
    <div className="pg-ApiTransactional">
      <div className="page">
        {" "}
        <Header section="api" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="api-tx" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "1100px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"API reference "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Send a transactional email</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Send a transactional email</span>
              </h1>{" "}
              <div className="ep">
                <span className="m post">POST</span>https://api.metigan.io<b>/api/transactional/send</b>
              </div>{" "}
              <div className="split">
                {" "}
                <div>
                  {" "}
                  <p className="p" style={{ marginTop: "0" }}>
                    {"One email to one person, sent right away: receipts, password resets, alerts. Send HTML in "}
                    <span className="ic">content</span>
                    {" or a "}
                    <span className="ic">templateId</span>. Works with a sending-access key.
                  </p>{" "}
                  <h2 className="h2" style={{ fontSize: "20px" }}>
                    Body
                  </h2>{" "}
                  <div style={{ marginTop: "8px" }}>
                    {" "}
                    <div className="param">
                      <span className="pn">to</span>
                      <span className="pt">string</span>
                      <span className="req">required</span>
                      <p className="pd">
                        {"The recipient. "}
                        <span className="ic">email</span>
                        {" works too."}
                      </p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">from</span>
                      <span className="pt">string</span>
                      <span className="req">required</span>
                      <p className="pd">
                        <span className="ic">email</span>
                        {" or "}
                        <span className="ic">{"Name <email>"}</span>, on a verified domain.
                      </p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">subject</span>
                      <span className="pt">string</span>
                      <p className="pd">Required unless the template has one.</p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">content</span>
                      <span className="pt">string</span>
                      <p className="pd">
                        {"HTML. "}
                        <span className="ic">html</span>
                        {" works too. Required unless you send "}
                        <span className="ic">templateId</span>.
                      </p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">text</span>
                      <span className="pt">string</span>
                      <p className="pd">Plain-text part. Made from the HTML when left out.</p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">templateId</span>
                      <span className="pt">string</span>
                      <p className="pd">
                        {"A dashboard template, filled with "}
                        <span className="ic">variables</span>.
                      </p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">variables</span>
                      <span className="pt">object</span>
                      <p className="pd">
                        {"Values for "}
                        <span className="ic">{"{{name}}"}</span>
                        {" in the subject and HTML."}
                      </p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">replyTo</span>
                      <span className="pt">string</span>
                      <p className="pd">Where replies go.</p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">trackOpens</span>
                      {", "}
                      <span className="pn">trackClicks</span>
                      <span className="pt">boolean</span>
                      <p className="pd">Count opens and clicks for this email.</p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">headers</span>
                      <span className="pt">object</span>
                      <p className="pd">
                        {"Extra headers. Names must start with "}
                        <span className="ic">X-</span>.
                      </p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">idempotencyKey</span>
                      <span className="pt">string</span>
                      <p className="pd">
                        {"Send once even if you retry. Also the "}
                        <span className="ic">Idempotency-Key</span>
                        {" header."}
                      </p>
                    </div>{" "}
                  </div>{" "}
                  <h2 className="h2" style={{ fontSize: "20px" }}>
                    Errors
                  </h2>{" "}
                  <div className="card" style={{ marginTop: "14px", overflow: "hidden" }}>
                    {" "}
                    <table className="err" style={{ width: "100%", borderCollapse: "collapse" }}>
                      <tbody>
                        <tr>
                          <td style={{ width: "72px" }}>
                            <span className="sc amb">400</span>
                          </td>
                          <td>
                            <span className="ic">Invalid recipient email</span>
                            {", "}
                            <span className="ic">Invalid sender email</span>
                            {", "}
                            <span className="ic">Email subject is required</span>
                            {", "}
                            <span className="ic">Email content is required</span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <span className="sc bad">403</span>
                          </td>
                          <td>
                            <span className="ic">domain_not_verified</span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <span className="sc amb">404</span>
                          </td>
                          <td>
                            <span className="ic">Template not found</span>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            <span className="sc bad">429</span>
                          </td>
                          <td>
                            <span className="ic">recipient_rate_limited</span>: 5 to 20 emails per recipient every 5 minutes, by plan
                          </td>
                        </tr>
                      </tbody>
                    </table>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="stick">
                  {" "}
                  <TabCard k="ApiTransactional#0" labels={["cURL", "Node.js", "Go"]} initial={0}>
                    <div className="card" style={{ overflow: "hidden" }}>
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
                      <pre className="code sm">
                        <TabBody>
                          {"curl -X "}
                          <span className="k">{"POST"}</span>
                          {" https://api.metigan.io/api/transactional/send \\\n  -H "}
                          <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                          {" \\\n  -H "}
                          <span className="s">{'"Content-Type: application/json"'}</span>
                          {" \\\n  -d "}
                          <span className="s">
                            {
                              '\'{\n    "to": "ana@client.com",\n    "from": "Acme <orders@acme.com>",\n    "subject": "Order #1048 confirmed",\n    "content": "<p>Thanks, {{name}}!</p>",\n    "variables": { "name": "Ana" }\n  }\''
                            }
                          </span>
                        </TabBody>
                      </pre>{" "}
                    </div>
                  </TabCard>{" "}
                  <TabCard k="ApiTransactional#1" labels={["200Response", "429"]} initial={0}>
                    <div className="card" style={{ overflow: "hidden" }}>
                      {" "}
                      <div className="bar">
                        <Tab i={0}>
                          <span className="sc ok" style={{ height: "18px", padding: "0 6px", marginRight: "6px" }}>
                            200
                          </span>
                          Response
                        </Tab>
                        <Tab i={1}>429</Tab>
                      </div>{" "}
                      <pre className="code sm">
                        <TabBody>
                          {"{\n  "}
                          <span className="s">{'"success"'}</span>
                          {": "}
                          <span className="k">{"true"}</span>
                          {",\n  "}
                          <span className="s">{'"queued"'}</span>
                          {": "}
                          <span className="k">{"true"}</span>
                          {",\n  "}
                          <span className="s">{'"status"'}</span>
                          {": "}
                          <span className="s">{'"queued"'}</span>
                          {",\n  "}
                          <span className="s">{'"emailId"'}</span>
                          {": "}
                          <span className="s">{'"tx-…"'}</span>
                          {",\n  "}
                          <span className="s">{'"trackingId"'}</span>
                          {": "}
                          <span className="s">{'"tx-…"'}</span>
                          {"\n}"}
                        </TabBody>
                      </pre>{" "}
                    </div>
                  </TabCard>{" "}
                </div>{" "}
              </div>{" "}
              <div className="pager">
                <a href="/api/send-an-email">← Send an email</a>
                <a href="/api/otp">Send an OTP →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
