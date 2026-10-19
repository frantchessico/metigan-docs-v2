// Generated from the docs canvas board Supabase.dc.html by convert.py. Edit the canvas, then regenerate.
import { Header, MobileToc, Sidebar, TocA } from "../../components"
import "./Supabase.css"

export default function Supabase() {
  return (
    <div className="pg-Supabase">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="supabase" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Audiences "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Import from Supabase</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Import from Supabase</span>
              </h1>{" "}
              <p className="lead">
                If your app signs users in with Supabase Auth, connect it to Metigan: import your users into an audience, keep it up to date with every sign-up
                and sign-in, and send Supabase’s Auth emails from your own domain, by SMTP or through the Send Email Hook.
              </p>
              <MobileToc
                items={[
                  ["connect", "Connect Supabase"],
                  ["import", "Import users"],
                  ["sync", "Keep the audience in sync"],
                  ["returns", "Who came back"],
                  ["smtp", "Auth emails by SMTP"],
                  ["hook", "Send Email Hook"],
                ]}
              />{" "}
              <div style={{ marginTop: "22px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px" }}>
                {" "}
                <div className="card stat">
                  <span className="num">1</span>
                  <span className="lbl">Secret key, stored encrypted</span>
                </div>{" "}
                <div className="card stat">
                  <span className="num">1</span>
                  <span className="lbl">SQL trigger keeps it in sync</span>
                </div>{" "}
                <div className="card stat">
                  <span className="num">2</span>
                  <span className="lbl">ways to send Auth emails</span>
                </div>{" "}
              </div>{" "}
              <h2 className="h2" id="connect">
                Connect Supabase
              </h2>{" "}
              <p className="p">
                {"In the dashboard, open "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Integrations → Supabase → Connect with Supabase</b>. Supabase asks you to authorize Metigan
                for your organization; then you pick the project. That’s it: no keys, SQL or secrets to copy. When you turn on sync or Auth emails, Metigan sets
                them up in the project itself, and disconnecting takes them off again.
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "30%" }}>Metigan asks for</th>
                      <th>To</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Projects · read</td>
                      <td>List your projects so you can pick one.</td>
                    </tr>
                    <tr>
                      <td>Database · write</td>
                      <td>
                        {"Read "}
                        <span className="ic">auth.users</span>
                        {" and install (or remove) the sync trigger. Metigan runs nothing else."}
                      </td>
                    </tr>
                    <tr>
                      <td>Auth · write</td>
                      <td>Turn on the Send Email Hook or the custom SMTP, when you ask for them.</td>
                    </tr>
                  </tbody>
                </table>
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
                  The authorization is stored encrypted and refreshed automatically. You can revoke it anytime in Supabase, under your organization’s authorized
                  apps. Only the workspace owner can connect, switch the project or disconnect.
                </span>
              </div>{" "}
              <h3 className="h3">With a secret key instead</h3>{" "}
              <p className="p">
                {"For a self-hosted project, or if you prefer not to authorize the organization, choose "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Use a secret key</b>: paste the project URL (
                <span className="ic">https://abcd.supabase.co</span>) and a secret key created just for Metigan (<span className="ic">sb_secret_…</span>
                {") from "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Project Settings → API Keys</b>. In this mode you run the sync SQL and paste the hook secret
                yourself.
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
                  <path d="M12 3 2 21h20L12 3Z" />
                  <path d="M12 10v4M12 17h.01" />
                </svg>
                <span>
                  {"A secret key bypasses Row Level Security. Metigan stores it encrypted and only reads Auth users with it. The legacy "}
                  <span className="ic">service_role</span>
                  {" key works too; publishable and "}
                  <span className="ic">anon</span>
                  {" keys are refused."}
                </span>
              </div>{" "}
              <h2 className="h2" id="import">
                Import users
              </h2>{" "}
              <p className="p">
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Import users</b>
                {" works as it does for Clerk: pick an audience, who comes in, the fields and consent, then review the count and run it in the background."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "34%" }}>Supabase</th>
                      <th>In Metigan</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        {"email, "}
                        <span className="ic">email_confirmed_at</span>
                      </td>
                      <td>The contact’s email. “Verified only” (on by default) leaves out unconfirmed emails until they confirm.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">user_metadata</span>
                      </td>
                      <td>
                        {"First and last name from "}
                        <span className="ic">first_name</span>/<span className="ic">last_name</span>
                        {", "}
                        <span className="ic">given_name</span>/<span className="ic">family_name</span>
                        {" (Google) or "}
                        <span className="ic">full_name</span>
                        {". Any key can map to a field or tags, as "}
                        <span className="ic">user_metadata.plan</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">app_metadata</span>
                      </td>
                      <td>
                        {"Keys such as "}
                        <span className="ic">app_metadata.provider</span>
                        {" (email, google, github) to use as tags."}
                      </td>
                    </tr>
                    <tr>
                      <td>phone, dates</td>
                      <td>Phone, sign-up and last sign-in dates.</td>
                    </tr>
                    <tr>
                      <td>Left out</td>
                      <td>
                        Anonymous users, phone-only users, banned users (<span className="ic">banned_until</span>
                        {" in the future) and domains you exclude."}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <p className="p">
                Supabase Auth has no organizations, so that filter doesn’t appear. Importing again updates contacts and never duplicates them.
              </p>{" "}
              <h2 className="h2" id="sync">
                Keep the audience in sync
              </h2>{" "}
              <p className="p">
                {"On Pro and up, "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Live sync</b>
                {
                  " keeps the audience up to date. Connected with Supabase, Metigan installs it for you; with a secret key, it shows a short SQL script to paste in "
                }
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>SQL Editor → New query</b>
                {" and run it: it adds a trigger on "}
                <span className="ic">auth.users</span>
                {" that sends Metigan, with "}
                <span className="ic">pg_net</span>, only the columns it uses. It never sends password hashes or tokens.
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "30%" }}>Change in auth.users</th>
                      <th>In the audience</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>New user</td>
                      <td>
                        {"A new contact, which starts the audience’s sequences and workflows and the "}
                        <b style={{ fontWeight: "500", color: "#FFFFFF" }}>New Supabase user</b>
                        {" trigger."}
                      </td>
                    </tr>
                    <tr>
                      <td>Sign-in</td>
                      <td>
                        {"The contact’s last sign-in moves forward, for "}
                        <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Came back to the app</b>.
                      </td>
                    </tr>
                    <tr>
                      <td>Email, phone, metadata, ban</td>
                      <td>The contact is updated. A user who confirms their email comes in then.</td>
                    </tr>
                    <tr>
                      <td>Deleted (or soft-deleted)</td>
                      <td>Unsubscribed (default), removed, or left as is.</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <p className="p">
                {"You can use a "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Database Webhook</b>
                {" on "}
                <span className="ic">auth.users</span>
                {
                  " instead, with the URL and Authorization header Metigan shows, but it sends the whole row, password hash included. Metigan discards it; the SQL is safer. Every day Metigan also reads the full user list through the API to catch anything a missed event didn’t bring."
                }
              </p>{" "}
              <h2 className="h2" id="returns">
                See who came back after a campaign
              </h2>{" "}
              <p className="p">
                {"Open a campaign and pick "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Came back to the app</b>: of the recipients who are Supabase users, who signed in after the
                send, how long they took, and whether they had opened or clicked. One button creates an audience with those who didn’t come back.
              </p>{" "}
              <h2 className="h2" id="smtp">
                Auth emails by SMTP
              </h2>{" "}
              <p className="p">
                {"The simplest way: Supabase keeps its own templates and sends through Metigan. You don’t need to connect the project. In "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Authentication → Emails → SMTP Settings</b>
                {", turn on "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Enable Custom SMTP</b>
                {" with:"}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "30%" }}>Setting</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Host</td>
                      <td>
                        <span className="ic">smtp.metigan.io</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Port</td>
                      <td>
                        <span className="ic">587</span>
                        {" (STARTTLS) or "}
                        <span className="ic">465</span>
                        {" (TLS)"}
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
                        {"A send-only API key: "}
                        <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Create a key for Supabase</b>
                        {" makes one and shows it once."}
                      </td>
                    </tr>
                    <tr>
                      <td>Sender email</td>
                      <td>
                        {"An address on a domain verified in Metigan, such as "}
                        <span className="ic">no-reply@yourapp.com</span>.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <p className="p">
                {"Or let Metigan do it: "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Set it up in Supabase automatically</b>
                {
                  " creates the key and fills in the project’s SMTP settings and email rate limit (100 per hour by default). Connected with Supabase it uses that authorization; with a secret key it asks for a personal access token ("
                }
                <span className="ic">sbp_…</span>), used once and not stored.
              </p>{" "}
              <h2 className="h2" id="hook">
                Auth emails through the Send Email Hook
              </h2>{" "}
              <p className="p">
                {
                  "For full control, Supabase asks Metigan for each Auth email and Metigan sends it with your templates, or a ready-made one in Portuguese or English with your app’s name. Connected with Supabase, saving turns the hook on in the project. With a secret key, open "
                }
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Authentication → Hooks → Send Email Hook</b>
                {" in Supabase, choose HTTPS, paste the URL Metigan shows, generate the secret ("}
                <span className="ic">v1,whsec_…</span>) and paste it in Metigan.
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "34%" }}>Email</th>
                      <th>Template variables</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Sign-up, magic link, recovery, invite</td>
                      <td>
                        <span className="ic">{"{{link}}"}</span>
                        {", "}
                        <span className="ic">{"{{code}}"}</span>
                        {", "}
                        <span className="ic">{"{{email}}"}</span>
                        {", "}
                        <span className="ic">{"{{app_name}}"}</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Email change</td>
                      <td>
                        <span className="ic">{"{{link}}"}</span>
                        {", "}
                        <span className="ic">{"{{code}}"}</span>
                        {", "}
                        <span className="ic">{"{{new_email}}"}</span>. With secure email change, both addresses get their own email.
                      </td>
                    </tr>
                    <tr>
                      <td>Reauthentication</td>
                      <td>
                        <span className="ic">{"{{code}}"}</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Security notices</td>
                      <td>
                        {"Password, email or phone changed, identities linked or unlinked, 2FA added or removed: "}
                        <span className="ic">{"{{email}}"}</span>
                        {", "}
                        <span className="ic">{"{{provider}}"}</span>
                        {", "}
                        <span className="ic">{"{{factor_type}}"}</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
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
                  Every request is checked against the hook’s signature. Links and codes go out without open or click tracking. If an email can’t go out (an
                  unverified domain or no quota left), Supabase gets the error and shows it to the user, so nobody waits for an email that isn’t coming.
                </span>
              </div>{" "}
              <div className="pager">
                <a href="/audiences/clerk">← Import from Clerk</a>
                <a href="/audiences/appwrite">Import from Appwrite →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#connect" className="toc-a on">
              Connect Supabase
            </TocA>
            <TocA href="#import" className="toc-a">
              Import users
            </TocA>
            <TocA href="#sync" className="toc-a">
              Keep the audience in sync
            </TocA>
            <TocA href="#returns" className="toc-a">
              Who came back
            </TocA>
            <TocA href="#smtp" className="toc-a">
              Auth emails by SMTP
            </TocA>
            <TocA href="#hook" className="toc-a">
              Send Email Hook
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
