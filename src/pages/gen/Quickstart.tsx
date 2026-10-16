// Generated from the docs canvas board Quickstart.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./Quickstart.css"

export default function Quickstart() {
  return (
    <div className="pg-Quickstart">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="quickstart" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="lbl" style={{ fontSize: "13px" }}>
                {"Get started "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Quickstart</span>
              </nav>{" "}
              <h1 style={{ margin: "16px 0 0", fontSize: "46px", fontWeight: "500", letterSpacing: "-0.045em" }}>
                <span className="silver">Quickstart</span>
              </h1>{" "}
              <p className="p" style={{ fontSize: "17px", color: "#A6A1B5" }}>
                {"Create an API key, install an SDK and send your first email. You don't need a domain to start: "}
                <span className="ic">onboarding@metigan.io</span>
                {" works on every account."}
              </p>{" "}
              <h2 className="h2" id="key">
                <span className="step">1</span>Create an API key
              </h2>{" "}
              <p className="p">
                {"In the dashboard, open "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Developers → API keys</b>
                {" and create a key. Keys start with "}
                <span className="ic">mtg_live_</span>
                {" and are shown once: keep them on your server, never in the browser."}
              </p>{" "}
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
                <span>A key that only sends is the safest choice for an app that only sends email.</span>
              </div>{" "}
              <pre className="card code" style={{ marginTop: "18px" }}>
                <span className="c">{"# .env"}</span>
                {"\n"}
                <span className="w">{"METIGAN_API_KEY"}</span>
                {"=mtg_live_••••••••••••"}
              </pre>{" "}
              <h2 className="h2" id="install">
                <span className="step">2</span>Install the SDK
              </h2>{" "}
              <p className="p">Pick your language. Prefer no SDK? Call the REST API or send over SMTP.</p>{" "}
              <TabCard k="Quickstart#0" labels={["Node.js", "Go", "Python", "PHP"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  {" "}
                  <div style={{ display: "flex", gap: "4px", padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                    <Tab i={0}>Node.js</Tab>
                    <Tab i={1}>Go</Tab>
                    <Tab i={2}>Python</Tab>
                    <Tab i={3}>PHP</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ alignSelf: "center", marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      <span className="c">{"$"}</span>
                      {" npm i metigan"}
                    </TabBody>
                  </pre>{" "}
                </div>
              </TabCard>{" "}
              <h2 className="h2" id="send">
                <span className="step">3</span>Send your first email
              </h2>{" "}
              <p className="p">
                {"Send from "}
                <span className="ic">onboarding@metigan.io</span>
                {" now, and from your own domain once it's verified."}
              </p>{" "}
              <TabCard k="Quickstart#1" labels={["Node.js", "Go", "Python", "PHP", "cURL"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  {" "}
                  <div style={{ display: "flex", gap: "4px", padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                    <Tab i={0}>Node.js</Tab>
                    <Tab i={1}>Go</Tab>
                    <Tab i={2}>Python</Tab>
                    <Tab i={3}>PHP</Tab>
                    <Tab i={4}>cURL</Tab>
                    <span style={{ flex: "1" }}></span>
                    <span className="lbl mono" style={{ alignSelf: "center", marginRight: "6px" }}>
                      send.ts
                    </span>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      <span className="k">{"import"}</span>
                      {" Metigan "}
                      <span className="k">{"from"}</span> <span className="s">{"'metigan'"}</span>
                      {";\n\n"}
                      <span className="k">{"const"}</span>
                      {" metigan = "}
                      <span className="k">{"new"}</span>
                      {" Metigan({ apiKey: process.env."}
                      <span className="w">{"METIGAN_API_KEY"}</span>
                      {" });\n\n"}
                      <span className="k">{"const"}</span>
                      {" res = "}
                      <span className="k">{"await"}</span>
                      {" metigan.email."}
                      <span className="w">{"sendEmail"}</span>
                      {"({\n  from: "}
                      <span className="s">{"'Acme <onboarding@metigan.io>'"}</span>
                      {",\n  recipients: ["}
                      <span className="s">{"'you@example.com'"}</span>
                      {"],\n  subject: "}
                      <span className="s">{"'Hello from Metigan'"}</span>
                      {",\n  content: "}
                      <span className="s">{"'<p>It works!</p>'"}</span>
                      {",\n});"}
                    </TabBody>
                  </pre>{" "}
                </div>
              </TabCard>{" "}
              <div className="call tip">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7EE6BE"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "2px" }}
                >
                  <path d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                <span>One recipient makes it a transactional email: sent right away, links not tracked. Up to 1,000 recipients per request.</span>
              </div>{" "}
              <h2 className="h2" id="check">
                <span className="step">4</span>Follow the email
              </h2>{" "}
              <p className="p">
                {"The response lists each accepted recipient with its "}
                <span className="ic">emailId</span>. Every email then moves through these statuses, visible in the dashboard and sent to your webhooks:
              </p>{" "}
              <div style={{ marginTop: "16px", display: "flex", flexWrap: "wrap", gap: "8px" }}>
                <span className="chip s-sent">sent</span>
                <span className="chip s-del">delivered</span>
                <span className="chip s-open">opened</span>
                <span className="chip s-bnc">bounced</span>
                <span className="chip s-fail">failed</span>
              </div>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px 14px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                  <span className="chip s-del mono" style={{ height: "22px" }}>
                    200
                  </span>
                  <span className="lbl">Response</span>
                </div>{" "}
                <pre className="code">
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
                  {": [\n    { "}
                  <span className="s">{'"recipient"'}</span>
                  {": "}
                  <span className="s">{'"you@example.com"'}</span>
                  {", "}
                  <span className="s">{'"emailId"'}</span>
                  {": "}
                  <span className="s">{'"afa90b8b-…"'}</span>
                  {" }\n  ],\n  "}
                  <span className="s">{'"failedEmails"'}</span>
                  {": []\n}"}
                </pre>{" "}
              </div>{" "}
              <h2 className="h2" id="next" style={{ gap: "0" }}>
                Next steps
              </h2>{" "}
              <div style={{ marginTop: "18px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
                {" "}
                <a href="/domains" className="card" style={{ padding: "18px 20px" }}>
                  <b style={{ fontWeight: "500" }}>Verify your domain</b>
                  <p style={{ margin: "4px 0 0", fontSize: "13.5px", fontWeight: "300", color: "#958FA6" }}>
                    Send from your own address with SPF, DKIM and DMARC.
                  </p>
                </a>{" "}
                <a href="/webhooks" className="card" style={{ padding: "18px 20px" }}>
                  <b style={{ fontWeight: "500" }}>Receive webhooks</b>
                  <p style={{ margin: "4px 0 0", fontSize: "13.5px", fontWeight: "300", color: "#958FA6" }}>
                    Get delivered, opened and bounced events on your server.
                  </p>
                </a>{" "}
                <a href="/api/send-an-email" className="card" style={{ padding: "18px 20px" }}>
                  <b style={{ fontWeight: "500" }}>Send an email</b>
                  <p style={{ margin: "4px 0 0", fontSize: "13.5px", fontWeight: "300", color: "#958FA6" }}>
                    Every parameter: templates, attachments, tracking.
                  </p>
                </a>{" "}
                <a href="/sending/smtp" className="card" style={{ padding: "18px 20px" }}>
                  <b style={{ fontWeight: "500" }}>SMTP relay</b>
                  <p style={{ margin: "4px 0 0", fontSize: "13.5px", fontWeight: "300", color: "#958FA6" }}>
                    Send from WordPress, Laravel or Django with no code.
                  </p>
                </a>{" "}
              </div>{" "}
              <div
                style={{
                  marginTop: "56px",
                  paddingTop: "22px",
                  borderTop: "1px solid rgba(255,255,255,.07)",
                  display: "flex",
                  justifyContent: "space-between",
                  gap: "16px",
                  fontSize: "13px",
                }}
              >
                {" "}
                <a href="/" style={{ color: "#A9A5B6" }}>
                  ← Introduction
                </a>{" "}
                <span className="lbl">
                  {"Was this page helpful? "}
                  <a href="#" style={{ color: "#D2C0FF", marginLeft: "8px" }}>
                    Yes
                  </a>{" "}
                  <a href="#" style={{ color: "#D2C0FF", marginLeft: "8px" }}>
                    No
                  </a>
                </span>{" "}
                <a href="/authentication" style={{ color: "#A9A5B6" }}>
                  Authentication →
                </a>{" "}
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontSize: "12px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#key" className="toc-a on">
              Create an API key
            </TocA>
            <TocA href="#install" className="toc-a">
              Install the SDK
            </TocA>
            <TocA href="#send" className="toc-a">
              Send your first email
            </TocA>
            <TocA href="#check" className="toc-a">
              Follow the email
            </TocA>
            <TocA href="#next" className="toc-a">
              Next steps
            </TocA>{" "}
            <div
              style={{
                marginTop: "22px",
                paddingTop: "16px",
                borderTop: "1px solid rgba(255,255,255,.06)",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                fontSize: "13px",
                color: "#8D899C",
              }}
            >
              <a href="mailto:support@metigan.io">Contact support</a>
              <a href="https://app.metigan.io">Open the dashboard</a>
            </div>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
