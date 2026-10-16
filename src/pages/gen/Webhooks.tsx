// Generated from the docs canvas board Webhooks.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./Webhooks.css"

export default function Webhooks() {
  return (
    <div className="pg-Webhooks">
      <div className="page">
        {" "}
        <Header section="webhooks" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="webhooks" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "780px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="lbl" style={{ fontSize: "13px" }}>
                {"Events "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Webhooks</span>
              </nav>{" "}
              <h1 style={{ margin: "16px 0 0", fontSize: "46px", fontWeight: "500", letterSpacing: "-0.045em" }}>
                <span className="silver">Webhooks</span>
              </h1>{" "}
              <p className="p" style={{ fontSize: "17px", color: "#A6A1B5" }}>
                {"Metigan sends a signed "}
                <span className="ic">POST</span>
                {" to your server when something happens to an email, a contact or an audience — delivered, opened, bounced and more."}
              </p>{" "}
              <h2 className="h2" id="setup">
                Add an endpoint
              </h2>{" "}
              <p className="p">
                {"In the dashboard, open "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Developers → Webhooks</b>, enter an HTTPS URL and choose the events. You get a signing secret
                for that endpoint. Failed deliveries are retried automatically, and every attempt shows in the dashboard.
              </p>{" "}
              <h2 className="h2" id="events">
                Event types
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="ev" style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      <th>Event</th>
                      <th>When</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="evn">email.sent</td>
                      <td>The message was accepted and queued for delivery.</td>
                    </tr>
                    <tr>
                      <td className="evn">email.delivered</td>
                      <td>The receiving mail server accepted the message.</td>
                    </tr>
                    <tr>
                      <td className="evn">email.opened</td>
                      <td>The recipient opened the message (fires on each open).</td>
                    </tr>
                    <tr>
                      <td className="evn">email.clicked</td>
                      <td>The recipient clicked a tracked link (fires on each click).</td>
                    </tr>
                    <tr>
                      <td className="evn">email.bounced</td>
                      <td>The message bounced (hard or soft).</td>
                    </tr>
                    <tr>
                      <td className="evn">email.complained</td>
                      <td>The recipient marked the message as spam.</td>
                    </tr>
                    <tr>
                      <td className="evn">email.unsubscribed</td>
                      <td>The recipient unsubscribed with the one-click link.</td>
                    </tr>
                    <tr>
                      <td className="evn">email.failed</td>
                      <td>The message could not be sent.</td>
                    </tr>
                    <tr>
                      <td className="evn">contact.created</td>
                      <td>A contact was added to an audience.</td>
                    </tr>
                    <tr>
                      <td className="evn">contact.deleted</td>
                      <td>A contact was removed.</td>
                    </tr>
                    <tr>
                      <td className="evn">audience.created · updated · deleted</td>
                      <td>An audience changed.</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h2 className="h2" id="payload">
                Payload
              </h2>{" "}
              <p className="p">Every delivery has the same envelope: the event, the message it belongs to, its data and a timestamp in milliseconds.</p>{" "}
              <TabCard k="Webhooks#0" labels={["email.opened", "email.bounced", "email.clicked"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  {" "}
                  <div style={{ display: "flex", alignItems: "center", gap: "4px", padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                    <Tab i={0}>email.opened</Tab>
                    <Tab i={1}>email.bounced</Tab>
                    <Tab i={2}>email.clicked</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      <span className="k">{"POST"}</span>
                      {" https://yourapp.com/webhooks/metigan\n"}
                      <span className="w">{"X-Webhook-Signature"}</span>
                      {": t=1760522320,v1=5257a869…\n"}
                      <span className="w">{"X-Webhook-Id"}</span>
                      {": <your endpoint id>\n"}
                      <span className="w">{"X-Webhook-Timestamp"}</span>
                      {": 1760522320\n\n{\n  "}
                      <span className="s">{'"event"'}</span>
                      {": "}
                      <span className="s">{'"email.opened"'}</span>
                      {",\n  "}
                      <span className="s">{'"messageId"'}</span>
                      {": "}
                      <span className="s">{'"d7a3746e-e79f-4caf-a911-3957a33541d0"'}</span>
                      {",\n  "}
                      <span className="s">{'"data"'}</span>
                      {": {\n    "}
                      <span className="s">{'"recipient"'}</span>
                      {": "}
                      <span className="s">{'"ana@client.com"'}</span>
                      {",\n    "}
                      <span className="s">{'"subject"'}</span>
                      {": "}
                      <span className="s">{'"Your receipt"'}</span>
                      {",\n    "}
                      <span className="s">{'"status"'}</span>
                      {": "}
                      <span className="s">{'"opened"'}</span>
                      {",\n    "}
                      <span className="s">{'"timestamp"'}</span>
                      {": "}
                      <span className="s">{'"2026-10-15T09:58:40.000Z"'}</span>
                      {",\n    "}
                      <span className="s">{'"metadata"'}</span>
                      {": { "}
                      <span className="s">{'"device"'}</span>
                      {": "}
                      <span className="s">{'"desktop"'}</span>
                      {" }\n  },\n  "}
                      <span className="s">{'"timestamp"'}</span>
                      {": 1760522320000\n}"}
                    </TabBody>
                  </pre>{" "}
                </div>
              </TabCard>{" "}
              <h2 className="h2" id="verify">
                Verify the signature
              </h2>{" "}
              <p className="p">
                <span className="ic">X-Webhook-Signature</span>
                {" is "}
                <span className="ic">{"t=<unix seconds>,v1=<hex>"}</span>
                {", where "}
                <span className="ic">v1</span>
                {" is the HMAC-SHA256 of "}
                <span className="ic">{'"<t>.<raw body>"'}</span>
                {" with your endpoint's secret. Compute it on the raw body, before parsing the JSON."}
              </p>{" "}
              <TabCard k="Webhooks#1" labels={["Node.js", "Go", "Python", "PHP"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  {" "}
                  <div style={{ display: "flex", gap: "4px", padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                    <Tab i={0}>Node.js</Tab>
                    <Tab i={1}>Go</Tab>
                    <Tab i={2}>Python</Tab>
                    <Tab i={3}>PHP</Tab>
                    <span style={{ flex: "1" }}></span>
                    <span className="lbl mono" style={{ alignSelf: "center", marginRight: "6px" }}>
                      verify.ts
                    </span>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      <span className="k">{"import"}</span>
                      {" crypto "}
                      <span className="k">{"from"}</span> <span className="s">{"'node:crypto'"}</span>
                      {";\n\n"}
                      <span className="k">{"export function"}</span> <span className="w">{"verifyMetigan"}</span>
                      {"(rawBody: string, header: string, secret: string) {\n  "}
                      <span className="k">{"const"}</span>
                      {" { t, v1 } = Object.fromEntries(header.split("}
                      <span className="s">{"','"}</span>
                      {").map((p) => p.split("}
                      <span className="s">{"'='"}</span>
                      {")));\n  "}
                      <span className="c">{"// Reject old deliveries to stop replays."}</span>
                      {"\n  "}
                      <span className="k">{"if"}</span>
                      {" (Math.abs(Date.now() / 1000 - Number(t)) > 300) "}
                      <span className="k">{"return"}</span> <span className="k">{"false"}</span>
                      {";\n  "}
                      <span className="k">{"const"}</span>
                      {" expected = crypto.createHmac("}
                      <span className="s">{"'sha256'"}</span>
                      {", secret).update("}
                      <span className="s">{"`${t}.${rawBody}`"}</span>
                      {").digest("}
                      <span className="s">{"'hex'"}</span>
                      {");\n  "}
                      <span className="k">{"return"}</span>
                      {" v1?.length === expected.length && crypto.timingSafeEqual(Buffer.from(v1), Buffer.from(expected));\n}"}
                    </TabBody>
                  </pre>{" "}
                </div>
              </TabCard>{" "}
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
                  {"Answer with a "}
                  <span className="ic">2xx</span>
                  {" quickly and do the work in the background. Opens and clicks fire once per open and click, so the same email can produce several events."}
                </span>
              </div>{" "}
              <div
                style={{
                  marginTop: "56px",
                  paddingTop: "22px",
                  borderTop: "1px solid rgba(255,255,255,.07)",
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "13px",
                  color: "#A9A5B6",
                }}
              >
                <a href="/audiences/forms">← Forms &amp; submissions</a>
                <a href="/email-statuses">Email statuses →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontSize: "12px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#setup" className="toc-a">
              Add an endpoint
            </TocA>
            <TocA href="#events" className="toc-a on">
              Event types
            </TocA>
            <TocA href="#payload" className="toc-a">
              Payload
            </TocA>
            <TocA href="#verify" className="toc-a">
              Verify the signature
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
