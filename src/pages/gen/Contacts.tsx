// Generated from the docs canvas board Contacts.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./Contacts.css"

export default function Contacts() {
  return (
    <div className="pg-Contacts">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="contacts" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Audiences "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Contacts</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Contacts</span>
              </h1>{" "}
              <p className="lead">
                {"A contact is one person in one audience: an email, an optional name and phone, a "}
                <a href="/audiences/contact-profile" className="lk">
                  profile
                </a>
                {" (company, job title, country, city…), tags and any fields you need. The same email can be in more than one audience."}
              </p>
              <MobileToc
                items={[
                  ["add", "Add a contact"],
                  ["status", "Status"],
                  ["import", "Import in bulk"],
                  ["find", "Find and export"],
                  ["tags", "Tags and fields"],
                ]}
              />{" "}
              <h2 className="h2" id="add">
                Add a contact
              </h2>{" "}
              <p className="p">
                <span className="ic">email</span>
                {" and "}
                <span className="ic">audienceId</span>
                {" are required. The API answers "}
                <span className="ic">201</span>
                {" with the new contact."}
              </p>{" "}
              <TabCard k="Contacts#0" labels={["Node.js", "Go", "Python", "PHP", "cURL"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  {" "}
                  <div className="bar">
                    <Tab i={0}>Node.js</Tab>
                    <Tab i={1}>Go</Tab>
                    <Tab i={2}>Python</Tab>
                    <Tab i={3}>PHP</Tab>
                    <Tab i={4}>cURL</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      <span className="k">{"const"}</span>
                      {" contact = "}
                      <span className="k">{"await"}</span>
                      {" metigan.contacts."}
                      <span className="w">{"create"}</span>
                      {"({\n  email: "}
                      <span className="s">{"'ana@client.com'"}</span>
                      {",\n  audienceId: "}
                      <span className="s">{"'<audience id>'"}</span>
                      {",\n  firstName: "}
                      <span className="s">{"'Ana'"}</span>
                      {",\n  tags: ["}
                      <span className="s">{"'trial'"}</span>
                      {"],\n  customFields: { plan: "}
                      <span className="s">{"'pro'"}</span>
                      {" },\n});"}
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
                <span>
                  {"When the plan's contact limit is reached the API answers "}
                  <span className="ic">403 Contact limit reached</span>. Upgrade to add more.
                </span>
              </div>{" "}
              <h2 className="h2" id="status">
                Status
              </h2>{" "}
              <p className="p">Every contact has one status.</p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <tbody>
                    <tr>
                      <td style={{ width: "30%" }}>
                        <span className="chip ok">subscribed</span>
                      </td>
                      <td>Gets your emails. The default for new contacts.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip gr">unsubscribed</span>
                      </td>
                      <td>Left the list, from the unsubscribe link or by your call.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip bad">bounced</span>
                      </td>
                      <td>The address could not receive mail.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip amb">complained</span>
                      </td>
                      <td>Marked one of your emails as spam.</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <p className="p">
                {"Change it with "}
                <span className="ic">{"POST /api/contacts/{id}/subscribe"}</span>
                {" or "}
                <span className="ic">/unsubscribe</span>
                {", or send "}
                <span className="ic">status</span>
                {" in an update."}
              </p>{" "}
              <h2 className="h2" id="import">
                Import in bulk
              </h2>{" "}
              <p className="p">Send up to 10,000 contacts in one request. A contact whose email is already in the audience is updated, not repeated.</p>{" "}
              <TabCard k="Contacts#1" labels={["Request", "Response"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  {" "}
                  <div className="bar">
                    <Tab i={0}>Request</Tab>
                    <Tab i={1}>Response</Tab>
                    <span style={{ flex: "1" }}></span>
                    <span className="lbl" style={{ marginRight: "6px" }}>
                      POST /api/contacts/bulk
                    </span>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      {"{\n  "}
                      <span className="w">{'"audienceId"'}</span>
                      {": "}
                      <span className="s">{'"<audience id>"'}</span>
                      {",\n  "}
                      <span className="w">{'"contacts"'}</span>
                      {": [\n    { "}
                      <span className="w">{'"email"'}</span>
                      {": "}
                      <span className="s">{'"ana@client.com"'}</span>
                      {", "}
                      <span className="w">{'"firstName"'}</span>
                      {": "}
                      <span className="s">{'"Ana"'}</span>
                      {" },\n    { "}
                      <span className="w">{'"email"'}</span>
                      {": "}
                      <span className="s">{'"joao@store.co"'}</span>
                      {", "}
                      <span className="w">{'"tags"'}</span>
                      {": ["}
                      <span className="s">{'"vip"'}</span>
                      {"] }\n  ]\n}"}
                    </TabBody>
                  </pre>{" "}
                </div>
              </TabCard>{" "}
              <p className="p">
                {"The response counts "}
                <span className="ic">inserted</span>
                {", "}
                <span className="ic">updated</span>
                {" and "}
                <span className="ic">failed</span>
                {". Rows that fail are listed in "}
                <span className="ic">errors</span>
                {" with their "}
                <span className="ic">index</span>
                {", "}
                <span className="ic">email</span>
                {" and the reason; the rest still go in."}
              </p>{" "}
              <h2 className="h2" id="find">
                Find and export
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>/api/contacts</code>
                  <span>
                    {"Pages of 50 (up to 1,000). Filter by "}
                    <span className="ic">audienceId</span>
                    {", "}
                    <span className="ic">status</span>
                    {", "}
                    <span className="ic">tag</span>
                    {" or "}
                    <span className="ic">search</span>.
                  </span>
                </div>{" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>/api/contacts/search?q=</code>
                  <span>Quick search by email or name.</span>
                </div>{" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>{"/api/contacts/email/{email}"}</code>
                  <span>One contact by email.</span>
                </div>{" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>/api/contacts/export</code>
                  <span>
                    {"Everything as JSON, or CSV with "}
                    <span className="ic">format=csv</span>.
                  </span>
                </div>{" "}
              </div>{" "}
              <h2 className="h2" id="tags">
                Tags and fields
              </h2>{" "}
              <p className="p">Tags group contacts inside an audience. Add or remove them without touching the rest of the contact.</p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <pre className="code">
                  {"curl -X "}
                  <span className="k">{"POST"}</span>
                  {" https://api.metigan.io/api/contacts/<id>/tags \\\n  -H "}
                  <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                  {" \\\n  -H "}
                  <span className="s">{'"Content-Type: application/json"'}</span>
                  {" \\\n  -d "}
                  <span className="s">{'\'{ "tags": ["vip", "2026"] }\''}</span>
                </pre>{" "}
              </div>{" "}
              <p className="p">
                {"Besides name and phone, a contact has standard fields like "}
                <span className="ic">company</span>
                {", "}
                <span className="ic">jobTitle</span>
                {", "}
                <span className="ic">website</span>
                {", "}
                <span className="ic">country</span>
                {", "}
                <span className="ic">city</span>
                {", "}
                <span className="ic">timezone</span>
                {", "}
                <span className="ic">language</span>
                {" and "}
                <span className="ic">birthday</span>
                {". "}
                <span className="ic">customFields</span>
                {
                  " hold anything else, like a plan or a tax number; fields you define in the dashboard get a type (number, date, select…) and are checked. See "
                }
                <a href="/audiences/contact-profile" className="lk">
                  Contact profile
                </a>
                .
              </p>{" "}
              <div className="pager">
                <a href="/mcp">← MCP server</a>
                <a href="/audiences/contact-profile">Contact profile →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#add" className="toc-a on">
              Add a contact
            </TocA>
            <TocA href="#status" className="toc-a">
              Status
            </TocA>
            <TocA href="#import" className="toc-a">
              Import in bulk
            </TocA>
            <TocA href="#find" className="toc-a">
              Find and export
            </TocA>
            <TocA href="#tags" className="toc-a">
              Tags and fields
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
