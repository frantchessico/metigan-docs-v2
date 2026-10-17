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
              <p className="p">The reply goes from the address that received the message, to its sender only, with the threading headers set.</p>{" "}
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
                      <td>1,000</td>
                      <td>10,000</td>
                      <td>50,000</td>
                      <td>200,000</td>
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
