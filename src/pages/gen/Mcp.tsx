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
                  ["not-yet", "Not available yet"],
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
                  <span className="num">123</span>
                  <span className="lbl">tools: sending, inbox, contacts, campaigns, templates, domains, webhooks, reports</span>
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
                      <td>Look things up: sends, inbox, contacts, campaigns, templates, domains, webhooks and reports. Never sends or changes anything.</td>
                      <td>58</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip vi">Sending only</span>
                      </td>
                      <td>Send, answer the inbox, check a From address and follow its own sends. No campaigns, no forwarding of inbox mail.</td>
                      <td>10</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip ok">Full access</span>
                      </td>
                      <td>Everything: contacts and audiences, campaigns, templates, senders and domains, receiving, webhooks and workflows, list health.</td>
                      <td>123</td>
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
                <span>
                  Start with a read-only key. Give the AI a sending key only when you want it to send. A narrow key also keeps the tool list short, which helps
                  clients that cap or struggle with many tools.
                </span>
              </div>{" "}
              <h2 className="h2" id="tools">
                Tools
              </h2>{" "}
              <p className="p">
                {"The AI only sees the tools its key allows. Any address on a verified domain can send, with no sender registered for it: "}
                <span className="ic">check_sender</span>
                {" tells apart the domain's DNS, the registered sender and whether the address can actually send."}
              </p>{" "}
              <h3 className="h3">
                {"Sending and results "}
                <span className="lbl" style={{ marginLeft: "6px" }}>
                  8
                </span>
              </h3>{" "}
              <div className="card" style={{ marginTop: "12px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "38%" }}>Tool</th>
                      <th>Does</th>
                      <th style={{ width: "18%" }}>Needs</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">send_email</span>
                      </td>
                      <td>Send an email</td>
                      <td>Sending</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">reply_to_thread</span>
                      </td>
                      <td>Reply to a conversation</td>
                      <td>Sending</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_email</span>
                      </td>
                      <td>Get a sent email</td>
                      <td>Every key</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_emails</span>
                      </td>
                      <td>List sent emails</td>
                      <td>Every key</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_send_by_idempotency_key</span>
                      </td>
                      <td>Find a send by idempotency key</td>
                      <td>Every key</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">resend_email</span>
                      </td>
                      <td>Resend an email</td>
                      <td>Sending</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">validate_email_content</span>
                      </td>
                      <td>Validate email content</td>
                      <td>Every key</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_account</span>
                      </td>
                      <td>Get account</td>
                      <td>Every key</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h3 className="h3">
                {"Senders and sending domains "}
                <span className="lbl" style={{ marginLeft: "6px" }}>
                  10
                </span>
              </h3>{" "}
              <div className="card" style={{ marginTop: "12px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "38%" }}>Tool</th>
                      <th>Does</th>
                      <th style={{ width: "18%" }}>Needs</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">list_senders</span>
                      </td>
                      <td>List senders</td>
                      <td>Every key</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">check_sender</span>
                      </td>
                      <td>Check a From address</td>
                      <td>Every key</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">create_sender</span>
                      </td>
                      <td>Register a sender</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">update_sender</span>
                      </td>
                      <td>Rename a sender</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">delete_sender</span>
                      </td>
                      <td>Delete a sender</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_domains</span>
                      </td>
                      <td>List sending domains</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_domain</span>
                      </td>
                      <td>Get a sending domain</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">add_domain</span>
                      </td>
                      <td>Add a sending domain</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">delete_domain</span>
                      </td>
                      <td>Delete a sending domain</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">check_domain</span>
                      </td>
                      <td>Check a domain's DNS</td>
                      <td>Full access</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h3 className="h3">
                {"Receiving and settings "}
                <span className="lbl" style={{ marginLeft: "6px" }}>
                  11
                </span>
              </h3>{" "}
              <div className="card" style={{ marginTop: "12px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "38%" }}>Tool</th>
                      <th>Does</th>
                      <th style={{ width: "18%" }}>Needs</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">list_receiving_addresses</span>
                      </td>
                      <td>List receiving domains and addresses</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">create_inbox_address</span>
                      </td>
                      <td>Create a receiving address</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">delete_inbox_address</span>
                      </td>
                      <td>Delete a receiving address</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">add_receiving_domain</span>
                      </td>
                      <td>Add a receiving domain</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">verify_receiving_domain</span>
                      </td>
                      <td>Check a receiving domain's MX</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">delete_receiving_domain</span>
                      </td>
                      <td>Delete a receiving domain</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">connect_mailbox</span>
                      </td>
                      <td>Connect an existing mailbox</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">test_mailbox_connection</span>
                      </td>
                      <td>Test a connected mailbox</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">check_reply_path</span>
                      </td>
                      <td>Check where replies land</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_mail_settings</span>
                      </td>
                      <td>Get workspace mail settings</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">update_mail_settings</span>
                      </td>
                      <td>Update workspace mail settings</td>
                      <td>Full access</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h3 className="h3">
                {"Inbox "}
                <span className="lbl" style={{ marginLeft: "6px" }}>
                  9
                </span>
              </h3>{" "}
              <div className="card" style={{ marginTop: "12px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "38%" }}>Tool</th>
                      <th>Does</th>
                      <th style={{ width: "18%" }}>Needs</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">list_threads</span>
                      </td>
                      <td>List inbox conversations</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_thread</span>
                      </td>
                      <td>Get a conversation</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">update_thread</span>
                      </td>
                      <td>Organize a conversation</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">forward_message</span>
                      </td>
                      <td>Forward a received message</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_attachments</span>
                      </td>
                      <td>List a conversation's files</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_attachment</span>
                      </td>
                      <td>Download a received file</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_message_headers</span>
                      </td>
                      <td>Get a received message's headers</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_autoreplies</span>
                      </td>
                      <td>Get inbox auto-replies</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">set_autoreply</span>
                      </td>
                      <td>Set an inbox auto-reply</td>
                      <td>Full access</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h3 className="h3">
                {"Contacts, audiences and suppressions "}
                <span className="lbl" style={{ marginLeft: "6px" }}>
                  29
                </span>
              </h3>{" "}
              <div className="card" style={{ marginTop: "12px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "38%" }}>Tool</th>
                      <th>Does</th>
                      <th style={{ width: "18%" }}>Needs</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">find_contact</span>
                      </td>
                      <td>Find a contact</td>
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
                      <td>List audiences</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_audience</span>
                      </td>
                      <td>Get an audience</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">create_audience</span>
                      </td>
                      <td>Create an audience</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">update_audience</span>
                      </td>
                      <td>Rename an audience</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">delete_audience</span>
                      </td>
                      <td>Delete an audience</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_contacts</span>
                      </td>
                      <td>List contacts</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">export_contacts</span>
                      </td>
                      <td>Export contacts (page)</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_contact</span>
                      </td>
                      <td>Get a contact and its consent</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">import_contacts</span>
                      </td>
                      <td>Import contacts</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">add_to_audience</span>
                      </td>
                      <td>Add contacts to an audience</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">remove_from_audience</span>
                      </td>
                      <td>Remove contacts from an audience</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">subscribe_contact</span>
                      </td>
                      <td>Subscribe a contact</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">unsubscribe_contact</span>
                      </td>
                      <td>Unsubscribe a contact</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">set_contact_fields</span>
                      </td>
                      <td>Set contact fields</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_contact_fields</span>
                      </td>
                      <td>List contact fields</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">save_contact_field</span>
                      </td>
                      <td>Create or update a custom field</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">delete_contact_field</span>
                      </td>
                      <td>Delete a custom field</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_tags</span>
                      </td>
                      <td>List contact tags</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">tag_contacts</span>
                      </td>
                      <td>Tag or untag contacts</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">update_tag</span>
                      </td>
                      <td>Update or rename a tag</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">delete_tag</span>
                      </td>
                      <td>Delete a tag</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">find_duplicate_contacts</span>
                      </td>
                      <td>Find duplicate contacts</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">merge_duplicate_contacts</span>
                      </td>
                      <td>Merge duplicate contacts</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_suppressions</span>
                      </td>
                      <td>List suppressed addresses</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_suppression</span>
                      </td>
                      <td>Get a suppression</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">add_suppressions</span>
                      </td>
                      <td>Suppress addresses</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">remove_suppression</span>
                      </td>
                      <td>Remove a suppression</td>
                      <td>Full access</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h3 className="h3" id="list-health">
                {"List health "}
                <span className="lbl" style={{ marginLeft: "6px" }}>
                  6
                </span>
              </h3>{" "}
              <p className="p">
                {"See "}
                <a href="/audiences/list-health" style={{ color: "#D2C0FF" }}>
                  List health
                </a>
                {". The AI only cleans the list, restores or removes contacts when you ask it to: without "}
                <span className="ic">confirm: true</span>
                {
                  " these tools only show what would happen. When a marketing send is held for a cleanup, the AI tells you and asks instead of cleaning on its own."
                }
              </p>{" "}
              <div className="card" style={{ marginTop: "12px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "38%" }}>Tool</th>
                      <th>Does</th>
                      <th style={{ width: "18%" }}>Needs</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">get_list_health</span>
                      </td>
                      <td>Get list health: clean or blocked, contacts that hold sending, removals, sender blocks, refused addresses</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_contact_removals</span>
                      </td>
                      <td>List contact removals, by reason</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_inactive_contacts</span>
                      </td>
                      <td>List inactive contacts (no open or click in N months)</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">clean_list</span>
                      </td>
                      <td>
                        {"Clean the list (with "}
                        <span className="ic">confirm</span>)
                      </td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">restore_contact</span>
                      </td>
                      <td>
                        {"Restore a removed contact (with "}
                        <span className="ic">confirm</span>)
                      </td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">remove_inactive_contacts</span>
                      </td>
                      <td>
                        {"Remove inactive contacts (with "}
                        <span className="ic">confirm</span>)
                      </td>
                      <td>Full access</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h3 className="h3">
                {"Campaigns, A/B tests and scheduled emails "}
                <span className="lbl" style={{ marginLeft: "6px" }}>
                  18
                </span>
              </h3>{" "}
              <div className="card" style={{ marginTop: "12px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "38%" }}>Tool</th>
                      <th>Does</th>
                      <th style={{ width: "18%" }}>Needs</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">list_campaigns</span>
                      </td>
                      <td>List campaigns</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_scheduled_campaigns</span>
                      </td>
                      <td>List scheduled campaigns</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_campaign</span>
                      </td>
                      <td>Get a campaign</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">estimate_campaign_recipients</span>
                      </td>
                      <td>Estimate campaign recipients</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_campaign_recipients</span>
                      </td>
                      <td>Get campaign recipients</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">send_campaign</span>
                      </td>
                      <td>Send a campaign</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">update_scheduled_campaign</span>
                      </td>
                      <td>Edit a scheduled campaign</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">cancel_scheduled_campaign</span>
                      </td>
                      <td>Cancel a scheduled campaign</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">send_campaign_test</span>
                      </td>
                      <td>Send a campaign test</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_ab_tests</span>
                      </td>
                      <td>List A/B tests</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_ab_test</span>
                      </td>
                      <td>Get an A/B test</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">create_ab_test</span>
                      </td>
                      <td>Create an A/B test</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">select_ab_test_winner</span>
                      </td>
                      <td>Select an A/B test winner</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_scheduled_emails</span>
                      </td>
                      <td>List scheduled emails</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_scheduled_email</span>
                      </td>
                      <td>Get a scheduled email</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">schedule_email</span>
                      </td>
                      <td>Schedule an email</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">cancel_scheduled_email</span>
                      </td>
                      <td>Cancel a scheduled email</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">retry_scheduled_email</span>
                      </td>
                      <td>Retry a failed scheduled email</td>
                      <td>Full access</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h3 className="h3">
                {"Templates "}
                <span className="lbl" style={{ marginLeft: "6px" }}>
                  10
                </span>
              </h3>{" "}
              <div className="card" style={{ marginTop: "12px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "38%" }}>Tool</th>
                      <th>Does</th>
                      <th style={{ width: "18%" }}>Needs</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">list_templates</span>
                      </td>
                      <td>List templates</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_template</span>
                      </td>
                      <td>Get a template</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">create_template</span>
                      </td>
                      <td>Create a template</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">update_template</span>
                      </td>
                      <td>Edit a template</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">duplicate_template</span>
                      </td>
                      <td>Duplicate a template</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">delete_template</span>
                      </td>
                      <td>Delete a template</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_template_versions</span>
                      </td>
                      <td>List template versions</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_template_version</span>
                      </td>
                      <td>Get a template version</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">restore_template_version</span>
                      </td>
                      <td>Restore a template version</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">render_template</span>
                      </td>
                      <td>Render a template</td>
                      <td>Read only</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h3 className="h3">
                {"Webhooks and workflows "}
                <span className="lbl" style={{ marginLeft: "6px" }}>
                  15
                </span>
              </h3>{" "}
              <div className="card" style={{ marginTop: "12px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "38%" }}>Tool</th>
                      <th>Does</th>
                      <th style={{ width: "18%" }}>Needs</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">list_webhooks</span>
                      </td>
                      <td>List webhooks</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_webhook_events</span>
                      </td>
                      <td>List webhook events</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_webhook_deliveries</span>
                      </td>
                      <td>Get webhook deliveries</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">create_webhook</span>
                      </td>
                      <td>Create a webhook</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">update_webhook</span>
                      </td>
                      <td>Update a webhook</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">delete_webhook</span>
                      </td>
                      <td>Delete a webhook</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">test_webhook</span>
                      </td>
                      <td>Send a test webhook</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">replay_webhook_delivery</span>
                      </td>
                      <td>Replay a webhook delivery</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">rotate_webhook_secret</span>
                      </td>
                      <td>Rotate a webhook's signing secret</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">list_workflows</span>
                      </td>
                      <td>List workflows</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_workflow</span>
                      </td>
                      <td>Get a workflow</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">create_workflow</span>
                      </td>
                      <td>Create a workflow</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">update_workflow</span>
                      </td>
                      <td>Update a workflow</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">set_workflow_status</span>
                      </td>
                      <td>Turn a workflow on or off</td>
                      <td>Full access</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">delete_workflow</span>
                      </td>
                      <td>Delete a workflow</td>
                      <td>Full access</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h3 className="h3">
                {"Reports and diagnostics "}
                <span className="lbl" style={{ marginLeft: "6px" }}>
                  7
                </span>
              </h3>{" "}
              <div className="card" style={{ marginTop: "12px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "38%" }}>Tool</th>
                      <th>Does</th>
                      <th style={{ width: "18%" }}>Needs</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">deliverability_summary</span>
                      </td>
                      <td>Deliverability summary</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">email_report</span>
                      </td>
                      <td>Report on one sent email</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">get_email_timeline</span>
                      </td>
                      <td>Get a sent email's timeline</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">failure_report</span>
                      </td>
                      <td>Failure report</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">delivery_by_provider</span>
                      </td>
                      <td>Delivery by mailbox provider</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">engagement_report</span>
                      </td>
                      <td>Engagement report</td>
                      <td>Read only</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">export_emails</span>
                      </td>
                      <td>Export sent emails</td>
                      <td>Read only</td>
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
                <span className="ic">recipient_suppressed</span>
                {", a message and a hint, so the AI can fix the call or tell you why. A successful send says it was "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>queued</b>
                {", not delivered: "}
                <span className="ic">get_email</span>
                {" shows delivery, bounces and opens later."}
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
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <tbody>
                    <tr>
                      <td style={{ width: "32%" }}>Campaigns</td>
                      <td>
                        A campaign sent through MCP counts its eligible recipients against the daily limit (not the per-send one). If it doesn't fit, Metigan
                        refuses it and says how many are left today.
                      </td>
                    </tr>
                    <tr>
                      <td>Attachments</td>
                      <td>
                        <span className="ic">send_email</span>
                        {": up to 10 files and 2 MB in total, inline images with "}
                        <span className="ic">content_id</span>. Inbox replies: up to 5 files and 1 MB. Bigger files go through the SDK.
                      </td>
                    </tr>
                    <tr>
                      <td>Imports and exports</td>
                      <td>
                        <span className="ic">import_contacts</span>
                        {" takes up to 500 rows per call; exports come back in pages (100 contacts, or 1,000 sent emails)."}
                      </td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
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
                      <td>Explicit confirmation</td>
                      <td>
                        {
                          "Sending a campaign, cancelling, deleting, merging duplicates, removing a suppression, cleaning the list, restoring or removing contacts, forwarding and rotating a webhook secret need "
                        }
                        <span className="ic">confirm: true</span>. Without it, deletes only report what they would do.
                      </td>
                    </tr>
                    <tr>
                      <td>Campaign estimate</td>
                      <td>
                        <span className="ic">send_campaign</span>
                        {" needs the recipient count from "}
                        <span className="ic">estimate_campaign_recipients</span>
                        {" and is refused if the audience changed. Times need a time zone."}
                      </td>
                    </tr>
                    <tr>
                      <td>List cleanup</td>
                      <td>
                        {"The AI never cleans the list or removes contacts unless you ask. If a marketing send is refused with "}
                        <span className="ic">list_cleanup_required</span>, or a campaign would wait for a cleanup, it tells you and asks.
                      </td>
                    </tr>
                    <tr>
                      <td>Consent</td>
                      <td>Someone who unsubscribed is never re-subscribed silently: it needs an explicit consent note. Complaints can't be re-subscribed.</td>
                    </tr>
                    <tr>
                      <td>Locked and private addresses</td>
                      <td>Addresses behind the inbox lock and private addresses stay hidden, and their mail is never forwarded or exported.</td>
                    </tr>
                    <tr>
                      <td>Dry run</td>
                      <td>
                        <span className="ic">send_email</span>
                        {" with "}
                        <span className="ic">dry_run</span>
                        {" checks the sender, suppressions, limits, template variables, links and attachments without sending."}
                      </td>
                    </tr>
                    <tr>
                      <td>No double sends</td>
                      <td>
                        {"The same send repeated within 10 minutes goes out once. After a timeout, "}
                        <span className="ic">get_send_by_idempotency_key</span>
                        {" tells what happened."}
                      </td>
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
              <h2 className="h2" id="not-yet">
                Not available yet
              </h2>{" "}
              <p className="p">
                These aren't features of Metigan today, so the AI can't do them: notes, assignment, labels and snooze in the inbox; saved reply drafts;
                searching message bodies; forwarding an address to another mailbox; segments; campaign drafts and plain-text or Reply-To per campaign; pausing a
                campaign in progress; tags on single sends; workflow run history.
              </p>{" "}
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
            </TocA>
            <TocA href="#not-yet" className="toc-a">
              Not available yet
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
