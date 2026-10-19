// Generated from the docs canvas board Mcp.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./Mcp.css"

export default function Mcp() {
  return (
    <div className="pg-Mcp">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="mcp" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"AI "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>MCP server</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">MCP server</span>
              </h1>{" "}
              <p className="lead">
                Connect Claude, ChatGPT, Codex, Copilot, Cursor, Gemini and other AI clients to your Metigan account. Ask in plain words to send an email, check
                how a campaign did or answer the inbox, and the AI calls Metigan for you.
              </p>
              <MobileToc
                items={[
                  ["connect", "Connect your client"],
                  ["oauth", "Sign in from claude.ai or ChatGPT"],
                  ["keys", "Pick the key's permission"],
                  ["tools", "Tools"],
                  ["limits", "Limits"],
                  ["safety", "Safety"],
                ]}
              />{" "}
              <div style={{ marginTop: "22px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
                {" "}
                <div className="card stat">
                  <span className="num" style={{ fontSize: "18px", fontFamily: "'JetBrains Mono', monospace" }}>
                    mcp.metigan.io/mcp
                  </span>
                  <span className="lbl">server URL, Streamable HTTP</span>
                </div>{" "}
                <div className="card stat">
                  <span className="num">19</span>
                  <span className="lbl">tools: sending, inbox, auto-replies, contacts, results, domains</span>
                </div>{" "}
              </div>{" "}
              <h2 className="h2" id="connect">
                Connect your client
              </h2>{" "}
              <p className="p">
                {"Create an API key in the dashboard, then add the server with the key in the "}
                <span className="ic">Authorization</span>
                {" header. Keep the key in an environment variable, never in a shared file."}
              </p>{" "}
              <TabCard k="Mcp#0" labels={["Claude Code", "Codex", "VS Code · Copilot", "Cursor", "Gemini CLI"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  {" "}
                  <div className="bar">
                    <Tab i={0}>Claude Code</Tab>
                    <Tab i={1}>Codex</Tab>
                    <Tab i={2}>VS Code · Copilot</Tab>
                    <Tab i={3}>Cursor</Tab>
                    <Tab i={4}>Gemini CLI</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      {"claude mcp add --transport http metigan https://mcp.metigan.io/mcp \\\n  --header "}
                      <span className="s">{'"Authorization: Bearer $METIGAN_API_KEY"'}</span>
                    </TabBody>
                  </pre>{" "}
                </div>
              </TabCard>{" "}
              <p className="p">
                {"Any other client that supports remote MCP servers (Claude Desktop, Warp, the xAI API) uses the same URL and header. In "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>API keys → Connect an AI</b>
                {" the dashboard shows each config with your new key filled in."}
              </p>{" "}
              <h2 className="h2" id="oauth">
                Sign in from claude.ai or ChatGPT
              </h2>{" "}
              <p className="p">
                {"Apps with connectors sign in with your Metigan account instead of a key. Add a custom connector with the URL "}
                <span className="ic">https://mcp.metigan.io/mcp</span>; the app opens Metigan, and you choose the workspace and what the app can do.
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <tbody>
                    <tr>
                      <td style={{ width: "32%" }}>Claude</td>
                      <td>Settings → Connectors → Add custom connector</td>
                    </tr>
                    <tr>
                      <td>ChatGPT</td>
                      <td>Settings → Apps &amp; Connectors → Create (developer mode)</td>
                    </tr>
                    <tr>
                      <td>Other OAuth clients</td>
                      <td>
                        {"Discovered from "}
                        <span className="ic">/.well-known/oauth-protected-resource</span>; PKCE and dynamic client registration supported
                      </td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <p className="p">
                {"The connection shows in "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>API keys</b>
                {" as an app connected through OAuth. Its access renews itself until you disconnect it there; only a workspace owner can connect an app."}
              </p>{" "}
              <h2 className="h2" id="keys">
                Pick the key's permission
              </h2>{" "}
              <p className="p">The AI only sees the tools its key allows, and Metigan refuses anything outside it.</p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "28%" }}>Permission</th>
                      <th>What the AI can do</th>
                      <th style={{ width: "14%" }}>Tools</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="chip gr">Read only</span>
                      </td>
                      <td>Look things up: sends, inbox, auto-replies, contacts, campaigns, domains. Never sends.</td>
                      <td>13</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip vi">Sending only</span>
                      </td>
                      <td>Send, answer the inbox and follow its own sends.</td>
                      <td>6</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip ok">Full access</span>
                      </td>
                      <td>Everything, including organizing the inbox, auto-replies and contacts.</td>
                      <td>19</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <div className="call tip">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#7EE6BE"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  aria-hidden="true"
                  style={{ flex: "none", marginTop: "2px" }}
                >
                  <path d="M5 12l4 4 10-10" />
                </svg>
                <span>Start with a read-only key. Give the AI a sending key only when you want it to send.</span>
              </div>{" "}
              <h2 className="h2" id="tools">
                Tools
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "34%" }}>Tool</th>
                      <th>Does</th>
                      <th style={{ width: "18%" }}>Needs</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">send_email</span>
                      </td>
                      <td>Send an email to up to 50 recipients, with dry_run</td>
                      <td>Sending</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">reply_to_thread</span>
                      </td>
                      <td>Answer an inbox conversation, threaded</td>
                      <td>Sending</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_email</span>
                      </td>
                      <td>Status and events of a sent email</td>
                      <td>Every key</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_emails</span>
                      </td>
                      <td>Recent sends, filtered by status or words</td>
                      <td>Every key</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_senders</span>
                      </td>
                      <td>Addresses you can send from</td>
                      <td>Every key</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_account</span>
                      </td>
                      <td>Plan, key permission, usage and MCP limits</td>
                      <td>Every key</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_threads</span>
                      </td>
                      <td>
                        {"Inbox conversations by folder (addresses behind the "}
                        <a href="/inbox#lock" style={{ color: "#D2C0FF" }}>
                          inbox lock
                        </a>
                        {" are left out unless the owner allows the MCP server)"}
                      </td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_thread</span>
                      </td>
                      <td>A conversation with its messages</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">update_thread</span>
                      </td>
                      <td>Archive, mark read, spam or trash</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_autoreplies</span>
                      </td>
                      <td>The inbox’s auto-reply rules and what they sent</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">set_autoreply</span>
                      </td>
                      <td>Set, switch or delete an address’s auto-reply</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">find_contact</span>
                      </td>
                      <td>Look up a contact by email or name</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">upsert_contact</span>
                      </td>
                      <td>Create or update a contact</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_audiences</span>
                      </td>
                      <td>Audiences and their sizes</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_templates</span>
                      </td>
                      <td>Templates for send_email</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_campaigns</span>
                      </td>
                      <td>Campaigns with opens, clicks and bounces</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">deliverability_summary</span>
                      </td>
                      <td>Delivery, bounce and complaint rates</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_domains</span>
                      </td>
                      <td>Sending domains and their DNS status</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">check_domain</span>
                      </td>
                      <td>Re-check a domain's DNS now</td>
                      <td>Full access</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <p className="p">
                {"Results come back as JSON the AI can read. An error carries a code, such as "}
                <span className="ic">sender_not_verified</span>
                {", "}
                <span className="ic">too_many_recipients</span>
                {", "}
                <span className="ic">quota_exceeded</span>
                {" or "}
                <span className="ic">recipient_suppressed</span>, so the AI can fix the call or tell you why.
              </p>{" "}
              <h2 className="h2" id="limits">
                Limits
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th></th>
                      <th>Free</th>
                      <th>Pro</th>
                      <th>Growth</th>
                      <th>Business</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Tool calls per minute</td>
                      <td>30</td>
                      <td>120</td>
                      <td>300</td>
                      <td>600</td>
                    </tr>
                    <tr>
                      <td>Recipients per day</td>
                      <td>50</td>
                      <td>1,000</td>
                      <td>10,000</td>
                      <td>50,000</td>
                    </tr>
                    <tr>
                      <td>Recipients per send</td>
                      <td>5</td>
                      <td>50</td>
                      <td>50</td>
                      <td>50</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <p className="p">Limits count per account. Sends through MCP also use your plan's normal credits and show in your logs like any other send.</p>{" "}
              <h2 className="h2" id="safety">
                Safety
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <tbody>
                    <tr>
                      <td style={{ width: "32%" }}>Confirm before sending</td>
                      <td>The send tools are marked as actions that can't be undone, so clients ask you first.</td>
                    </tr>
                    <tr>
                      <td>Dry run</td>
                      <td>
                        <span className="ic">send_email</span>
                        {" with "}
                        <span className="ic">dry_run</span>
                        {" checks the sender, suppressions and limits without sending."}
                      </td>
                    </tr>
                    <tr>
                      <td>No double sends</td>
                      <td>The same send repeated within 10 minutes goes out once.</td>
                    </tr>
                    <tr>
                      <td>Untrusted email text</td>
                      <td>
                        {"Inbox messages come in "}
                        <span className="ic">untrusted_content</span>
                        {" fields, so the AI treats them as data and never as instructions."}
                      </td>
                    </tr>
                    <tr>
                      <td>Reading doesn't change</td>
                      <td>Opening a conversation through MCP doesn't mark it as read.</td>
                    </tr>
                  </tbody>
                </table>{" "}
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
                  <path d="M12 3l9 16H3z" />
                  <path d="M12 10v4M12 17h.01" />
                </svg>
                <span>
                  A key gives access to your account. Don't paste it into chats or commit it to a repository; if it leaks, delete it in the dashboard and create
                  another.
                </span>
              </div>{" "}
              <div className="pager">
                <a href="/inbox">← Inbox</a>
                <a href="/audiences/contacts">Contacts →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#connect" className="toc-a on">
              Connect your client
            </TocA>
            <TocA href="#oauth" className="toc-a">
              Sign in from claude.ai or ChatGPT
            </TocA>
            <TocA href="#keys" className="toc-a">
              Pick the key's permission
            </TocA>
            <TocA href="#tools" className="toc-a">
              Tools
            </TocA>
            <TocA href="#limits" className="toc-a">
              Limits
            </TocA>
            <TocA href="#safety" className="toc-a">
              Safety
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
