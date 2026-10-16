// Generated from the docs canvas board SdkGo.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, TocA } from "../../components"
import "./SdkGo.css"

export default function SdkGo() {
  return (
    <div className="pg-SdkGo">
      <div className="page">
        {" "}
        <Header section="sdks" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="sdk-go" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"SDKs "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Go</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Go</span>
              </h1>{" "}
              <p className="lead">
                {"The "}
                <span className="ic">github.com/metigan/go</span>
                {" module. Every call takes a "}
                <span className="ic">context.Context</span>
                {" and returns typed results."}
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
                  go get github.com/metigan/go@latest
                </span>
                <Copy className="lbl">Copy</Copy>
              </div>{" "}
              <h2 className="h2" id="client">
                Create a client
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">Go</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"import"}</span> <span className="s">{'"github.com/metigan/go"'}</span>
                  {"\n\nclient, "}
                  <span className="k">{"err"}</span>
                  {" := metigan.NewClient(metigan.Config{\n\tAPIKey:        os.Getenv("}
                  <span className="s">{'"METIGAN_API_KEY"'}</span>
                  {"),\n\tWebhookSecret: os.Getenv("}
                  <span className="s">{'"METIGAN_WEBHOOK_SECRET"'}</span>
                  {"), "}
                  <span className="c">{"// optional"}</span>
                  {"\n})"}
                </pre>{" "}
              </div>{" "}
              <div className="card" style={{ marginTop: "14px", overflow: "hidden" }}>
                <table className="tbl">
                  <tbody>
                    <tr>
                      <td style={{ width: "34%" }}>
                        <span className="ic">APIKey</span>
                      </td>
                      <td>Your API key. Required.</td>
                    </tr>
                    <tr>
                      <td style={{ width: "34%" }}>
                        <span className="ic">BaseURL</span>
                      </td>
                      <td>Another API address. Defaults to METIGAN_API_URL.</td>
                    </tr>
                    <tr>
                      <td style={{ width: "34%" }}>
                        <span className="ic">Timeout</span>
                      </td>
                      <td>Per attempt. Default 30s.</td>
                    </tr>
                    <tr>
                      <td style={{ width: "34%" }}>
                        <span className="ic">WebhookSecret</span>
                      </td>
                      <td>Used by Webhooks().Verify.</td>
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
                  <span className="tab on">Go</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"res, "}
                  <span className="k">{"err"}</span>
                  {" := client.Email().SendEmail("}
                  <span className="k">{"ctx"}</span>
                  {", metigan.EmailOptions{\n\tFrom:       "}
                  <span className="s">{'"Acme <hello@acme.com>"'}</span>
                  {",\n\tRecipients: []string{"}
                  <span className="s">{'"ana@client.com"'}</span>
                  {"},\n\tSubject:    "}
                  <span className="s">{'"Welcome to Acme"'}</span>
                  {",\n\tContent:    "}
                  <span className="s">{'"<p>Glad you are here.</p>"'}</span>
                  {",\n})"}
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
                  <span className="tab on">Go</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"client.Email().SendTransactional("}
                  <span className="k">{"ctx"}</span>
                  {", metigan.TransactionalOptions{\n\tTo: "}
                  <span className="s">{'"ana@client.com"'}</span>
                  {", From: "}
                  <span className="s">{'"Acme <orders@acme.com>"'}</span>
                  {",\n\tSubject: "}
                  <span className="s">{'"Order #1048 confirmed"'}</span>
                  {", Content: "}
                  <span className="s">{'"<p>Thanks!</p>"'}</span>
                  {",\n})\n\nclient.Email().SendOTP("}
                  <span className="k">{"ctx"}</span>
                  {", metigan.OTPOptions{\n\tTo: "}
                  <span className="s">{'"ana@client.com"'}</span>
                  {", From: "}
                  <span className="s">{'"Acme <security@acme.com>"'}</span>
                  {",\n\tCode: "}
                  <span className="s">{'"482913"'}</span>
                  {", AppName: "}
                  <span className="s">{'"Acme"'}</span>
                  {", Locale: "}
                  <span className="s">{'"en"'}</span>
                  {",\n})\n\nstatus, "}
                  <span className="k">{"err"}</span>
                  {" := client.Email().Get("}
                  <span className="k">{"ctx"}</span>
                  {", emailID)"}
                </pre>{" "}
              </div>{" "}
              <h2 className="h2" id="contacts">
                Contacts and audiences
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">Go</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"list, "}
                  <span className="k">{"err"}</span>
                  {" := client.Audiences().Create("}
                  <span className="k">{"ctx"}</span>
                  {", metigan.CreateAudienceOptions{Name: "}
                  <span className="s">{'"Newsletter"'}</span>
                  {"})\n\nclient.Contacts().Create("}
                  <span className="k">{"ctx"}</span>
                  {", metigan.CreateContactOptions{\n\tEmail: "}
                  <span className="s">{'"ana@client.com"'}</span>
                  {", AudienceID: list.ID, FirstName: "}
                  <span className="s">{'"Ana"'}</span>
                  {",\n})"}
                </pre>{" "}
              </div>{" "}
              <h2 className="h2" id="webhooks">
                Verify webhooks
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">Go</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"func"}</span>
                  {" handle(w http.ResponseWriter, r *http.Request) {\n\tbody, _ := io.ReadAll(r.Body)\n\tevent, "}
                  <span className="k">{"err"}</span>
                  {" := client.Webhooks().Verify(body, r.Header)\n\t"}
                  <span className="k">{"if"}</span> <span className="k">{"err"}</span>
                  {" != "}
                  <span className="k">{"nil"}</span>
                  {" { http.Error(w, "}
                  <span className="s">{'"bad signature"'}</span>
                  {", 400); "}
                  <span className="k">{"return"}</span>
                  {" }\n\tlog.Println(event.Event)\n}"}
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
                  <span className="tab on">Go</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"var"}</span>
                  {" apiErr *metigan.APIError\n"}
                  <span className="k">{"if"}</span> <span className="k">{"errors"}</span>
                  {".As("}
                  <span className="k">{"err"}</span>
                  {", &apiErr) {\n\tlog.Println(apiErr.StatusCode, apiErr.Code, apiErr.Message)\n}"}
                </pre>{" "}
              </div>{" "}
              <div className="pager">
                <a href="/sdks/node">← Node.js</a>
                <a href="/sdks/python">Python →</a>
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
