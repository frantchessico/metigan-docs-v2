// Generated from the docs canvas board Appwrite.dc.html by convert.py. Edit the canvas, then regenerate.
import { Header, MobileToc, Sidebar, TocA } from "../../components"
import "./Appwrite.css"

export default function Appwrite() {
  return (
    <div className="pg-Appwrite">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="appwrite" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Audiences "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Import from Appwrite</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Import from Appwrite</span>
              </h1>{" "}
              <p className="lead">
                If your app signs users in with Appwrite, connect your project to Metigan: import users and teams into an audience, keep it up to date with
                every sign-up and sign-in, and send Appwrite’s Auth and Messaging emails from your own domain.
              </p>
              <MobileToc
                items={[
                  ["connect", "Connect Appwrite"],
                  ["import", "Import users"],
                  ["sync", "Keep the audience in sync"],
                  ["returns", "Who came back"],
                  ["emails", "Auth and Messaging emails"],
                ]}
              />{" "}
              <div style={{ marginTop: "22px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px" }}>
                {" "}
                <div className="card stat">
                  <span className="num">1</span>
                  <span className="lbl">API key, stored encrypted</span>
                </div>{" "}
                <div className="card stat">
                  <span className="num">4</span>
                  <span className="lbl">webhook events kept in sync</span>
                </div>{" "}
                <div className="card stat">
                  <span className="num">2</span>
                  <span className="lbl">ways Metigan sends your email</span>
                </div>{" "}
              </div>{" "}
              <h2 className="h2" id="connect">
                Connect Appwrite
              </h2>{" "}
              <p className="p">
                {"In the dashboard, open "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Integrations → Appwrite → Connect</b>
                {". From your project’s "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Settings</b>
                {", copy the API Endpoint (such as "}
                <span className="ic">https://fra.cloud.appwrite.io/v1</span>
                {") and the Project ID. Then, in "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Overview → Integrations → API keys</b>, create a key just for Metigan.
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "30%" }}>Scope</th>
                      <th>Lets Metigan</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">users.read</span>
                      </td>
                      <td>Read your users. Required.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">teams.read</span>
                      </td>
                      <td>Read teams, to filter by team or tag users with their teams.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">webhooks.write</span>
                      </td>
                      <td>Create (and later delete) the sync webhook for you.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">project.write</span>
                      </td>
                      <td>Set the project’s SMTP to Metigan.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">providers.write</span>
                      </td>
                      <td>Add Metigan as an SMTP provider in Messaging.</td>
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
                  The key is stored encrypted, never shown again, and only used within the scopes you give it. Self-hosted Appwrite works too, as long as it’s
                  served over HTTPS.
                </span>
              </div>{" "}
              <h2 className="h2" id="import">
                Import users
              </h2>{" "}
              <p className="p">
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Import users</b>
                {" picks an audience, who comes in, the fields and consent, then shows the count before running in the background."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "32%" }}>Appwrite</th>
                      <th>In Metigan</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        {"email, "}
                        <span className="ic">emailVerification</span>
                      </td>
                      <td>The contact’s email. “Verified only” (on by default) leaves out unverified emails.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">name</span>
                      </td>
                      <td>Split into first and last name.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">labels</span>
                      </td>
                      <td>
                        {"Map "}
                        <span className="ic">labels</span>
                        {" to tags: "}
                        <span className="ic">vip</span>
                        {" and "}
                        <span className="ic">beta</span>
                        {" become tags."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">prefs</span>
                      </td>
                      <td>
                        {"Any key, such as "}
                        <span className="ic">prefs.plan</span>, to a field or tags, or as the marketing opt-in.
                      </td>
                    </tr>
                    <tr>
                      <td>Teams</td>
                      <td>
                        Import one team only, or tag each user with their teams (<span className="ic">org:acme</span>).
                      </td>
                    </tr>
                    <tr>
                      <td>Left out</td>
                      <td>
                        Blocked users (<span className="ic">status</span>
                        {" off), phone-only users and domains you exclude."}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <h2 className="h2" id="sync">
                Keep the audience in sync
              </h2>{" "}
              <p className="p">
                {"On Pro and up, turning on "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Live sync</b>
                {" creates a webhook in your project for "}
                <span className="ic">users.*.create</span>
                {", "}
                <span className="ic">users.*.update</span>
                {", "}
                <span className="ic">users.*.delete</span>
                {" and "}
                <span className="ic">users.*.sessions.*.create</span>. Every delivery is checked against Appwrite’s signature. Turning sync off deletes the
                webhook.
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "30%" }}>Event</th>
                      <th>In the audience</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Sign-up</td>
                      <td>
                        {"A new contact, which starts the audience’s sequences and workflows and the "}
                        <b style={{ fontWeight: "500", color: "#FFFFFF" }}>New Appwrite user</b>
                        {" trigger."}
                      </td>
                    </tr>
                    <tr>
                      <td>Update</td>
                      <td>The contact is updated, including a new email address.</td>
                    </tr>
                    <tr>
                      <td>New session</td>
                      <td>
                        {"The contact’s last sign-in moves forward, for "}
                        <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Came back to the app</b>.
                      </td>
                    </tr>
                    <tr>
                      <td>Deletion</td>
                      <td>Unsubscribed (default), removed, or left as is.</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <p className="p">
                {"Without "}
                <span className="ic">webhooks.write</span>
                {", create the webhook yourself in "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Settings → Webhooks</b>
                {
                  " with the URL Metigan shows and those four events, then paste its signature key in Metigan. Every day Metigan also reads the full user list, to catch anything a missed event didn’t bring."
                }
              </p>{" "}
              <h2 className="h2" id="returns">
                See who came back after a campaign
              </h2>{" "}
              <p className="p">
                {"Open a campaign and pick "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Came back to the app</b>: of the recipients who are Appwrite users, who signed in after the
                send and whether they had opened or clicked. One button creates an audience with those who didn’t come back.
              </p>{" "}
              <h2 className="h2" id="emails">
                Auth and Messaging emails
              </h2>{" "}
              <p className="p">
                {"Appwrite’s Auth emails (verification, recovery, magic URL, email OTP) keep Appwrite’s templates and go out through the project’s SMTP. "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Set up the project’s SMTP</b>
                {" creates a send-only key and fills in "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Settings → SMTP</b>
                {". "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Add to Messaging</b>
                {" makes Metigan an SMTP provider ("}
                <span className="ic">metigan</span>) for the messages your app sends with Appwrite Messaging.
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
                        {" (TLS) or "}
                        <span className="ic">465</span>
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
                        <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Create a key for Appwrite</b>
                        {" shows it once."}
                      </td>
                    </tr>
                    <tr>
                      <td>Sender</td>
                      <td>An address on a domain verified in Metigan.</td>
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
                <span>Older Appwrite versions can’t set the project’s SMTP through the API; in that case, copy these values into Settings → SMTP by hand.</span>
              </div>{" "}
              <div className="pager">
                <a href="/audiences/supabase">← Import from Supabase</a>
                <a href="/forms-embed">Forms embed →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#connect" className="toc-a on">
              Connect Appwrite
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
            <TocA href="#emails" className="toc-a">
              Auth and Messaging emails
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
