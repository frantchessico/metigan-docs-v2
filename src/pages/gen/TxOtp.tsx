// Generated from the docs canvas board TxOtp.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./TxOtp.css"

export default function TxOtp() {
  return (
    <div className="pg-TxOtp">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="txotp" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Sending "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Transactional &amp; OTP</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Transactional &amp; OTP</span>
              </h1>{" "}
              <p className="lead">
                {"Two routes made for one person at a time: a receipt or an alert, and a sign-in code. Both send right away and answer with the "}
                <span className="ic">emailId</span>.
              </p>
              <MobileToc
                items={[
                  ["tx", "Transactional email"],
                  ["otp", "One-time codes"],
                  ["limits", "Limits per recipient"],
                ]}
              />{" "}
              <h2 className="h2" id="tx">
                Transactional email
              </h2>{" "}
              <p className="p">
                <span className="ic">POST /api/transactional/send</span>
                {" takes one recipient in "}
                <span className="ic">to</span>
                {". Send HTML in "}
                <span className="ic">content</span>
                {", or a "}
                <span className="ic">templateId</span>
                {" with "}
                <span className="ic">variables</span>. Opens and clicks are tracked unless you turn them off.
              </p>{" "}
              <TabCard k="TxOtp#0" labels={["cURL", "Node.js", "Go"]} initial={0}>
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
                      {" https://api.metigan.io/api/transactional/send \\\n  -H "}
                      <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                      {" \\\n  -H "}
                      <span className="s">{'"Content-Type: application/json"'}</span>
                      {" \\\n  -d "}
                      <span className="s">
                        {
                          '\'{\n    "to": "ana@client.com",\n    "from": "Acme <orders@acme.com>",\n    "subject": "Order #1048 confirmed",\n    "templateId": "<template id>",\n    "variables": { "firstName": "Ana", "order": "1048" }\n  }\''
                        }
                      </span>
                    </TabBody>
                  </pre>{" "}
                </div>
              </TabCard>{" "}
              <h2 className="h2" id="otp">
                One-time codes
              </h2>{" "}
              <p className="p">
                <span className="ic">POST /api/otp/send</span>
                {" sends a verification code with a ready-made email, so you only pass the "}
                <span className="ic">code</span>. It takes a string of up to 32 characters or a whole number.
              </p>{" "}
              <TabCard k="TxOtp#1" labels={["cURL", "Node.js", "Go"]} initial={0}>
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
                      {" https://api.metigan.io/api/otp/send \\\n  -H "}
                      <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                      {" \\\n  -H "}
                      <span className="s">{'"Content-Type: application/json"'}</span>
                      {" \\\n  -d "}
                      <span className="s">
                        {
                          '\'{\n    "to": "ana@client.com",\n    "from": "Acme <security@acme.com>",\n    "code": "482913",\n    "appName": "Acme",\n    "expiresInMinutes": 10,\n    "locale": "en"\n  }\''
                        }
                      </span>
                    </TabBody>
                  </pre>{" "}
                </div>
              </TabCard>{" "}
              <div className="card" style={{ marginTop: "16px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "30%" }}>Field</th>
                      <th>What it does</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">appName</span>
                      </td>
                      <td>
                        {"Your product's name in the email. Default "}
                        <span className="ic">Metigan</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">expiresInMinutes</span>
                      </td>
                      <td>How long the code lasts, 1 to 1,440. Default 10.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">locale</span>
                      </td>
                      <td>
                        <span className="ic">en</span>
                        {", "}
                        <span className="ic">pt</span>
                        {" or "}
                        <span className="ic">es</span>
                        {". Default "}
                        <span className="ic">pt</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">templateId</span>
                      </td>
                      <td>
                        {"Use your own design. "}
                        <span className="ic">{"{{code}}"}</span>
                        {", "}
                        <span className="ic">{"{{appName}}"}</span>
                        {" and "}
                        <span className="ic">{"{{expiresInMinutes}}"}</span>
                        {" are always filled in."}
                      </td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h2 className="h2" id="limits">
                Limits per recipient
              </h2>{" "}
              <p className="p">
                {"To protect people from floods of mail, each address can receive a limited number of these emails every 5 minutes. Past it, the API answers "}
                <span className="ic">429</span>
                {" with "}
                <span className="ic">retryAfterSeconds</span>.
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Plan</th>
                      <th>Transactional / 5 min</th>
                      <th>OTP / 5 min</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Free</td>
                      <td>5</td>
                      <td>3</td>
                    </tr>
                    <tr>
                      <td>Pro</td>
                      <td>10</td>
                      <td>5</td>
                    </tr>
                    <tr>
                      <td>Growth</td>
                      <td>15</td>
                      <td>6</td>
                    </tr>
                    <tr>
                      <td>Business</td>
                      <td>20</td>
                      <td>8</td>
                    </tr>
                  </tbody>
                </table>{" "}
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
                  {"The Node.js and Go SDKs have "}
                  <span className="ic">sendTransactional</span>
                  {" and "}
                  <span className="ic">sendOtp</span>. In other languages, call these routes directly.
                </span>
              </div>{" "}
              <div className="pager">
                <a href="/sending/send-an-email">← Send an email</a>
                <a href="/sending/templates">Templates &amp; variables →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#tx" className="toc-a on">
              Transactional email
            </TocA>
            <TocA href="#otp" className="toc-a">
              One-time codes
            </TocA>
            <TocA href="#limits" className="toc-a">
              Limits per recipient
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
