// Generated from the docs canvas board ApiOtp.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, Sidebar, Tab, TabBody, TabCard } from "../../components"
import "./ApiOtp.css"

export default function ApiOtp() {
  return (
    <div className="pg-ApiOtp">
      <div className="page">
        {" "}
        <Header section="api" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="api-otp" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "1100px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"API reference "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Send an OTP</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Send an OTP</span>
              </h1>{" "}
              <div className="ep">
                <span className="m post">POST</span>https://api.metigan.io<b>/api/otp/send</b>
              </div>{" "}
              <div className="split">
                {" "}
                <div>
                  {" "}
                  <p className="p" style={{ marginTop: "0" }}>
                    Sends a sign-in or verification code in a ready-made email, in English, Portuguese or Spanish. You make the code; Metigan delivers it.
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
                      <p className="pd">The sender, on a verified domain.</p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">code</span>
                      <span className="pt">string | integer</span>
                      <span className="req">required</span>
                      <p className="pd">Up to 32 printable characters, or a whole number.</p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">appName</span>
                      <span className="pt">string</span>
                      <p className="pd">
                        {"Your product's name in the email. Default "}
                        <span className="ic">Metigan</span>.
                      </p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">expiresInMinutes</span>
                      <span className="pt">integer</span>
                      <p className="pd">1 to 1,440. Default 10.</p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">locale</span>
                      <span className="pt">"en" | "pt" | "es"</span>
                      <p className="pd">
                        {"Language of the email. Default "}
                        <span className="ic">pt</span>.
                      </p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">subject</span>
                      <span className="pt">string</span>
                      <p className="pd">Replaces the default subject.</p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">templateId</span>
                      <span className="pt">string</span>
                      <p className="pd">
                        {"Your own design. "}
                        <span className="ic">{"{{code}}"}</span>
                        {", "}
                        <span className="ic">{"{{appName}}"}</span>
                        {" and "}
                        <span className="ic">{"{{expiresInMinutes}}"}</span>
                        {" are filled in for you."}
                      </p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">replyTo</span>
                      {", "}
                      <span className="pn">idempotencyKey</span>
                      <span className="pt">string</span>
                      <p className="pd">As in the other send routes.</p>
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
                            <span className="ic">OTP code is required</span>
                            {", "}
                            <span className="ic">Invalid OTP code format</span>
                            {", "}
                            <span className="ic">Invalid recipient email</span>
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
                            <span className="sc bad">429</span>
                          </td>
                          <td>
                            <span className="ic">Too many OTP requests</span>: 3 to 8 codes per recipient every 5 minutes, by plan
                          </td>
                        </tr>
                      </tbody>
                    </table>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="stick">
                  {" "}
                  <TabCard k="ApiOtp#0" labels={["cURL", "Node.js", "Go"]} initial={0}>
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
                          {" https://api.metigan.io/api/otp/send \\\n  -H "}
                          <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                          {" \\\n  -H "}
                          <span className="s">{'"Content-Type: application/json"'}</span>
                          {" \\\n  -d "}
                          <span className="s">
                            {
                              '\'{\n    "to": "ana@client.com",\n    "from": "Acme <security@acme.com>",\n    "code": "482913",\n    "appName": "Acme",\n    "locale": "en"\n  }\''
                            }
                          </span>
                        </TabBody>
                      </pre>{" "}
                    </div>
                  </TabCard>{" "}
                  <div className="card" style={{ overflow: "hidden" }}>
                    {" "}
                    <div className="bar">
                      <span className="tab on">
                        <span className="sc bad" style={{ height: "18px", padding: "0 6px", marginRight: "6px" }}>
                          429
                        </span>
                        Too many codes
                      </span>
                    </div>{" "}
                    <pre className="code sm">
                      {"{\n  "}
                      <span className="s">{'"error"'}</span>
                      {": "}
                      <span className="s">{'"Too many OTP requests"'}</span>
                      {",\n  "}
                      <span className="s">{'"code"'}</span>
                      {": "}
                      <span className="s">{'"recipient_rate_limited"'}</span>
                      {",\n  "}
                      <span className="s">{'"message"'}</span>
                      {": "}
                      <span className="s">{'"Limit of 3 OTPs per recipient\n    per 5 minutes exceeded."'}</span>
                      {",\n  "}
                      <span className="s">{'"retryAfterSeconds"'}</span>
                      {": "}
                      <span className="v">{"300"}</span>
                      {"\n}"}
                    </pre>{" "}
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <div className="pager">
                <a href="/api/transactional">← Send a transactional email</a>
                <a href="/api/get-an-email">Get an email →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
