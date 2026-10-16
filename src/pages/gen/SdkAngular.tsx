// Generated from the docs canvas board SdkAngular.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, TocA } from "../../components"
import "./SdkAngular.css"

export default function SdkAngular() {
  return (
    <div className="pg-SdkAngular">
      <div className="page">
        {" "}
        <Header section="sdks" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="sdk-angular" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"SDKs "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Angular</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Angular</span>
              </h1>{" "}
              <p className="lead">An Angular module with services that return Observables.</p>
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
                  npm install @metigan/angular
                </span>
                <Copy className="lbl">Copy</Copy>
              </div>{" "}
              <div className="call warn">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#FCD34D"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "2px" }}
                >
                  <path d="M12 9v4M12 17h.01" />
                  <path d="M10.3 3.9L2.4 18a2 2 0 001.7 3h15.8a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z" />
                </svg>
                <span>
                  Code in the browser can be read by anyone. Use a key with sending access only, or keep the key on your server and call Metigan from there.
                </span>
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
                  <span className="k">{"from"}</span> <span className="s">{"'@metigan/angular'"}</span>
                  {";\n\n@NgModule({\n  imports: [\n    MetiganModule.forRoot({ apiKey: environment.metiganApiKey }),\n  ],\n})\n"}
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
                  <span className="k">{"constructor"}</span>
                  {"("}
                  <span className="k">{"private"}</span>
                  {" metigan: MetiganService) {}\n\nsend() {\n  this.metigan.email.sendEmail({\n    "}
                  <span className="k">{"from"}</span>
                  {": "}
                  <span className="s">{"'Acme <hello@acme.com>'"}</span>
                  {",\n    recipients: ["}
                  <span className="s">{"'ana@client.com'"}</span>
                  {"],\n    subject: "}
                  <span className="s">{"'Welcome to Acme'"}</span>
                  {",\n    content: "}
                  <span className="s">{"'<p>Glad you are here.</p>'"}</span>
                  {",\n  }).subscribe(res => console.log(res));\n}"}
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
                  {"this.metigan.contacts.create({\n  email: "}
                  <span className="s">{"'ana@client.com'"}</span>
                  {",\n  audienceId: "}
                  <span className="s">{"'<audience id>'"}</span>
                  {",\n}).subscribe();"}
                </pre>{" "}
              </div>{" "}
              <div className="pager">
                <a href="/sdks/nestjs">← NestJS</a>
                <a href="/quickstart">Quickstart →</a>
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
