// Generated from the docs canvas board Auth.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./Auth.css"

export default function Auth() {
  return (
    <div className="pg-Auth">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="auth" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Get started "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Authentication</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Authentication</span>
              </h1>{" "}
              <p className="lead">
                {"Every request carries an API key in the "}
                <span className="ic">X-API-Key</span>
                {" header. A key belongs to one workspace: what it sends, and the contacts it creates, stay in that workspace."}
              </p>
              <MobileToc
                items={[
                  ["keys", "API keys"],
                  ["access", "Full and sending access"],
                  ["errors", "Errors"],
                  ["limits", "Rate limits"],
                ]}
              />{" "}
              <h2 className="h2" id="keys">
                API keys
              </h2>{" "}
              <p className="p">
                {"Create keys in the dashboard under "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Developers → API keys</b>
                {". A key looks like "}
                <span className="ic">mtg_live_</span>
                {" followed by 40 characters. It is shown once; afterwards the dashboard only shows its first 12 characters. Revoke a key there at any time."}
              </p>{" "}
              <TabCard k="Auth#0" labels={["cURL", "Node.js", "Go", "Python"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  {" "}
                  <div className="bar">
                    <Tab i={0}>cURL</Tab>
                    <Tab i={1}>Node.js</Tab>
                    <Tab i={2}>Go</Tab>
                    <Tab i={3}>Python</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      {"curl https://api.metigan.io/api/audiences \\\n  -H "}
                      <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                    </TabBody>
                  </pre>{" "}
                </div>
              </TabCard>{" "}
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
                <span>Keep keys on your server, in an environment variable. Never ship them in a browser or mobile app.</span>
              </div>{" "}
              <h2 className="h2" id="access">
                Full access and sending access
              </h2>{" "}
              <p className="p">Choose the access when you create the key. A key that only sends is the safest choice for an app that only sends email.</p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "34%" }}>Access</th>
                      <th>What the key can call</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="chip vi">Full access</span>
                      </td>
                      <td>Every route: sending, contacts, audiences, templates, forms and email status.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip gr">Sending access</span>
                      </td>
                      <td>
                        <span className="ic">POST /api/email/send</span>
                        {", "}
                        <span className="ic">POST /api/transactional/send</span>
                        {", "}
                        <span className="ic">POST /api/otp/send</span>
                        {" and "}
                        <span className="ic">POST /api/logs</span>
                        {". Anything else answers "}
                        <span className="ic">403</span>.
                      </td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h2 className="h2" id="errors">
                Errors
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <tbody>
                    <tr>
                      <td style={{ width: "80px", borderTop: "0" }}>
                        <span className="chip amb mono">401</span>
                      </td>
                      <td style={{ borderTop: "0" }}>
                        <span className="ic">{'{"error":"No API key provided"}'}</span>
                        {" — the header is missing or empty."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip bad mono">403</span>
                      </td>
                      <td>
                        <span className="ic">{'{"error":"Invalid API key"}'}</span>
                        {" — the key is unknown, revoked or expired."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip bad mono">403</span>
                      </td>
                      <td>
                        <span className="ic">{'{"error":"This API key only has sending access"}'}</span>
                        {" — a sending-access key called another route."}
                      </td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h2 className="h2" id="limits">
                Rate limits
              </h2>{" "}
              <p className="p">
                {
                  "All the keys of a workspace share one budget of 100 requests per second. Sends have their own budget, shared by every workspace of the same account. Each response carries "
                }
                <span className="ic">X-RateLimit-Limit</span>
                {", "}
                <span className="ic">X-RateLimit-Remaining</span>
                {" and "}
                <span className="ic">X-RateLimit-Reset</span>
                {"; a "}
                <span className="ic">429</span>
                {" adds "}
                <span className="ic">Retry-After</span>.
              </p>{" "}
              <div className="pager">
                <a href="/quickstart">← Quickstart</a>
                <a href="/domains">Domains &amp; senders →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#keys" className="toc-a on">
              API keys
            </TocA>
            <TocA href="#access" className="toc-a">
              Full and sending access
            </TocA>
            <TocA href="#errors" className="toc-a">
              Errors
            </TocA>
            <TocA href="#limits" className="toc-a">
              Rate limits
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
