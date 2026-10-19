// Generated from the docs canvas board Clerk.dc.html by convert.py. Edit the canvas, then regenerate.
import { Header, MobileToc, Sidebar, TocA } from "../../components"
import "./Clerk.css"

export default function Clerk() {
  return (
    <div className="pg-Clerk">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="clerk" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Audiences "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Import from Clerk</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Import from Clerk</span>
              </h1>{" "}
              <p className="lead">
                If your app signs users in with Clerk, connect it to Metigan: import your users into an audience you choose, keep it up to date with every
                sign-up, and welcome new users with a sequence.
              </p>
              <MobileToc
                items={[
                  ["connect", "Connect Clerk"],
                  ["import", "Import users"],
                  ["consent", "Consent"],
                  ["sync", "Keep the audience in sync"],
                  ["returns", "Who came back"],
                  ["emails", "Clerk’s emails through Metigan"],
                ]}
              />{" "}
              <div style={{ marginTop: "22px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px" }}>
                {" "}
                <div className="card stat">
                  <span className="num">1</span>
                  <span className="lbl">Secret Key, stored encrypted</span>
                </div>{" "}
                <div className="card stat">
                  <span className="num">500</span>
                  <span className="lbl">users per page, in the background</span>
                </div>{" "}
                <div className="card stat">
                  <span className="num">3</span>
                  <span className="lbl">webhook events kept in sync</span>
                </div>{" "}
              </div>{" "}
              <h2 className="h2" id="connect">
                Connect Clerk
              </h2>{" "}
              <p className="p">
                {"In the dashboard, open "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Integrations → Clerk → Connect</b>
                {". In Clerk, pick your app’s production instance, open "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Configure → API Keys</b>
                {" and copy the Secret key ("}
                <span className="ic">sk_live_…</span>). Metigan checks it with Clerk and shows how many users the instance has.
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
                    "The key is stored encrypted, never shown again, and only used to read users and organizations. Only the workspace owner can connect, import or disconnect. A "
                  }
                  <span className="ic">sk_test_</span>
                  {" key connects your development instance."}
                </span>
              </div>{" "}
              <h2 className="h2" id="import">
                Import users
              </h2>{" "}
              <p className="p">
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Import users</b>
                {" walks through four steps and runs in the background with live progress; you can close the page or cancel."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "22%" }}>Step</th>
                      <th>What you choose</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Audience</td>
                      <td>An existing audience, or a new one created on the spot.</td>
                    </tr>
                    <tr>
                      <td>Who</td>
                      <td>
                        Verified emails only and no banned users (both on by default), signed up or active since a date, one organization, domains to leave out
                        (your team, test accounts).
                      </td>
                    </tr>
                    <tr>
                      <td>Fields</td>
                      <td>
                        {
                          "The primary email always becomes the contact’s email. Map first name, last name, phone, username, sign-up and last sign-in dates, and any "
                        }
                        <span className="ic">public_metadata</span>
                        {", "}
                        <span className="ic">private_metadata</span>
                        {" or "}
                        <span className="ic">unsafe_metadata</span>
                        {" key to a standard field, a custom field (converted to its type) or tags. Add tags for everyone, and organizations as "}
                        <span className="ic">org:acme</span>
                        {" tags."}
                      </td>
                    </tr>
                    <tr>
                      <td>Review</td>
                      <td>How many users come in, how many are new or already contacts, who is left out and why, five examples, and consent.</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <p className="p">
                Importing again is safe: existing contacts are updated, never duplicated, and keep their status. Each contact keeps its Clerk user id, sign-up
                and last sign-in dates. Imports count toward your plan’s contacts.
              </p>{" "}
              <h2 className="h2" id="consent">
                Consent
              </h2>{" "}
              <p className="p">An account in your app isn’t consent to marketing, so you choose for new contacts:</p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "30%" }}>Choice</th>
                      <th>New contacts are</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>I have their consent</td>
                      <td>
                        {"Subscribed, after you confirm it. Recorded as "}
                        <span className="ic">consentSource: "clerk"</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>Opt-in in metadata</td>
                      <td>
                        {"Subscribed when a key such as "}
                        <span className="ic">public.marketing_opt_in</span>
                        {" is true; unsubscribed otherwise."}
                      </td>
                    </tr>
                    <tr>
                      <td>Everyone unsubscribed</td>
                      <td>Unsubscribed: they only get transactional email.</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h2 className="h2" id="sync">
                Keep the audience in sync
              </h2>{" "}
              <p className="p">
                {"On Pro and up, "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Live sync</b>
                {" applies Clerk’s webhooks with the same rules:"}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "26%" }}>Event</th>
                      <th>In the audience</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">user.created</span>
                      </td>
                      <td>
                        {"A new contact, which starts the audience’s sequences and workflows and the "}
                        <b style={{ fontWeight: "500", color: "#FFFFFF" }}>New Clerk user</b>
                        {" trigger."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">user.updated</span>
                      </td>
                      <td>The contact is updated, including a new email address (no duplicate).</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">user.deleted</span>
                      </td>
                      <td>Unsubscribed (default), removed, or left as is.</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <p className="p">
                {"In Clerk, open "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Configure → Webhooks → Add Endpoint</b>, paste the URL Metigan shows, select the events (
                <span className="ic">user.created</span>
                {", "}
                <span className="ic">user.updated</span>
                {", "}
                <span className="ic">user.deleted</span>
                {", "}
                <span className="ic">session.created</span>) and paste the endpoint’s Signing Secret (<span className="ic">whsec_…</span>) in Metigan. Every
                event is checked against Clerk’s signature, and repeats are ignored. The dashboard shows the last event and the last error.
              </p>{" "}
              <h2 className="h2" id="returns">
                See who came back after a campaign
              </h2>{" "}
              <p className="p">
                {"Open a campaign and pick "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Came back to the app</b>: of the recipients who are Clerk users, who signed in after the
                send, how long they took, and whether they had opened or clicked the email. One button creates an audience with those who didn’t come back,
                ready for a reminder. Each contact’s profile shows its last sign-in.
              </p>{" "}
              <p className="p">
                {"Sign-ins arrive live when the Clerk webhook includes "}
                <span className="ic">session.created</span>; without it, Metigan reads them from Clerk when you open the report. A sign-in after the send
                doesn’t prove the email caused it, so the report separates those who clicked.
              </p>{" "}
              <h2 className="h2" id="emails">
                Send Clerk’s emails through Metigan
              </h2>{" "}
              <p className="p">
                {
                  "Clerk’s own emails (verification codes, magic links, invitations, security notices) can go out from your verified domain instead of Clerk’s, with your templates and the sends in your Metigan logs. In "
                }
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Integrations → Clerk → Clerk’s emails through Metigan</b>
                {", choose the sender and, for each kind of email, a Metigan template or Clerk’s own design. Then, in Clerk, add the "}
                <span className="ic">email.created</span>
                {" event to the Metigan webhook and turn off "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Delivered by Clerk</b>
                {" on each email in Customization → Emails."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "34%" }}>Email</th>
                      <th>Template variables</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Verification and password reset codes</td>
                      <td>
                        <span className="ic">{"{{code}}"}</span>
                        {", "}
                        <span className="ic">{"{{app_name}}"}</span>
                        {", "}
                        <span className="ic">{"{{email}}"}</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Magic links</td>
                      <td>
                        <span className="ic">{"{{magic_link}}"}</span>
                        {", "}
                        <span className="ic">{"{{app_name}}"}</span>
                        {", "}
                        <span className="ic">{"{{email}}"}</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Invitations</td>
                      <td>
                        <span className="ic">{"{{action_url}}"}</span>
                        {", "}
                        <span className="ic">{"{{inviter_name}}"}</span>
                        {", "}
                        <span className="ic">{"{{org_name}}"}</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Any email</td>
                      <td>
                        {"Every value Clerk sends, with nested keys joined by "}
                        <span className="ic">_</span>
                        {": "}
                        <span className="ic">{"{{app_name}}"}</span>
                        {", "}
                        <span className="ic">{"{{user_first_name}}"}</span>
                        {", "}
                        <span className="ic">{"{{first_name}}"}</span>
                      </td>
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
                  Emails Clerk still delivers are ignored, so none goes out twice. Codes and links are sent without open or click tracking. If a send can’t go
                  out (for example, the domain stopped being verified), the dashboard shows the error until you fix it.
                </span>
              </div>{" "}
              <div className="pager">
                <a href="/forms/actions">← After a submission</a>
                <a href="/audiences/supabase">Import from Supabase →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#connect" className="toc-a on">
              Connect Clerk
            </TocA>
            <TocA href="#import" className="toc-a">
              Import users
            </TocA>
            <TocA href="#consent" className="toc-a">
              Consent
            </TocA>
            <TocA href="#sync" className="toc-a">
              Keep the audience in sync
            </TocA>
            <TocA href="#returns" className="toc-a">
              Who came back
            </TocA>
            <TocA href="#emails" className="toc-a">
              Clerk’s emails through Metigan
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
