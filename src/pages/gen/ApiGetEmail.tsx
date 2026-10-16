// Generated from the docs canvas board ApiGetEmail.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, Sidebar, Tab, TabBody, TabCard } from "../../components"
import "./ApiGetEmail.css"

export default function ApiGetEmail() {
  return (
    <div className="pg-ApiGetEmail">
      <div className="page">
        {" "}
        <Header section="api" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="api-get" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "1100px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"API reference "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Get an email</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Get an email</span>
              </h1>{" "}
              <div className="ep">
                <span className="m get">GET</span>https://api.metigan.io<b>{"/api/email/{emailId}"}</b>
              </div>{" "}
              <div className="split">
                {" "}
                <div>
                  {" "}
                  <p className="p" style={{ marginTop: "0" }}>
                    Where one email is now: its status, when it was delivered, and how often it was opened and clicked. Needs a full-access key.
                  </p>{" "}
                  <h2 className="h2" style={{ fontSize: "20px" }}>
                    Path
                  </h2>{" "}
                  <div style={{ marginTop: "8px" }}>
                    {" "}
                    <div className="param">
                      <span className="pn">emailId</span>
                      <span className="pt">string</span>
                      <span className="req">required</span>
                      <p className="pd">
                        {"From "}
                        <span className="ic">successfulEmails[].emailId</span>
                        {", or "}
                        <span className="ic">emailId</span>
                        {" on transactional and OTP sends."}
                      </p>
                    </div>{" "}
                  </div>{" "}
                  <h2 className="h2" style={{ fontSize: "20px" }}>
                    Response
                  </h2>{" "}
                  <div style={{ marginTop: "8px" }}>
                    {" "}
                    <div className="param">
                      <span className="pn">status</span>
                      <span className="pt">string</span>
                      <p className="pd">
                        <span className="chip gr">sent</span> <span className="chip ok">delivered</span> <span className="chip vi">opened</span>{" "}
                        <span className="chip bad">bounced</span> <span className="chip bad">failed</span>
                        {" — see "}
                        <a href="/email-statuses" className="lk">
                          Email statuses
                        </a>
                        .
                      </p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">recipient</span>
                      {", "}
                      <span className="pn">subject</span>
                      {", "}
                      <span className="pn">kind</span>
                      <span className="pt">string</span>
                      <p className="pd">Who it went to, its subject, and the kind of send.</p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">queuedAt</span>
                      {", "}
                      <span className="pn">sentAt</span>
                      {", "}
                      <span className="pn">deliveredAt</span>
                      {", "}
                      <span className="pn">firstOpenedAt</span>
                      <span className="pt">string</span>
                      <p className="pd">When each step happened. Steps not reached yet are left out.</p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">openCount</span>
                      {", "}
                      <span className="pn">clickCount</span>
                      <span className="pt">integer</span>
                      <p className="pd">Engagement so far.</p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">bounceReason</span>
                      {", "}
                      <span className="pn">failureReason</span>
                      {", "}
                      <span className="pn">lastError</span>
                      <span className="pt">string</span>
                      <p className="pd">Why it bounced or failed, when it did.</p>
                    </div>{" "}
                    <div className="param">
                      <span className="pn">messageId</span>
                      {", "}
                      <span className="pn">trackingId</span>
                      <span className="pt">string</span>
                      <p className="pd">The email's Message-ID and its tracking id.</p>
                    </div>{" "}
                  </div>{" "}
                  <h2 className="h2" style={{ fontSize: "20px" }}>
                    Errors
                  </h2>{" "}
                  <div className="card" style={{ marginTop: "14px", overflow: "hidden" }}>
                    {" "}
                    <table className="err" style={{ width: "100%", borderCollapse: "collapse" }}>
                      <tbody>
                        <tr>
                          <td style={{ width: "72px" }}>
                            <span className="sc bad">403</span>
                          </td>
                          <td>The key has sending access only.</td>
                        </tr>
                        <tr>
                          <td>
                            <span className="sc amb">404</span>
                          </td>
                          <td>
                            <span className="ic">Email not found</span>. Right after a send, try again in a few seconds.
                          </td>
                        </tr>
                      </tbody>
                    </table>{" "}
                  </div>{" "}
                </div>{" "}
                <div className="stick">
                  {" "}
                  <TabCard k="ApiGetEmail#0" labels={["cURL", "Node.js", "Go"]} initial={0}>
                    <div className="card" style={{ overflow: "hidden" }}>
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
                      <pre className="code sm">
                        <TabBody>
                          {"curl https://api.metigan.io/api/email/<emailId> \\\n  -H "}
                          <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                        </TabBody>
                      </pre>{" "}
                    </div>
                  </TabCard>{" "}
                  <TabCard k="ApiGetEmail#1" labels={["200Response", "404"]} initial={0}>
                    <div className="card" style={{ overflow: "hidden" }}>
                      {" "}
                      <div className="bar">
                        <Tab i={0}>
                          <span className="sc ok" style={{ height: "18px", padding: "0 6px", marginRight: "6px" }}>
                            200
                          </span>
                          Response
                        </Tab>
                        <Tab i={1}>404</Tab>
                      </div>{" "}
                      <pre className="code sm">
                        <TabBody>
                          {"{\n  "}
                          <span className="s">{'"success"'}</span>
                          {": "}
                          <span className="k">{"true"}</span>
                          {",\n  "}
                          <span className="s">{'"data"'}</span>
                          {": {\n    "}
                          <span className="s">{'"emailId"'}</span>
                          {": "}
                          <span className="s">{'"<email id>"'}</span>
                          {",\n    "}
                          <span className="s">{'"status"'}</span>
                          {": "}
                          <span className="s">{'"opened"'}</span>
                          {",\n    "}
                          <span className="s">{'"recipient"'}</span>
                          {": "}
                          <span className="s">{'"ana@client.com"'}</span>
                          {",\n    "}
                          <span className="s">{'"subject"'}</span>
                          {": "}
                          <span className="s">{'"Order #1048 confirmed"'}</span>
                          {",\n    "}
                          <span className="s">{'"queuedAt"'}</span>
                          {": "}
                          <span className="s">{'"2026-10-16T09:00:01Z"'}</span>
                          {",\n    "}
                          <span className="s">{'"deliveredAt"'}</span>
                          {": "}
                          <span className="s">{'"2026-10-16T09:00:03Z"'}</span>
                          {",\n    "}
                          <span className="s">{'"firstOpenedAt"'}</span>
                          {": "}
                          <span className="s">{'"2026-10-16T09:14:40Z"'}</span>
                          {",\n    "}
                          <span className="s">{'"openCount"'}</span>
                          {": "}
                          <span className="v">{"2"}</span>
                          {",\n    "}
                          <span className="s">{'"clickCount"'}</span>
                          {": "}
                          <span className="v">{"1"}</span>
                          {"\n  }\n}"}
                        </TabBody>
                      </pre>{" "}
                    </div>
                  </TabCard>{" "}
                </div>{" "}
              </div>{" "}
              <div className="pager">
                <a href="/api/otp">← Send an OTP</a>
                <a href="/api/contacts">Contacts →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
