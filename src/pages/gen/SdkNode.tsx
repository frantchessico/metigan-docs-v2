// Generated from the docs canvas board SdkNode.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, TocA } from "../../components"
import "./SdkNode.css"

export default function SdkNode() {
  return (
    <div className="pg-SdkNode">
      <div className="page">
        {" "}
        <Header section="sdks" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="sdk-node" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"SDKs "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Node.js</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Node.js</span>
              </h1>{" "}
              <p className="lead">
                {"The "}
                <span className="ic">metigan</span>
                {" package for Node.js 18+ and TypeScript. Every method returns a promise."}
              </p>
              <MobileToc
                items={[
                  ["client", "Create a client"],
                  ["send", "Send an email"],
                  ["quick", "Transactional, OTP and status"],
                  ["contacts", "Contacts and audiences"],
                  ["webhooks", "Verify webhooks"],
                  ["errors", "Handle errors"],
                ]}
              />{" "}
              <div className="card" style={{ marginTop: "24px", padding: "14px 16px", display: "flex", alignItems: "center", gap: "12px" }}>
                <span className="lbl">Install</span>
                <span className="mono" style={{ flex: "1", fontFamily: "'JetBrains Mono', monospace", fontSize: "13.5px", color: "#FFFFFF" }}>
                  npm install metigan
                </span>
                <Copy className="lbl">Copy</Copy>
              </div>{" "}
              <h2 className="h2" id="client">
                Create a client
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">TypeScript</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"import"}</span>
                  {" { Metigan } "}
                  <span className="k">{"from"}</span> <span className="s">{"'metigan'"}</span>
                  {";\n\n"}
                  <span className="k">{"const"}</span>
                  {" metigan = "}
                  <span className="k">{"new"}</span>
                  {" Metigan({\n  apiKey: process.env.METIGAN_API_KEY,\n  webhookSecret: process.env.METIGAN_WEBHOOK_SECRET, "}
                  <span className="c">{"// optional"}</span>
                  {"\n});"}
                </pre>{" "}
              </div>{" "}
              <div className="card" style={{ marginTop: "14px", overflow: "hidden" }}>
                <table className="tbl">
                  <tbody>
                    <tr>
                      <td style={{ width: "34%" }}>
                        <span className="ic">apiKey</span>
                      </td>
                      <td>Your API key. Required.</td>
                    </tr>
                    <tr>
                      <td style={{ width: "34%" }}>
                        <span className="ic">timeout</span>
                      </td>
                      <td>Per request, in milliseconds.</td>
                    </tr>
                    <tr>
                      <td style={{ width: "34%" }}>
                        <span className="ic">retryCount, retryDelay</span>
                      </td>
                      <td>Retries for network errors and 5xx.</td>
                    </tr>
                    <tr>
                      <td style={{ width: "34%" }}>
                        <span className="ic">webhookSecret</span>
                      </td>
                      <td>Used by webhooks.verify.</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <h2 className="h2" id="send">
                Send an email
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">TypeScript</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"const"}</span>
                  {" res = "}
                  <span className="k">{"await"}</span>
                  {" metigan.email.sendEmail({\n  "}
                  <span className="k">{"from"}</span>
                  {": "}
                  <span className="s">{"'Acme <hello@acme.com>'"}</span>
                  {",\n  recipients: ["}
                  <span className="s">{"'ana@client.com'"}</span>
                  {"],\n  subject: "}
                  <span className="s">{"'Welcome to Acme'"}</span>
                  {",\n  content: "}
                  <span className="s">{"'<p>Glad you are here.</p>'"}</span>
                  {",\n});\n\nconsole.log(res.successfulEmails[0].emailId);"}
                </pre>{" "}
              </div>{" "}
              <p className="p">
                {"Everything the API takes works here too. See "}
                <a href="/sending/send-an-email" className="lk">
                  Send an email
                </a>
                .
              </p>{" "}
              <h2 className="h2" id="quick">
                Transactional, OTP and status
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">TypeScript</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"await"}</span>
                  {" metigan.email.sendTransactional({\n  to: "}
                  <span className="s">{"'ana@client.com'"}</span>
                  {", "}
                  <span className="k">{"from"}</span>
                  {": "}
                  <span className="s">{"'Acme <orders@acme.com>'"}</span>
                  {",\n  subject: "}
                  <span className="s">{"'Order #1048 confirmed'"}</span>
                  {", content: "}
                  <span className="s">{"'<p>Thanks!</p>'"}</span>
                  {",\n});\n\n"}
                  <span className="k">{"await"}</span>
                  {" metigan.email.sendOtp({\n  to: "}
                  <span className="s">{"'ana@client.com'"}</span>
                  {", "}
                  <span className="k">{"from"}</span>
                  {": "}
                  <span className="s">{"'Acme <security@acme.com>'"}</span>
                  {",\n  code: "}
                  <span className="s">{"'482913'"}</span>
                  {", appName: "}
                  <span className="s">{"'Acme'"}</span>
                  {", locale: "}
                  <span className="s">{"'en'"}</span>
                  {",\n});\n\n"}
                  <span className="k">{"const"}</span>
                  {" email = "}
                  <span className="k">{"await"}</span>
                  {" metigan.email.getEmailStatus(emailId);"}
                </pre>{" "}
              </div>{" "}
              <h2 className="h2" id="contacts">
                Contacts and audiences
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">TypeScript</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"const"}</span>
                  {" list = "}
                  <span className="k">{"await"}</span>
                  {" metigan.audiences.create({ name: "}
                  <span className="s">{"'Newsletter'"}</span>
                  {" });\n\n"}
                  <span className="k">{"await"}</span>
                  {" metigan.contacts.create({\n  email: "}
                  <span className="s">{"'ana@client.com'"}</span>
                  {", audienceId: list._id, firstName: "}
                  <span className="s">{"'Ana'"}</span>
                  {",\n});\n\n"}
                  <span className="k">{"await"}</span>
                  {" metigan.contacts.bulkImport(rows, list._id);"}
                </pre>{" "}
              </div>{" "}
              <h2 className="h2" id="webhooks">
                Verify webhooks
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">TypeScript</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"app.post("}
                  <span className="s">{"'/webhooks/metigan'"}</span>
                  {", express.raw({ type: "}
                  <span className="s">{"'*/*'"}</span>
                  {" }), "}
                  <span className="k">{"async"}</span>
                  {" (req, res) => {\n  "}
                  <span className="k">{"const"}</span>
                  {" event = "}
                  <span className="k">{"await"}</span>
                  {" metigan.webhooks.verify(req.body, { headers: req.headers });\n  "}
                  <span className="k">{"if"}</span>
                  {" (event.event === "}
                  <span className="s">{"'email.bounced'"}</span>
                  {") { /* … */ }\n  res.sendStatus(200);\n});"}
                </pre>{" "}
              </div>{" "}
              <p className="p">
                {"Pass the raw body, before any JSON parsing; a bad or old signature raises an error. See "}
                <a href="/webhooks" className="lk">
                  Webhooks
                </a>
                .
              </p>{" "}
              <h2 className="h2" id="errors">
                Handle errors
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">TypeScript</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"import"}</span>
                  {" { ApiError } "}
                  <span className="k">{"from"}</span> <span className="s">{"'metigan'"}</span>
                  {";\n\n"}
                  <span className="k">{"try"}</span>
                  {" {\n  "}
                  <span className="k">{"await"}</span>
                  {" metigan.email.sendEmail(options);\n} "}
                  <span className="k">{"catch"}</span>
                  {" (err) {\n  "}
                  <span className="k">{"if"}</span>
                  {" (err instanceof ApiError) console.error(err.status, err.message);\n}"}
                </pre>{" "}
              </div>{" "}
              <div className="pager">
                <a href="/api/forms-embed">← Forms embed</a>
                <a href="/sdks/go">Go →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#client" className="toc-a on">
              Create a client
            </TocA>
            <TocA href="#send" className="toc-a">
              Send an email
            </TocA>
            <TocA href="#quick" className="toc-a">
              Transactional, OTP and status
            </TocA>
            <TocA href="#contacts" className="toc-a">
              Contacts and audiences
            </TocA>
            <TocA href="#webhooks" className="toc-a">
              Verify webhooks
            </TocA>
            <TocA href="#errors" className="toc-a">
              Handle errors
            </TocA>
            <a href="https://github.com/metigan" style={{ display: "block", marginTop: "20px", fontSize: "13px", color: "#D2C0FF" }}>
              Source on GitHub →
            </a>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
