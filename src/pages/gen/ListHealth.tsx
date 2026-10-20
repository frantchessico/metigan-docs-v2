// Generated from the docs canvas board ListHealth.dc.html by convert.py. Edit the canvas, then regenerate.
import { Header, MobileToc, Sidebar, TocA } from "../../components"
import "./ListHealth.css"

export default function ListHealth() {
  return (
    <div className="pg-ListHealth">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="list-health" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Audiences "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>List health</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">List health</span>
              </h1>{" "}
              <p className="lead">
                Metigan keeps addresses that can’t receive mail out of your audiences. A contact leaves only when the fault is the address’s own; when a
                receiver refuses your sender, nobody is removed.
              </p>
              <MobileToc
                items={[
                  ["bounces", "How bounces are sorted"],
                  ["removal", "Removed contacts"],
                  ["hold", "When marketing waits"],
                  ["entry", "Addresses refused at entry"],
                  ["inactive", "Inactive contacts"],
                  ["ai", "With an AI assistant"],
                  ["routes", "All routes"],
                ]}
              />{" "}
              <h2 className="h2" id="bounces">
                How bounces are sorted
              </h2>{" "}
              <p className="p">
                {"Every failed delivery gets a category from the receiving server’s reply. The words of the reply count more than its code: a "}
                <span className="ic">5.7.1</span>
                {" that names a block list is a refusal of your sender, not a bad address."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflowX: "auto" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "18%" }}>Category</th>
                      <th style={{ width: "40%" }}>What happened</th>
                      <th>What Metigan does</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="chip bad">invalid</span>
                      </td>
                      <td>
                        {"The address or its domain doesn’t exist, or the account is disabled. "}
                        <span className="ic">550 5.1.1 User unknown</span>
                        {", "}
                        <span className="ic">Host or domain name not found</span>.
                      </td>
                      <td>Suppresses the address at once and removes its contacts.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip amb">temporary</span>
                      </td>
                      <td>
                        {"Mailbox full, server down, rate limited. "}
                        <span className="ic">452 4.2.2 Mailbox full</span>
                        {", "}
                        <span className="ic">421 Try again later</span>.
                      </td>
                      <td>Counts it. 3 in 30 days suppress the address for 30 days and remove its contacts.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip vi">sender_block</span>
                      </td>
                      <td>
                        {"The receiver refused your sending IP or domain: a block list, reputation, SPF/DKIM/DMARC or policy. "}
                        <span className="ic">550 5.7.1 … blocked using Spamhaus</span>.
                      </td>
                      <td>Never suppresses, never touches the contact. It shows under sender blocks: check your domain, the address is fine.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip gr">undetermined</span>
                      </td>
                      <td>
                        {"A permanent failure no rule recognises. "}
                        <span className="ic">550 Requested action not taken</span>.
                      </td>
                      <td>Treated like a temporary one, so a doubt never deletes a contact.</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <p className="p">
                {"The suppression list shows each bounce’s "}
                <span className="ic">category</span>.
              </p>{" "}
              <h2 className="h2" id="removal">
                Removed contacts
              </h2>{" "}
              <p className="p">
                {"When an address is suppressed for a bounce, its contacts leave "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>every</b>
                {" audience of the workspace. A copy is kept for 90 days and your endpoint gets the "}
                <a href="/webhooks#contact-removed" className="lk">
                  contact.removed
                </a>
                {" webhook."}
              </p>{" "}
              <div style={{ marginTop: "18px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
                {" "}
                <div className="card" style={{ padding: "20px" }}>
                  <b style={{ fontWeight: "500" }}>Restore</b>
                  <p className="p" style={{ fontSize: "14px" }}>
                    If the address works again (it was fixed, or removed by mistake), restore the removal: its contacts go back to their audiences and the
                    suppression is lifted. Lifting a bounce suppression by hand does the same.
                  </p>
                </div>{" "}
                <div className="card" style={{ padding: "20px" }}>
                  <b style={{ fontWeight: "500" }}>Once</b>
                  <p className="p" style={{ fontSize: "14px" }}>
                    {"An address that bounces again after a restore is removed for good: that removal says "}
                    <span className="ic">restorable: false</span>.
                  </p>
                </div>{" "}
              </div>{" "}
              <p className="p">
                {"Removals have a "}
                <span className="ic">reason</span>
                {": "}
                <span className="ic">bounce_invalid</span>
                {", "}
                <span className="ic">bounce_soft</span>
                {", "}
                <span className="ic">cleanup</span>
                {" or "}
                <span className="ic">inactive</span>.
              </p>{" "}
              <h2 className="h2" id="hold">
                When marketing waits
              </h2>{" "}
              <p className="p">
                If your audiences still hold addresses that bounced (for example from an old import), the list needs a cleanup and marketing mail waits:
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflowX: "auto" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "40%" }}>Send</th>
                      <th>While the list needs a cleanup</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Campaigns, schedules, sequences, A/B tests</td>
                      <td>
                        {"Wait, with the reason "}
                        <span className="ic">List cleanup required</span>, and start by themselves after the cleanup. A send already under way finishes.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        {"API with "}
                        <span className="ic">type: "marketing"</span>, dashboard composer
                      </td>
                      <td>
                        {"Refused with "}
                        <a href="/api/send-an-email" className="lk">
                          409 list_cleanup_required
                        </a>
                        .
                      </td>
                    </tr>
                    <tr>
                      <td>Transactional, OTP, system email</td>
                      <td>Never wait.</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <p className="p">
                {"Clean the list in "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Contacts → List health</b>
                {" or with "}
                <a href="/api/list-health#clean" className="lk">
                  POST /api/v1/list-health/clean
                </a>
                . Every removed contact can be restored for 90 days.
              </p>{" "}
              <h2 className="h2" id="entry">
                Addresses refused at entry
              </h2>{" "}
              <p className="p">
                Contacts added by a form, an import, the API, the dashboard or an integration are checked first. An address is refused when it already bounced
                in this workspace, its domain receives no mail, it is disposable, or it misspells a common domain (<span className="ic">ana@gmial.com</span>
                {", with the suggestion "}
                <span className="ic">ana@gmail.com</span>
                {"). Creating one contact by API answers "}
                <span className="ic">422</span>
                {" with the code ("}
                <a href="/api/contacts#refused" className="lk">
                  codes
                </a>
                ); imports skip the address and report it.
              </p>{" "}
              <h2 className="h2" id="inactive">
                Inactive contacts
              </h2>{" "}
              <p className="p">
                List health also shows who never engages: contacts that got at least 3 emails in the last months and opened or clicked none. Nothing happens to
                them unless you remove them; they too can be restored for 90 days.
              </p>{" "}
              <h2 className="h2" id="ai">
                With an AI assistant
              </h2>{" "}
              <p className="p">
                {"The "}
                <a href="/mcp#list-health" className="lk">
                  MCP server
                </a>
                {" lets an assistant read the report, list removals and inactive contacts. Cleaning, restoring and removing need a full-access key and "}
                <span className="ic">confirm: true</span>, and an assistant only does them when you ask.
              </p>{" "}
              <h2 className="h2" id="routes">
                All routes
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>/api/v1/list-health</code>
                  <span>Report</span>
                </div>{" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>/api/v1/list-health/dirty</code>
                  <span>Contacts that hold sending</span>
                </div>{" "}
                <div className="route">
                  <span className="m post">POST</span>
                  <code>/api/v1/list-health/clean</code>
                  <span>Clean the list</span>
                </div>{" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>/api/v1/list-health/removals</code>
                  <span>Removed addresses</span>
                </div>{" "}
                <div className="route">
                  <span className="m post">POST</span>
                  <code>{"/api/v1/list-health/removals/{id}/restore"}</code>
                  <span>Restore one</span>
                </div>{" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>/api/v1/list-health/inactive</code>
                  <span>Inactive contacts</span>
                </div>{" "}
                <div className="route">
                  <span className="m post">POST</span>
                  <code>/api/v1/list-health/inactive/remove</code>
                  <span>Remove inactive contacts</span>
                </div>{" "}
              </div>{" "}
              <p className="p">
                {"Request and response details are in the "}
                <a href="/api/list-health" className="lk">
                  API reference
                </a>
                .
              </p>{" "}
              <div className="pager">
                <a href="/audiences/audiences">← Audiences</a>
                <a href="/audiences/forms">Forms →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#bounces" className="toc-a on">
              How bounces are sorted
            </TocA>
            <TocA href="#removal" className="toc-a">
              Removed contacts
            </TocA>
            <TocA href="#hold" className="toc-a">
              When marketing waits
            </TocA>
            <TocA href="#entry" className="toc-a">
              Addresses refused at entry
            </TocA>
            <TocA href="#inactive" className="toc-a">
              Inactive contacts
            </TocA>
            <TocA href="#ai" className="toc-a">
              With an AI assistant
            </TocA>
            <TocA href="#routes" className="toc-a">
              All routes
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
