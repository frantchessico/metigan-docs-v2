// Generated from the docs canvas board SdkNest.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, TocA } from "../../components"
import "./SdkNest.css"

export default function SdkNest() {
  return (
    <div className="pg-SdkNest">
      <div className="page">
        {" "}
        <Header section="sdks" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="sdk-nest" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"SDKs "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>NestJS</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">NestJS</span>
              </h1>{" "}
              <p className="lead">
                {"A NestJS module. Import it once and inject "}
                <span className="ic">MetiganService</span>
                {" wherever you need it."}
              </p>
              <MobileToc
                items={[
                  ["client", "Create a client"],
                  ["send", "Send an email"],
                  ["quick", "Transactional, OTP and status"],
                  ["contacts", "Contacts and audiences"],
                ]}
              />{" "}
              <div className="card" style={{ marginTop: "24px", padding: "14px 16px", display: "flex", alignItems: "center", gap: "12px" }}>
                <span className="lbl">Install</span>
                <span className="mono" style={{ flex: "1", fontFamily: "'JetBrains Mono', monospace", fontSize: "13.5px", color: "#FFFFFF" }}>
                  npm install @metigan/nestjs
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
                  {" { MetiganModule } "}
                  <span className="k">{"from"}</span> <span className="s">{"'@metigan/nestjs'"}</span>
                  {";\n\n@Module({\n  imports: [\n    MetiganModule.forRoot({ apiKey: process.env.METIGAN_API_KEY }),\n  ],\n})\n"}
                  <span className="k">{"export"}</span> <span className="k">{"class"}</span>
                  {" AppModule {}"}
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
                        <span className="ic">timeout, retryCount, retryDelay</span>
                      </td>
                      <td>Request behaviour.</td>
                    </tr>
                    <tr>
                      <td style={{ width: "34%" }}>
                        <span className="ic">webhookSecret</span>
                      </td>
                      <td>Used by webhooks.verify.</td>
                    </tr>
                    <tr>
                      <td style={{ width: "34%" }}>
                        <span className="ic">forRootAsync</span>
                      </td>
                      <td>Load the options from ConfigService.</td>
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
                  {"@Injectable()\n"}
                  <span className="k">{"export"}</span> <span className="k">{"class"}</span>
                  {" WelcomeService {\n  "}
                  <span className="k">{"constructor"}</span>
                  {"("}
                  <span className="k">{"private"}</span> <span className="k">{"readonly"}</span>
                  {" metigan: MetiganService) {}\n\n  send(email: string) {\n    "}
                  <span className="k">{"return"}</span>
                  {" this.metigan.email.sendEmail({\n      "}
                  <span className="k">{"from"}</span>
                  {": "}
                  <span className="s">{"'Acme <hello@acme.com>'"}</span>
                  {",\n      recipients: [email],\n      subject: "}
                  <span className="s">{"'Welcome to Acme'"}</span>
                  {",\n      content: "}
                  <span className="s">{"'<p>Glad you are here.</p>'"}</span>
                  {",\n    });\n  }\n}"}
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
                  <span className="tab on">TypeScript</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"await"}</span>
                  {" this.metigan.contacts.create({\n  email: "}
                  <span className="s">{"'ana@client.com'"}</span>
                  {",\n  audienceId: "}
                  <span className="s">{"'<audience id>'"}</span>
                  {",\n  firstName: "}
                  <span className="s">{"'Ana'"}</span>
                  {",\n});"}
                </pre>{" "}
              </div>{" "}
              <div className="pager">
                <a href="/sdks/php">← PHP</a>
                <a href="/sdks/angular">Angular →</a>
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
            <a href="https://github.com/metigan" style={{ display: "block", marginTop: "20px", fontSize: "13px", color: "#D2C0FF" }}>
              Source on GitHub →
            </a>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
