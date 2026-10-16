// Generated from the docs canvas board SendGuide.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./SendGuide.css"

export default function SendGuide() {
  return (
    <div className="pg-SendGuide">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="send" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Sending "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Send an email</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Send an email</span>
              </h1>{" "}
              <p className="lead">
                {"One request sends to up to 1,000 people. Each recipient gets a separate copy, with its own "}
                <span className="ic">emailId</span>
                {" and status."}
              </p>
              <MobileToc
                items={[
                  ["basic", "The basics"],
                  ["type", "Transactional or marketing"],
                  ["copies", "Copies and replies"],
                  ["tracking", "Tracking"],
                  ["retry", "Retry safely"],
                  ["response", "The response"],
                ]}
              />{" "}
              <h2 className="h2" id="basic">
                The basics
              </h2>{" "}
              <TabCard k="SendGuide#0" labels={["Node.js", "Go", "Python", "PHP", "cURL"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  {" "}
                  <div className="bar">
                    <Tab i={0}>Node.js</Tab>
                    <Tab i={1}>Go</Tab>
                    <Tab i={2}>Python</Tab>
                    <Tab i={3}>PHP</Tab>
                    <Tab i={4}>cURL</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      <span className="k">{"await"}</span>
                      {" metigan.email."}
                      <span className="w">{"sendEmail"}</span>
                      {"({\n  from: "}
                      <span className="s">{"'Acme <news@acme.com>'"}</span>
                      {",\n  recipients: ["}
                      <span className="s">{"'ana@client.com'"}</span>
                      {", "}
                      <span className="s">{"'joao@store.co'"}</span>
                      {"],\n  subject: "}
                      <span className="s">{"'What is new this month'"}</span>
                      {",\n  content: "}
                      <span className="s">{"'<h1>Hello</h1><p>…</p>'"}</span>
                      {",\n  replyTo: "}
                      <span className="s">{"'team@acme.com'"}</span>
                      {",\n});"}
                    </TabBody>
                  </pre>{" "}
                </div>
              </TabCard>{" "}
              <h2 className="h2" id="type">
                Transactional or marketing
              </h2>{" "}
              <p className="p">
                {"Tell Metigan what kind of email it is with "}
                <span className="ic">type</span>. It changes how the email is sent.
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "26%" }}>type</th>
                      <th>Use it for</th>
                      <th style={{ width: "26%" }}>Recipients</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">transactional</span>
                      </td>
                      <td>Receipts, password resets, alerts. Sent right away, links not tracked by default, no List-Unsubscribe.</td>
                      <td>Up to 5</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">marketing</span>
                      </td>
                      <td>
                        {"Newsletters and announcements. Tracked, with the one-click unsubscribe when you turn on "}
                        <span className="ic">unsubscribe</span>.
                      </td>
                      <td>Up to 1,000</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <p className="p">
                {"Leave "}
                <span className="ic">type</span>
                {" out and one recipient is treated as transactional, more than one as marketing."}
              </p>{" "}
              <h2 className="h2" id="copies">
                Copies and replies
              </h2>{" "}
              <p className="p">
                <span className="ic">cc</span>
                {" and "}
                <span className="ic">bcc</span>
                {" take up to 49 addresses between them. "}
                <span className="ic">replyTo</span>
                {" sets where replies go when the sender is a no-reply address."}
              </p>{" "}
              <h2 className="h2" id="tracking">
                Tracking
              </h2>{" "}
              <p className="p">
                {"Opens and clicks are counted as engagement, on top of each email's status. Turn them off for one send with "}
                <span className="ic">trackOpens: false</span>
                {" or "}
                <span className="ic">trackClicks: false</span>.
              </p>{" "}
              <h2 className="h2" id="retry">
                Retry safely
              </h2>{" "}
              <p className="p">
                {"Send the same "}
                <span className="ic">idempotencyKey</span>
                {" (or "}
                <span className="ic">Idempotency-Key</span>
                {" header) when you retry. The email goes out once and the first response is replayed for 24 hours, marked with "}
                <span className="ic">Idempotent-Replayed: true</span>.
              </p>{" "}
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
                <span>
                  {"Use an id from your side, like "}
                  <span className="ic">order-1048-receipt</span>, so a timeout never sends a receipt twice.
                </span>
              </div>{" "}
              <h2 className="h2" id="response">
                The response
              </h2>{" "}
              <p className="p">
                <span className="ic">successfulEmails</span>
                {" has one entry per accepted recipient; "}
                <span className="ic">failedEmails</span>
                {" lists the ones refused, with the reason. Follow each email by its "}
                <span className="ic">emailId</span>
                {" in "}
                <a href="/email-statuses" style={{ color: "#D2C0FF" }}>
                  Email statuses
                </a>
                {" or on your "}
                <a href="/webhooks" style={{ color: "#D2C0FF" }}>
                  webhooks
                </a>
                .
              </p>{" "}
              <div className="pager">
                <a href="/sdks">← SDKs</a>
                <a href="/sending/transactional-and-otp">Transactional &amp; OTP →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#basic" className="toc-a on">
              The basics
            </TocA>
            <TocA href="#type" className="toc-a">
              Transactional or marketing
            </TocA>
            <TocA href="#copies" className="toc-a">
              Copies and replies
            </TocA>
            <TocA href="#tracking" className="toc-a">
              Tracking
            </TocA>
            <TocA href="#retry" className="toc-a">
              Retry safely
            </TocA>
            <TocA href="#response" className="toc-a">
              The response
            </TocA>{" "}
            <a href="/api/send-an-email" style={{ display: "block", marginTop: "20px", fontSize: "13px", color: "#D2C0FF" }}>
              API reference →
            </a>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
