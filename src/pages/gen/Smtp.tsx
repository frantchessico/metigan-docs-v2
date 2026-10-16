// Generated from the docs canvas board Smtp.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./Smtp.css"

export default function Smtp() {
  return (
    <div className="pg-Smtp">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="smtp" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Sending "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>SMTP relay</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">SMTP relay</span>
              </h1>{" "}
              <p className="lead">
                Send through Metigan from anything that speaks SMTP: WordPress, Nodemailer, Django, a CRM or a printer. No SDK and no code changes beyond the
                server settings.
              </p>
              <MobileToc
                items={[
                  ["settings", "Connection settings"],
                  ["example", "Send from your app"],
                  ["headers", "Options as headers"],
                  ["limits", "Limits"],
                ]}
              />{" "}
              <h2 className="h2" id="settings">
                Connection settings
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <tbody>
                    <tr>
                      <td style={{ width: "32%" }}>Host</td>
                      <td>
                        <span className="ic">smtp.metigan.io</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Port</td>
                      <td>
                        <span className="ic">587</span>
                        {" STARTTLS (recommended) · "}
                        <span className="ic">465</span>
                        {" TLS · "}
                        <span className="ic">2587</span>
                        {" STARTTLS, when 587 is blocked"}
                      </td>
                    </tr>
                    <tr>
                      <td>Username</td>
                      <td>
                        <span className="ic">metigan</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Password</td>
                      <td>
                        {"An API key, like "}
                        <span className="ic">mtg_live_…</span>.
                      </td>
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
                <span>Sign-in is offered only after the connection is encrypted, so your key never travels in clear text.</span>
              </div>{" "}
              <h2 className="h2" id="example">
                Send from your app
              </h2>{" "}
              <TabCard k="Smtp#0" labels={["Nodemailer", "Python", "PHPMailer", "swaks"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  {" "}
                  <div className="bar">
                    <Tab i={0}>Nodemailer</Tab>
                    <Tab i={1}>Python</Tab>
                    <Tab i={2}>PHPMailer</Tab>
                    <Tab i={3}>swaks</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      <span className="k">{"import"}</span>
                      {" nodemailer "}
                      <span className="k">{"from"}</span> <span className="s">{"'nodemailer'"}</span>
                      {";\n\n"}
                      <span className="k">{"const"}</span>
                      {" transport = nodemailer."}
                      <span className="w">{"createTransport"}</span>
                      {"({\n  host: "}
                      <span className="s">{"'smtp.metigan.io'"}</span>
                      {",\n  port: "}
                      <span className="v">{"587"}</span>
                      {",\n  auth: { user: "}
                      <span className="s">{"'metigan'"}</span>
                      {", pass: process.env.METIGAN_API_KEY },\n});\n\n"}
                      <span className="k">{"await"}</span>
                      {" transport."}
                      <span className="w">{"sendMail"}</span>
                      {"({\n  from: "}
                      <span className="s">{"'Acme <hello@acme.com>'"}</span>
                      {",\n  to: "}
                      <span className="s">{"'ana@client.com'"}</span>
                      {",\n  subject: "}
                      <span className="s">{"'Welcome to Acme'"}</span>
                      {",\n  html: "}
                      <span className="s">{"'<p>Glad you are here.</p>'"}</span>
                      {",\n});"}
                    </TabBody>
                  </pre>{" "}
                </div>
              </TabCard>{" "}
              <p className="p">
                {"The sender has to be on a "}
                <a href="/domains" className="lk">
                  verified domain
                </a>
                {", or "}
                <span className="ic">onboarding@metigan.io</span>
                {" while you test. Each email gets a status and shows in your logs like any API send."}
              </p>{" "}
              <h2 className="h2" id="headers">
                Options as headers
              </h2>{" "}
              <p className="p">
                {"Choices you'd pass to the API go in "}
                <span className="ic">X-Metigan-*</span>
                {" headers. Metigan reads them and removes them before delivery."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "38%" }}>Header</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">X-Metigan-Type</span>
                      </td>
                      <td>
                        <span className="ic">transactional</span>
                        {" or "}
                        <span className="ic">marketing</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">X-Metigan-Track-Opens</span>
                      </td>
                      <td>
                        <span className="ic">true</span>
                        {" or "}
                        <span className="ic">false</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">X-Metigan-Track-Clicks</span>
                      </td>
                      <td>
                        <span className="ic">true</span>
                        {" or "}
                        <span className="ic">false</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">X-Metigan-Unsubscribe</span>
                      </td>
                      <td>
                        <span className="ic">true</span>
                        {" adds the one-click unsubscribe"}
                      </td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <p className="p">Bcc recipients each get their own copy, so nobody sees the others.</p>{" "}
              <h2 className="h2" id="limits">
                Limits
              </h2>{" "}
              <div style={{ marginTop: "18px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
                {" "}
                <div className="card stat">
                  <span className="num">1,000</span>
                  <span className="lbl">recipients per message</span>
                </div>{" "}
                <div className="card stat">
                  <span className="num">30 MB</span>
                  <span className="lbl">per message, attachments included</span>
                </div>{" "}
              </div>{" "}
              <div className="pager">
                <a href="/sending/attachments">← Attachments</a>
                <a href="/audiences/contacts">Contacts →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#settings" className="toc-a on">
              Connection settings
            </TocA>
            <TocA href="#example" className="toc-a">
              Send from your app
            </TocA>
            <TocA href="#headers" className="toc-a">
              Options as headers
            </TocA>
            <TocA href="#limits" className="toc-a">
              Limits
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
