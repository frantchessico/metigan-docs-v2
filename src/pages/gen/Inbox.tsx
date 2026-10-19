// Generated from the docs canvas board Inbox.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, TocA } from "../../components"
import "./Inbox.css"

export default function Inbox() {
  return (
    <div className="pg-Inbox">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="inbox" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Receiving "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Inbox</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Inbox</span>
              </h1>{" "}
              <p className="lead">
                Receive email at addresses of your own, read and answer it in the dashboard or through the API, and get a webhook for every message. Replies to
                what you send can land here too, threaded with the email they answer.
              </p>
              <MobileToc
                items={[
                  ["addresses", "Addresses"],
                  ["domain", "Use your own subdomain"],
                  ["replies", "Capture replies"],
                  ["webhook", "The email.received webhook"],
                  ["api", "Read and answer with the API"],
                  ["reply-from", "Reply from your domain"],
                  ["autoreplies", "Auto-replies"],
                  ["lock", "Inbox lock"],
                  ["spam", "Spam and folders"],
                  ["limits", "Limits"],
                ]}
              />{" "}
              <h2 className="h2" id="addresses">
                Addresses
              </h2>{" "}
              <p className="p">
                {"Every workspace gets its own domain on "}
                <span className="ic">in.metigan.io</span>
                {" with an "}
                <span className="ic">inbox@</span>
                {" address, ready the first time you open the inbox. No DNS needed."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "30%" }}>Kind</th>
                      <th>Looks like</th>
                      <th style={{ width: "22%" }}>DNS</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Workspace domain</td>
                      <td>
                        <span className="ic">inbox@acme-4f2a.in.metigan.io</span>
                      </td>
                      <td>None</td>
                    </tr>
                    <tr>
                      <td>Your subdomain</td>
                      <td>
                        <span className="ic">support@reply.acme.com</span>
                      </td>
                      <td>One MX record</td>
                    </tr>
                    <tr>
                      <td>Reply capture</td>
                      <td>
                        <span className="ic">{"r+<token>@in.metigan.io"}</span>, set as Reply-To for you
                      </td>
                      <td>None</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <p className="p">
                {"Add more addresses on a domain in "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Inbox → Settings</b>
                {" or with "}
                <span className="ic">POST /api/inbound/addresses</span>
                {". A "}
                <span className="ic">+tag</span>
                {" is kept: mail to "}
                <span className="ic">sales+lead42@…</span>
                {" arrives with "}
                <span className="ic">tag: "lead42"</span>.
              </p>{" "}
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
                <span>Catch-all, which accepts mail for any address on a domain, is off by default and available on paid plans.</span>
              </div>{" "}
              <h2 className="h2" id="domain">
                Use your own subdomain
              </h2>{" "}
              <p className="p">Pick a subdomain of a domain you already send from, so your main mailbox keeps working, then point its MX to Metigan.</p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">cURL</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"curl -X POST https://api.metigan.io/api/inbound/domains \\\n  -H "}
                  <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                  {" \\\n  -H "}
                  <span className="s">{'"Content-Type: application/json"'}</span>
                  {" \\\n  -d "}
                  <span className="s">{'\'{"domain": "reply.acme.com"}\''}</span>
                </pre>{" "}
              </div>{" "}
              <div className="card" style={{ marginTop: "14px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "16%" }}>Type</th>
                      <th style={{ width: "34%" }}>Name</th>
                      <th style={{ width: "16%" }}>Priority</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>MX</td>
                      <td>
                        <span className="ic">reply.acme.com</span>
                      </td>
                      <td>10</td>
                      <td>
                        <span className="ic">mx.in.metigan.io</span>
                      </td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <p className="p">
                {"Metigan checks the record every 5 minutes for the first 48 hours, then every hour. The domain turns "}
                <span className="chip ok">active</span>
                {" once every MX points to Metigan. The parent domain has to be verified for sending in the same account."}
              </p>{" "}
              <h2 className="h2" id="replies">
                Capture replies to what you send
              </h2>{" "}
              <p className="p">
                {"Set "}
                <span className="ic">captureReplies</span>
                {" on a send and the reply comes back to your inbox, threaded with the email it answers, with the campaign or transactional send it came from."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">JSON body</span>
                  <span style={{ flex: "1" }}></span>
                  <span className="lbl mono" style={{ marginRight: "6px" }}>
                    POST /api/email/send
                  </span>
                </div>{" "}
                <pre className="code">
                  {"{\n  "}
                  <span className="s">{'"from"'}</span>
                  {": "}
                  <span className="s">{'"Acme <hello@acme.com>"'}</span>
                  {",\n  "}
                  <span className="s">{'"recipients"'}</span>
                  {": ["}
                  <span className="s">{'"ana@client.com"'}</span>
                  {"],\n  "}
                  <span className="s">{'"subject"'}</span>
                  {": "}
                  <span className="s">{'"Your order is on its way"'}</span>
                  {",\n  "}
                  <span className="s">{'"content"'}</span>
                  {": "}
                  <span className="s">{'"<p>Reply to this email with any question.</p>"'}</span>
                  {",\n  "}
                  <span className="s">{'"captureReplies"'}</span>
                  {": "}
                  <span className="k">{"true"}</span>
                  {"\n}"}
                </pre>{" "}
              </div>{" "}
              <p className="p">
                {"To answer a message yourself, pass "}
                <span className="ic">inReplyTo</span>
                {" and "}
                <span className="ic">references</span>
                {" with its "}
                <span className="ic">Message-ID</span>, or use the reply route below, which does it for you.
              </p>{" "}
              <h2 className="h2" id="webhook">
                The email.received webhook
              </h2>{" "}
              <p className="p">
                {"Every message that reaches the inbox fires "}
                <span className="ic">email.received</span>
                {", signed like the "}
                <a href="/webhooks" className="lk">
                  other events
                </a>
                . Spam, trash and delivery reports don't fire it.
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">email.received</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"{\n  "}
                  <span className="s">{'"event"'}</span>
                  {": "}
                  <span className="s">{'"email.received"'}</span>
                  {",\n  "}
                  <span className="s">{'"data"'}</span>
                  {": {\n    "}
                  <span className="s">{'"id"'}</span>
                  {": "}
                  <span className="s">{'"6ad322f1e9f1a007dde7068c"'}</span>
                  {",\n    "}
                  <span className="s">{'"thread_id"'}</span>
                  {": "}
                  <span className="s">{'"6ad322f2e9f1a007dde7068d"'}</span>
                  {",\n    "}
                  <span className="s">{'"from"'}</span>
                  {": { "}
                  <span className="s">{'"address"'}</span>
                  {": "}
                  <span className="s">{'"ana@client.com"'}</span>
                  {", "}
                  <span className="s">{'"name"'}</span>
                  {": "}
                  <span className="s">{'"Ana"'}</span>
                  {" },\n    "}
                  <span className="s">{'"to"'}</span>
                  {": ["}
                  <span className="s">{'"support@reply.acme.com"'}</span>
                  {"],\n    "}
                  <span className="s">{'"subject"'}</span>
                  {": "}
                  <span className="s">{'"Re: Your order is on its way"'}</span>
                  {",\n    "}
                  <span className="s">{'"text"'}</span>
                  {": "}
                  <span className="s">{'"Thanks! Can I change the address?…"'}</span>
                  {",\n    "}
                  <span className="s">{'"reply_text"'}</span>
                  {": "}
                  <span className="s">{'"Thanks! Can I change the address?"'}</span>
                  {",\n    "}
                  <span className="s">{'"kind"'}</span>
                  {": "}
                  <span className="s">{'"human"'}</span>
                  {",\n    "}
                  <span className="s">{'"auth"'}</span>
                  {": { "}
                  <span className="s">{'"spf"'}</span>
                  {": "}
                  <span className="s">{'"pass"'}</span>
                  {", "}
                  <span className="s">{'"dkim"'}</span>
                  {": "}
                  <span className="s">{'"pass"'}</span>
                  {", "}
                  <span className="s">{'"dmarc"'}</span>
                  {": "}
                  <span className="s">{'"pass"'}</span>
                  {" },\n    "}
                  <span className="s">{'"spam"'}</span>
                  {": { "}
                  <span className="s">{'"score"'}</span>
                  {": "}
                  <span className="v">{"0.4"}</span>
                  {" },\n    "}
                  <span className="s">{'"attachments"'}</span>
                  {": [],\n    "}
                  <span className="s">{'"in_reply_to"'}</span>
                  {": { "}
                  <span className="s">{'"email_id"'}</span>
                  {": "}
                  <span className="s">{'"api-e111f118…"'}</span>
                  {", "}
                  <span className="s">{'"link"'}</span>
                  {": "}
                  <span className="s">{'"token"'}</span>
                  {" }\n  }\n}"}
                </pre>{" "}
              </div>{" "}
              <p className="p">
                <span className="ic">reply_text</span>
                {" is the new text without the quoted message. "}
                <span className="ic">kind</span>
                {" is "}
                <span className="ic">human</span>
                {", "}
                <span className="ic">auto_reply</span>
                {" or "}
                <span className="ic">bounce</span>
                {". Attachments come with a download "}
                <span className="ic">url</span>
                {" that needs your API key."}
              </p>{" "}
              <h2 className="h2" id="api">
                Read and answer with the API
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>/api/emails/received</code>Messages, newest first
                </div>{" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>{"/api/emails/received/{id}"}</code>
                  {"One message (also "}
                  <span className="ic">/html</span>
                  {", "}
                  <span className="ic">/raw</span>)
                </div>{" "}
                <div className="route">
                  <span className="m post">POST</span>
                  <code>{"/api/emails/received/{id}/reply"}</code>Answer it, threaded
                </div>{" "}
                <div className="route">
                  <span className="m put">PATCH</span>
                  <code>{"/api/emails/received/{id}"}</code>Archive, read, spam, trash
                </div>{" "}
                <div className="route">
                  <span className="m del">DELETE</span>
                  <code>{"/api/emails/received/{id}"}</code>Delete the conversation
                </div>{" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>/api/v1/inbox/threads</code>Conversations by folder
                </div>{" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>{"/api/v1/inbox/threads/{id}"}</code>A conversation with its messages
                </div>{" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>/api/inbound/addresses</code>Your receiving addresses
                </div>{" "}
              </div>{" "}
              <div className="card" style={{ marginTop: "14px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">Reply</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"curl -X POST https://api.metigan.io/api/emails/received/"}
                  <span className="v">{"6ad322f1e9f1a007dde7068c"}</span>
                  {"/reply \\\n  -H "}
                  <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                  {" \\\n  -H "}
                  <span className="s">{'"Content-Type: application/json"'}</span>
                  {" \\\n  -d "}
                  <span className="s">{'\'{"text": "Sure, send me the new address and I will update it."}\''}</span>
                </pre>{" "}
              </div>{" "}
              <p className="p">
                {"The reply goes to the sender only, with the threading headers set. "}
                <span className="ic">reply.fromSource</span>
                {" says which address it goes out from: the first that applies below."}
              </p>{" "}
              <h2 className="h2" id="reply-from">
                Reply from your own domain
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "22%" }}>fromSource</th>
                      <th>From</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">address</span>
                      </td>
                      <td>
                        {"The address’s "}
                        <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Reply as</b>
                        {" (for example "}
                        <span className="ic">{"Store <hello@store.com>"}</span>
                        {"), set in Receiving → Addresses or with "}
                        <span className="ic">replyFrom</span>. Its domain must be verified for sending.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">receiving</span>
                      </td>
                      <td>
                        {"The address that got the email, when its domain or a parent domain sends: "}
                        <span className="ic">hello@reply.store.com</span>
                        {" works with "}
                        <span className="ic">store.com</span>
                        {" verified."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">forwarded</span>
                      </td>
                      <td>
                        For mail forwarded from your usual mailbox (<span className="ic">hello@store.com</span>
                        {" → "}
                        <span className="ic">hello@store.in.metigan.io</span>), the original recipient when its domain sends.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">original</span>
                      </td>
                      <td>The sender of the Metigan email it answers, with Reply-To on the receiving address.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">shared</span>
                      </td>
                      <td>Metigan’s sender with your workspace name, with Reply-To on the receiving address.</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h3 className="p" id="connect" style={{ fontWeight: "600", color: "#FFFFFF", marginTop: "28px" }}>
                Connect an address you already use
              </h3>{" "}
              <p className="p">
                {"In Receiving → Addresses, "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Connect existing address</b>
                {" takes an address whose mailbox lives elsewhere, such as "}
                <span className="ic">hello@store.com</span>
                {" on Google Workspace, Outlook or cPanel hosting. Metigan reads the domain’s MX, creates the Metigan address it forwards to (replying as "}
                <span className="ic">hello@store.com</span>
                {" when the domain is verified) and shows the forwarding steps for that provider. A test email checks the forward, and the address turns "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Connected</b>
                {" when the first forwarded message arrives. The domain’s MX never changes, so its other mailboxes keep working. API: "}
                <span className="ic">POST /api/v2/inbound/connect</span>
                {" with "}
                <span className="ic">{'{"email"}'}</span>.
              </p>{" "}
              <p className="p">
                {"To answer as "}
                <span className="ic">hello@store.com</span>
                {" without moving its mailbox: in Gmail or Outlook, forward it to a Metigan address, and set that address’s Reply as to "}
                <span className="ic">hello@store.com</span>
                {" (or let "}
                <span className="ic">forwarded</span>
                {" pick it). Customers’ answers come back to the conversation either way."}
              </p>{" "}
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
                  A subdomain is signed with its parent’s DKIM key (<span className="ic">d=store.com</span>
                  {"), which DMARC’s default relaxed alignment accepts, for any send, not only replies. A parent whose DMARC sets "}
                  <span className="ic">adkim=s</span>
                  {" can’t sign for its subdomains: verify the subdomain itself."}
                </span>
              </div>{" "}
              <h2 className="h2" id="autoreplies">
                Auto-replies
              </h2>{" "}
              <p className="p">
                {"An auto-reply answers whoever writes to an address, or to a whole receiving domain, by itself. Set it up in "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Inbox → Receiving → Auto-replies</b>. A rule on an address comes before the rule of its
                domain, and only one rule answers a message.
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "26%" }}>Mode</th>
                      <th>When it answers</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">always</span>
                      </td>
                      <td>Every new conversation: “We got your message and reply within 24 hours.”</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">outside_hours</span>
                      </td>
                      <td>Only outside your weekly opening hours, in your time zone, and on the holidays you list.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">away</span>
                      </td>
                      <td>Between a start and an end date. After the end it stops by itself.</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <p className="p">
                {"The text can use "}
                <span className="ic">{"{{name}}"}</span>
                {", "}
                <span className="ic">{"{{email}}"}</span>
                {", "}
                <span className="ic">{"{{subject}}"}</span>
                {" and "}
                <span className="ic">{"{{workspace}}"}</span>
                {". The answer goes to the sender only, in the same conversation, from the same address as a "}
                <a href="#reply-from" style={{ color: "#D2C0FF" }}>
                  reply
                </a>
                {" (otherwise from Metigan’s sender, with replies back to your inbox). It shows in the conversation with an "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Auto-reply</b>
                {" badge, and the conversation’s details say why one was or wasn’t sent."}
              </p>{" "}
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
                  {
                    "Auto-replies never answer mailing lists and newsletters, other automatic replies, bounces, spam, senders that fail SPF, DKIM or DMARC, noreply addresses or your own domains. Each sender gets at most one auto-reply every 4 days (1 to 30, per rule), and the reply is marked "
                  }
                  <span className="ic">Auto-Submitted: auto-replied</span>
                  {" so other robots don’t answer it."}
                </span>
              </div>{" "}
              <p className="p">
                {
                  "Each auto-reply uses one sending credit. Per account, per day: 50 on Free, 1,000 on Pro, 5,000 on Growth and 20,000 on Business. Free has one rule in "
                }
                <span className="ic">always</span>
                {" mode; outside hours and away start on Pro. With an API key, "}
                <span className="ic">GET /api/v1/inbox/autoreplies</span>
                {" lists the rules and "}
                <span className="ic">{"PUT /api/v1/inbox/autoreplies/{addressOrDomainId}"}</span>
                {" sets one; the MCP server has "}
                <span className="ic">get_autoreplies</span>
                {" and "}
                <span className="ic">set_autoreply</span>.
              </p>{" "}
              <h2 className="h2" id="lock">
                Inbox lock
              </h2>{" "}
              <p className="p">
                {"A 6-digit PIN, or a password, hides the whole inbox or only some addresses (for example "}
                <span className="ic">finance@</span>
                {" and "}
                <span className="ic">hr@</span>
                {") until you unlock it. Turn it on in "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Inbox → Receiving → Lock</b>
                {". It locks again after the minutes you choose without use, when the tab closes, or with "}
                <span className="ic">⌘/Ctrl + L</span>; “Lock now” also locks your other devices.
              </p>{" "}
              <p className="p">
                {
                  "The API enforces it, not just the screen: without an unlock, locked conversations are left out of the list (it shows how many) and opening one answers "
                }
                <span className="ic">423 inbox_locked</span>. After 5 wrong tries each new one waits longer, and after 10 only “Forgot PIN” (a code sent to your
                login email) opens it. Nothing is deleted.
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "30%" }}>Who reads</th>
                      <th>Locked addresses</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>You, in the dashboard</td>
                      <td>After your PIN.</td>
                    </tr>
                    <tr>
                      <td>Other members</td>
                      <td>
                        Your lock is yours. The owner can lock addresses for the whole team (Growth and Business): each member opens them with their own PIN.
                      </td>
                    </tr>
                    <tr>
                      <td>MCP server</td>
                      <td>
                        {"Not read by default: "}
                        <span className="ic">list_threads</span>
                        {" returns "}
                        <span className="ic">locked.count</span>
                        {" and asks you to unlock in the dashboard. The owner can allow it."}
                      </td>
                    </tr>
                    <tr>
                      <td>API keys</td>
                      <td>Not affected by default, so integrations keep working. The owner can hide locked addresses from them too.</td>
                    </tr>
                    <tr>
                      <td>Webhooks, auto-replies</td>
                      <td>Not affected.</td>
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
                <span>
                  The lock protects against whoever uses your open dashboard, screen sharing and other members. It is not encryption: messages are stored as
                  before, because spam filtering, threads and auto-replies need to read them.
                </span>
              </div>{" "}
              <h2 className="h2" id="spam">
                Spam and folders
              </h2>{" "}
              <p className="p">
                {"Each message is scored for spam and checked for SPF, DKIM and DMARC. A score from 6 (adjustable in settings) to 15 goes to "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Spam</b>
                {" without a webhook; above 15, or with a virus, the message is refused before it arrives. Conversations move between "}
                <span className="ic">inbox</span>
                {", "}
                <span className="ic">archived</span>
                {", "}
                <span className="ic">spam</span>
                {" and "}
                <span className="ic">trash</span>; “Not spam” also trusts the sender from then on.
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
                      <td>Received per month</td>
                      <td>500</td>
                      <td>5,000</td>
                      <td>20,000</td>
                      <td>50,000</td>
                    </tr>
                    <tr>
                      <td>Storage (messages and attachments)</td>
                      <td>100 MB</td>
                      <td>1 GB</td>
                      <td>3 GB</td>
                      <td>15 GB</td>
                    </tr>
                    <tr>
                      <td>Own subdomains</td>
                      <td>0</td>
                      <td>1</td>
                      <td>3</td>
                      <td>10</td>
                    </tr>
                    <tr>
                      <td>Addresses</td>
                      <td>3</td>
                      <td>25</td>
                      <td>Unlimited</td>
                      <td>Unlimited</td>
                    </tr>
                    <tr>
                      <td>Max message size</td>
                      <td>10 MB</td>
                      <td>25 MB</td>
                      <td>40 MB</td>
                      <td>40 MB</td>
                    </tr>
                    <tr>
                      <td>Kept for</td>
                      <td>3 days</td>
                      <td>7 days</td>
                      <td>30 days</td>
                      <td>90 days</td>
                    </tr>
                    <tr>
                      <td>Catch-all</td>
                      <td>No</td>
                      <td>Yes</td>
                      <td>Yes</td>
                      <td>Yes</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <p className="p">
                Limits count per account, across its workspaces. Past the monthly limit mail is still accepted up to 120%, so no reply is lost while you
                upgrade.
              </p>{" "}
              <div className="pager">
                <a href="/sending/smtp">← SMTP relay</a>
                <a href="/mcp">MCP server →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#addresses" className="toc-a on">
              Addresses
            </TocA>
            <TocA href="#domain" className="toc-a">
              Use your own subdomain
            </TocA>
            <TocA href="#replies" className="toc-a">
              Capture replies
            </TocA>
            <TocA href="#webhook" className="toc-a">
              The email.received webhook
            </TocA>
            <TocA href="#api" className="toc-a">
              Read and answer with the API
            </TocA>
            <TocA href="#reply-from" className="toc-a">
              Reply from your domain
            </TocA>
            <TocA href="#autoreplies" className="toc-a">
              Auto-replies
            </TocA>
            <TocA href="#lock" className="toc-a">
              Inbox lock
            </TocA>
            <TocA href="#spam" className="toc-a">
              Spam and folders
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
