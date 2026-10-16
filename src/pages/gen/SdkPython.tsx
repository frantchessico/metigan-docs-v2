// Generated from the docs canvas board SdkPython.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, TocA } from "../../components"
import "./SdkPython.css"

export default function SdkPython() {
  return (
    <div className="pg-SdkPython">
      <div className="page">
        {" "}
        <Header section="sdks" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="sdk-python" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"SDKs "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Python</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Python</span>
              </h1>{" "}
              <p className="lead">
                {"The "}
                <span className="ic">metigan</span>
                {" package for Python 3. Methods return plain dictionaries."}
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
                  pip install metigan
                </span>
                <Copy className="lbl">Copy</Copy>
              </div>{" "}
              <h2 className="h2" id="client">
                Create a client
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">Python</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"import"}</span>
                  {" os\n"}
                  <span className="k">{"from"}</span>
                  {" metigan "}
                  <span className="k">{"import"}</span>
                  {" MetiganClient\n\nclient = MetiganClient(\n    api_key=os.environ["}
                  <span className="s">{'"METIGAN_API_KEY"'}</span>
                  {"],\n    webhook_secret=os.environ.get("}
                  <span className="s">{'"METIGAN_WEBHOOK_SECRET"'}</span>
                  {"),\n)"}
                </pre>{" "}
              </div>{" "}
              <div className="card" style={{ marginTop: "14px", overflow: "hidden" }}>
                <table className="tbl">
                  <tbody>
                    <tr>
                      <td style={{ width: "34%" }}>
                        <span className="ic">api_key</span>
                      </td>
                      <td>Your API key. Required.</td>
                    </tr>
                    <tr>
                      <td style={{ width: "34%" }}>
                        <span className="ic">timeout</span>
                      </td>
                      <td>Seconds per request. Default 30.</td>
                    </tr>
                    <tr>
                      <td style={{ width: "34%" }}>
                        <span className="ic">retry_count, retry_delay</span>
                      </td>
                      <td>Default 3 retries, 2 seconds apart.</td>
                    </tr>
                    <tr>
                      <td style={{ width: "34%" }}>
                        <span className="ic">webhook_secret</span>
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
                  <span className="tab on">Python</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"res = client.email.send_email(\n    from_address="}
                  <span className="s">{'"Acme <hello@acme.com>"'}</span>
                  {",\n    recipients=["}
                  <span className="s">{'"ana@client.com"'}</span>
                  {"],\n    subject="}
                  <span className="s">{'"Welcome to Acme"'}</span>
                  {",\n    content="}
                  <span className="s">{'"<p>Glad you are here.</p>"'}</span>
                  {",\n)"}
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
                  {"Not in this SDK yet. Call "}
                  <a href="/api/transactional" className="lk">
                    /api/transactional/send
                  </a>
                  {", "}
                  <a href="/api/otp" className="lk">
                    /api/otp/send
                  </a>
                  {" and "}
                  <a href="/api/get-an-email" className="lk">
                    {"/api/email/{id}"}
                  </a>
                  {" directly with your key."}
                </span>
              </div>{" "}
              <h2 className="h2" id="contacts">
                Contacts and audiences
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">Python</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"audience = client.audiences.create(name="}
                  <span className="s">{'"Newsletter"'}</span>
                  {")\n\nclient.contacts.create(\n    email="}
                  <span className="s">{'"ana@client.com"'}</span>
                  {",\n    audience_id=audience["}
                  <span className="s">{'"_id"'}</span>
                  {"],\n    first_name="}
                  <span className="s">{'"Ana"'}</span>
                  {",\n)"}
                </pre>{" "}
              </div>{" "}
              <h2 className="h2" id="webhooks">
                Verify webhooks
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">Python</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"@app.post("}
                  <span className="s">{'"/webhooks/metigan"'}</span>
                  {")\n"}
                  <span className="k">{"def"}</span>
                  {" metigan_webhook():\n    event = client.webhooks.verify(request.get_data(), headers=request.headers)\n    "}
                  <span className="k">{"return"}</span> <span className="s">{'""'}</span>
                  {", 200"}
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
                  <span className="tab on">Python</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"from"}</span>
                  {" metigan.errors "}
                  <span className="k">{"import"}</span>
                  {" ApiError\n\n"}
                  <span className="k">{"try"}</span>
                  {":\n    client.email.send_email(...)\n"}
                  <span className="k">{"except"}</span>
                  {" ApiError "}
                  <span className="k">{"as"}</span>
                  {" err:\n    print(err.status_code, err)"}
                </pre>{" "}
              </div>{" "}
              <div className="pager">
                <a href="/sdks/go">← Go</a>
                <a href="/sdks/php">PHP →</a>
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
