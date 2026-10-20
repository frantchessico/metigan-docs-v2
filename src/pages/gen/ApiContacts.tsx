// Generated from the docs canvas board ApiContacts.dc.html by convert.py. Edit the canvas, then regenerate.
import { Header, Sidebar } from "../../components"
import "./ApiContacts.css"

export default function ApiContacts() {
  return (
    <div className="pg-ApiContacts">
      <div className="page">
        {" "}
        <Header section="api" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="api-contacts" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "1100px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"API reference "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Contacts</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Contacts</span>
              </h1>{" "}
              <p className="lead">
                {"People in your audiences. Every contact belongs to one audience; the same email can be in several. Guides: "}
                <a href="/audiences/contacts" className="lk">
                  Contacts
                </a>
                {" and "}
                <a href="/audiences/contact-profile" className="lk">
                  Contact profile
                </a>
                .
              </p>{" "}
              <section className="sec" id="create" style={{ marginTop: "36px" }}>
                {" "}
                <h2>Create a contact</h2>{" "}
                <div className="ep">
                  <span className="m post">POST</span>https://api.metigan.io<b>/api/contacts</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"Adds a contact to an audience. Answers "}
                      <span className="ic">201</span>
                      {" with the contact, "}
                      <span className="ic">400</span>
                      {" when a field breaks "}
                      <a href="#object" className="lk">
                        its rule
                      </a>
                      {", or "}
                      <span className="ic">403 Contact limit reached</span>
                      {" when the plan is full. An address that can’t receive mail answers "}
                      <span className="ic">422</span>
                      {" with a "}
                      <a href="#refused" className="lk">
                        code
                      </a>
                      .
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Body
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">email</span>
                        <span className="pt">string</span>
                        <span className="req">required</span>
                        <p className="pd">The address.</p>
                      </div>
                      <div className="param">
                        <span className="pn">audienceId</span>
                        <span className="pt">string</span>
                        <span className="req">required</span>
                        <p className="pd">The audience it goes in.</p>
                      </div>
                      <div className="param">
                        <span className="pn">firstName, lastName, phone</span>
                        <span className="pt">string</span>
                        <p className="pd">Optional details.</p>
                      </div>
                      <div className="param">
                        <span className="pn">company, jobTitle, city</span>
                        <span className="pt">string</span>
                        <p className="pd">Up to 200 characters each.</p>
                      </div>
                      <div className="param">
                        <span className="pn">website</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          {"A URL; "}
                          <span className="ic">https://</span>
                          {" is added when missing."}
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">country</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          {"Two-letter ISO code, like "}
                          <span className="ic">MZ</span>
                          {", "}
                          <span className="ic">PT</span>
                          {" or "}
                          <span className="ic">BR</span>. Stored in upper case.
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">timezone</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          {"IANA name, like "}
                          <span className="ic">Africa/Maputo</span>.
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">language</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          {"Language code: "}
                          <span className="ic">pt</span>
                          {", "}
                          <span className="ic">en</span>
                          {", "}
                          <span className="ic">pt-BR</span>.
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">birthday</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          <span className="ic">YYYY-MM-DD</span>
                          {" or "}
                          <span className="ic">DD/MM/YYYY</span>
                          {"; "}
                          <span className="ic">DD/MM</span>
                          {" without a year is stored as "}
                          <span className="ic">--MM-DD</span>.
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">notes</span>
                        <span className="pt">string</span>
                        <p className="pd">Up to 10,000 characters.</p>
                      </div>
                      <div className="param">
                        <span className="pn">consentSource</span>
                        <span className="pt">string</span>
                        <p className="pd">Where the person gave consent. Up to 200 characters.</p>
                      </div>
                      <div className="param">
                        <span className="pn">source</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          {"Where the contact came from. Default "}
                          <span className="ic">api</span>.
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">status</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          <span className="ic">subscribed</span>
                          {", "}
                          <span className="ic">unsubscribed</span>
                          {", "}
                          <span className="ic">bounced</span>
                          {" or "}
                          <span className="ic">complained</span>
                          {". Default "}
                          <span className="ic">subscribed</span>.
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">tags</span>
                        <span className="pt">string[]</span>
                        <p className="pd">Labels for grouping.</p>
                      </div>
                      <div className="param">
                        <span className="pn">customFields</span>
                        <span className="pt">object</span>
                        <p className="pd">
                          {
                            "Anything else, as key and value. Keys you defined as custom fields in the dashboard are converted to their type and checked; other keys are kept as sent. See "
                          }
                          <a href="#object" className="lk">
                            custom fields
                          </a>
                          .
                        </p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                      </div>{" "}
                      <pre className="code sm">
                        {"curl -X "}
                        <span className="k">{"POST"}</span>
                        {" https://api.metigan.io/api/contacts \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                        {" \\\n  -H "}
                        <span className="s">{'"Content-Type: application/json"'}</span>
                        {" \\\n  -d "}
                        <span className="s">
                          {
                            '\'{\n    "email": "ana@client.com",\n    "audienceId": "69f2…",\n    "firstName": "Ana",\n    "company": "Loja Lda",\n    "jobTitle": "CEO",\n    "country": "mz",\n    "city": "Maputo",\n    "birthday": "20/05/1990",\n    "tags": ["trial"],\n    "customFields": {"plan": "pro", "score": "8"}\n  }\''
                          }
                        </span>
                      </pre>
                    </div>
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">Response</span>
                        <span style={{ flex: "1" }}></span>
                        <span className="sc ok" style={{ height: "18px", padding: "0 6px", marginRight: "6px" }}>
                          201
                        </span>
                      </div>{" "}
                      <pre className="code sm">
                        {"{\n  "}
                        <span className="w">{'"_id"'}</span>
                        {": "}
                        <span className="s">{'"6a1f…"'}</span>
                        {",\n  "}
                        <span className="w">{'"email"'}</span>
                        {": "}
                        <span className="s">{'"ana@client.com"'}</span>
                        {",\n  "}
                        <span className="w">{'"firstName"'}</span>
                        {": "}
                        <span className="s">{'"Ana"'}</span>
                        {",\n  "}
                        <span className="w">{'"company"'}</span>
                        {": "}
                        <span className="s">{'"Loja Lda"'}</span>
                        {",\n  "}
                        <span className="w">{'"jobTitle"'}</span>
                        {": "}
                        <span className="s">{'"CEO"'}</span>
                        {",\n  "}
                        <span className="w">{'"country"'}</span>
                        {": "}
                        <span className="s">{'"MZ"'}</span>
                        {",\n  "}
                        <span className="w">{'"city"'}</span>
                        {": "}
                        <span className="s">{'"Maputo"'}</span>
                        {",\n  "}
                        <span className="w">{'"birthday"'}</span>
                        {": "}
                        <span className="s">{'"1990-05-20"'}</span>
                        {",\n  "}
                        <span className="w">{'"source"'}</span>
                        {": "}
                        <span className="s">{'"api"'}</span>
                        {",\n  "}
                        <span className="w">{'"status"'}</span>
                        {": "}
                        <span className="s">{'"subscribed"'}</span>
                        {",\n  "}
                        <span className="w">{'"audienceId"'}</span>
                        {": "}
                        <span className="s">{'"69f2…"'}</span>
                        {",\n  "}
                        <span className="w">{'"tags"'}</span>
                        {": [\n    "}
                        <span className="s">{'"trial"'}</span>
                        {"\n  ],\n  "}
                        <span className="w">{'"customFields"'}</span>
                        {": {\n    "}
                        <span className="w">{'"plan"'}</span>
                        {": "}
                        <span className="s">{'"pro"'}</span>
                        {",\n    "}
                        <span className="w">{'"score"'}</span>
                        {": "}
                        <span className="v">{"8"}</span>
                        {"\n  },\n  "}
                        <span className="w">{'"createdAt"'}</span>
                        {": "}
                        <span className="s">{'"2026-10-16T09:00:00.000Z"'}</span>
                        {",\n  "}
                        <span className="w">{'"updatedAt"'}</span>
                        {": "}
                        <span className="s">{'"2026-10-16T09:00:00.000Z"'}</span>
                        {"\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="list">
                {" "}
                <h2>List contacts</h2>{" "}
                <div className="ep">
                  <span className="m get">GET</span>https://api.metigan.io<b>/api/contacts</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      One page of contacts, with filters.
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Query
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">audienceId</span>
                        <span className="pt">string</span>
                        <p className="pd">Only this audience.</p>
                      </div>
                      <div className="param">
                        <span className="pn">status</span>
                        <span className="pt">string</span>
                        <p className="pd">Only this status.</p>
                      </div>
                      <div className="param">
                        <span className="pn">tag</span>
                        <span className="pt">string</span>
                        <p className="pd">Only contacts with this tag.</p>
                      </div>
                      <div className="param">
                        <span className="pn">search</span>
                        <span className="pt">string</span>
                        <p className="pd">Part of an email or name.</p>
                      </div>
                      <div className="param">
                        <span className="pn">page</span>
                        <span className="pt">integer</span>
                        <p className="pd">Default 1.</p>
                      </div>
                      <div className="param">
                        <span className="pn">limit</span>
                        <span className="pt">integer</span>
                        <p className="pd">Default 50, up to 1,000.</p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                      </div>{" "}
                      <pre className="code sm">
                        {"curl https://api.metigan.io/api/contacts?audienceId=69f2…&status=subscribed \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                      </pre>
                    </div>
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">Response</span>
                        <span style={{ flex: "1" }}></span>
                        <span className="sc ok" style={{ height: "18px", padding: "0 6px", marginRight: "6px" }}>
                          200
                        </span>
                      </div>{" "}
                      <pre className="code sm">
                        {"{\n  "}
                        <span className="w">{'"contacts"'}</span>
                        {": [\n    {\n      "}
                        <span className="w">{'"_id"'}</span>
                        {": "}
                        <span className="s">{'"6a1f…"'}</span>
                        {",\n      "}
                        <span className="w">{'"email"'}</span>
                        {": "}
                        <span className="s">{'"ana@client.com"'}</span>
                        {",\n      "}
                        <span className="w">{'"status"'}</span>
                        {": "}
                        <span className="s">{'"subscribed"'}</span>
                        {"\n    }\n  ],\n  "}
                        <span className="w">{'"pagination"'}</span>
                        {": {\n    "}
                        <span className="w">{'"total"'}</span>
                        {": "}
                        <span className="v">{"1"}</span>
                        {",\n    "}
                        <span className="w">{'"page"'}</span>
                        {": "}
                        <span className="v">{"1"}</span>
                        {",\n    "}
                        <span className="w">{'"limit"'}</span>
                        {": "}
                        <span className="v">{"50"}</span>
                        {",\n    "}
                        <span className="w">{'"pages"'}</span>
                        {": "}
                        <span className="v">{"1"}</span>
                        {"\n  }\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="get">
                {" "}
                <h2>Get a contact</h2>{" "}
                <div className="ep">
                  <span className="m get">GET</span>https://api.metigan.io<b>{"/api/contacts/{id}"}</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"One contact by id. To find one by address, use "}
                      <span className="ic">{"GET /api/contacts/email/{email}"}</span>
                      {" with "}
                      <span className="ic">audienceId</span>.
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Path
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">id</span>
                        <span className="pt">string</span>
                        <span className="req">required</span>
                        <p className="pd">The contact id.</p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                      </div>{" "}
                      <pre className="code sm">
                        {"curl https://api.metigan.io/api/contacts/6a1f… \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="update">
                {" "}
                <h2>Update a contact</h2>{" "}
                <div className="ep">
                  <span className="m put">PATCH</span>https://api.metigan.io<b>{"/api/contacts/{id}"}</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"Changes only the fields you send. "}
                      <span className="ic">PUT</span>
                      {" works the same way. Send a standard field as "}
                      <span className="ic">""</span>
                      {" to clear it."}
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Body
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">email, firstName, lastName, phone</span>
                        <span className="pt">string</span>
                        <p className="pd">New values.</p>
                      </div>
                      <div className="param">
                        <span className="pn">company, jobTitle, website, country, city, timezone, language, birthday, notes, source, consentSource</span>
                        <span className="pt">string</span>
                        <p className="pd">Same rules as when creating.</p>
                      </div>
                      <div className="param">
                        <span className="pn">status</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          <span className="ic">subscribed</span>
                          {", "}
                          <span className="ic">unsubscribed</span>
                          {", "}
                          <span className="ic">bounced</span>
                          {" or "}
                          <span className="ic">complained</span>.
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">tags</span>
                        <span className="pt">string[]</span>
                        <p className="pd">Replaces all tags.</p>
                      </div>
                      <div className="param">
                        <span className="pn">customFields</span>
                        <span className="pt">object</span>
                        <p className="pd">
                          Replaces the whole object: send every key you want to keep. Defined keys are converted and checked as when creating.
                        </p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                      </div>{" "}
                      <pre className="code sm">
                        {"curl -X "}
                        <span className="k">{"PATCH"}</span>
                        {" https://api.metigan.io/api/contacts/6a1f… \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                        {" \\\n  -H "}
                        <span className="s">{'"Content-Type: application/json"'}</span>
                        {" \\\n  -d "}
                        <span className="s">
                          {'\'{"firstName": "Ana Maria", "jobTitle": "COO", "notes": "", "customFields": {"plan": "growth", "score": 9}}\''}
                        </span>
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="status">
                {" "}
                <h2>Subscribe or unsubscribe</h2>{" "}
                <div className="ep">
                  <span className="m post">POST</span>https://api.metigan.io<b>{"/api/contacts/{id}/unsubscribe"}</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"Sets the status in one call. "}
                      <span className="ic">/subscribe</span>
                      {" does the opposite."}
                    </p>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                      </div>{" "}
                      <pre className="code sm">
                        {"curl -X "}
                        <span className="k">{"POST"}</span>
                        {" https://api.metigan.io/api/contacts/6a1f…/unsubscribe \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="tags">
                {" "}
                <h2>Add or remove tags</h2>{" "}
                <div className="ep">
                  <span className="m post">POST</span>https://api.metigan.io<b>{"/api/contacts/{id}/tags"}</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"Adds tags and keeps the ones already there. "}
                      <span className="ic">DELETE</span>
                      {" on the same path removes the tags you send."}
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Body
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">tags</span>
                        <span className="pt">string[]</span>
                        <span className="req">required</span>
                        <p className="pd">Tags to add or remove.</p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                      </div>{" "}
                      <pre className="code sm">
                        {"curl -X "}
                        <span className="k">{"POST"}</span>
                        {" https://api.metigan.io/api/contacts/6a1f…/tags \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                        {" \\\n  -H "}
                        <span className="s">{'"Content-Type: application/json"'}</span>
                        {" \\\n  -d "}
                        <span className="s">{'\'{"tags": ["vip"]}\''}</span>
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="bulk">
                {" "}
                <h2>Import in bulk</h2>{" "}
                <div className="ep">
                  <span className="m post">POST</span>https://api.metigan.io<b>/api/contacts/bulk</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {
                        "Up to 10,000 contacts per request. An email already in the audience is updated instead of repeated; bad rows are reported and skipped, and so are "
                      }
                      <a href="#refused" className="lk">
                        addresses that can’t receive mail
                      </a>
                      .
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Body
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">audienceId</span>
                        <span className="pt">string</span>
                        <span className="req">required</span>
                        <p className="pd">Where they go.</p>
                      </div>
                      <div className="param">
                        <span className="pn">contacts</span>
                        <span className="pt">object[]</span>
                        <span className="req">required</span>
                        <p className="pd">
                          {"Each with "}
                          <span className="ic">email</span>
                          {" and optional "}
                          <span className="ic">firstName</span>
                          {", "}
                          <span className="ic">lastName</span>
                          {", "}
                          <span className="ic">phone</span>
                          {", "}
                          <span className="ic">status</span>
                          {", "}
                          <span className="ic">tags</span>
                          {" and "}
                          <span className="ic">customFields</span>. Set the other profile fields with create or update.
                        </p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                      </div>{" "}
                      <pre className="code sm">
                        {"curl -X "}
                        <span className="k">{"POST"}</span>
                        {" https://api.metigan.io/api/contacts/bulk \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                        {" \\\n  -H "}
                        <span className="s">{'"Content-Type: application/json"'}</span>
                        {" \\\n  -d "}
                        <span className="s">{'\'{"audienceId": "69f2…", "contacts": [{"email": "ana@client.com"}, {"email": "joao@store.co"}]}\''}</span>
                      </pre>
                    </div>
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">Response</span>
                        <span style={{ flex: "1" }}></span>
                        <span className="sc ok" style={{ height: "18px", padding: "0 6px", marginRight: "6px" }}>
                          201
                        </span>
                      </div>{" "}
                      <pre className="code sm">
                        {"{\n  "}
                        <span className="w">{'"success"'}</span>
                        {": "}
                        <span className="k">{"true"}</span>
                        {",\n  "}
                        <span className="w">{'"totalProcessed"'}</span>
                        {": "}
                        <span className="v">{"2"}</span>
                        {",\n  "}
                        <span className="w">{'"inserted"'}</span>
                        {": "}
                        <span className="v">{"1"}</span>
                        {",\n  "}
                        <span className="w">{'"updated"'}</span>
                        {": "}
                        <span className="v">{"1"}</span>
                        {",\n  "}
                        <span className="w">{'"failed"'}</span>
                        {": "}
                        <span className="v">{"0"}</span>
                        {",\n  "}
                        <span className="w">{'"imported"'}</span>
                        {": "}
                        <span className="v">{"2"}</span>
                        {"\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="export">
                {" "}
                <h2>Export</h2>{" "}
                <div className="ep">
                  <span className="m get">GET</span>https://api.metigan.io<b>/api/contacts/export</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      Every contact of the audience. As JSON (<span className="ic">{'{"data": [...]}'}</span>
                      {") each contact has every field, profile and custom fields included. With "}
                      <span className="ic">format=csv</span>
                      {" the file has the columns "}
                      <span className="ic">email</span>
                      {", "}
                      <span className="ic">firstName</span>
                      {", "}
                      <span className="ic">lastName</span>
                      {", "}
                      <span className="ic">status</span>
                      {" and "}
                      <span className="ic">createdAt</span>
                      {"; the dashboard export has "}
                      <a href="/audiences/contact-profile#export" className="lk">
                        every column
                      </a>
                      .
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Query
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">audienceId</span>
                        <span className="pt">string</span>
                        <p className="pd">Only this audience.</p>
                      </div>
                      <div className="param">
                        <span className="pn">format</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          <span className="ic">json</span>
                          {" (default) or "}
                          <span className="ic">csv</span>.
                        </p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                      </div>{" "}
                      <pre className="code sm">
                        {"curl https://api.metigan.io/api/contacts/export?audienceId=69f2…&format=csv \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                        {" \\\n  -o contacts.csv"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="delete">
                {" "}
                <h2>Delete a contact</h2>{" "}
                <div className="ep">
                  <span className="m del">DELETE</span>https://api.metigan.io<b>{"/api/contacts/{id}"}</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      Removes the contact for good.
                    </p>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">cURL</span>
                        <span style={{ flex: "1" }}></span>
                      </div>{" "}
                      <pre className="code sm">
                        {"curl -X "}
                        <span className="k">{"DELETE"}</span>
                        {" https://api.metigan.io/api/contacts/6a1f… \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                      </pre>
                    </div>
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">Response</span>
                        <span style={{ flex: "1" }}></span>
                        <span className="sc ok" style={{ height: "18px", padding: "0 6px", marginRight: "6px" }}>
                          200
                        </span>
                      </div>{" "}
                      <pre className="code sm">
                        {"{\n  "}
                        <span className="w">{'"success"'}</span>
                        {": "}
                        <span className="k">{"true"}</span>
                        {"\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="object">
                {" "}
                <h2>The contact object</h2>{" "}
                <p className="p">
                  {"Every endpoint that returns a contact uses this shape. Standard fields that are empty are left out. More on each field in "}
                  <a href="/audiences/contact-profile" className="lk">
                    Contact profile
                  </a>
                  .
                </p>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="lbl" style={{ margin: "0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Fields
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">_id, audienceId</span>
                        <span className="pt">string</span>
                        <p className="pd">The contact and its audience.</p>
                      </div>
                      <div className="param">
                        <span className="pn">email</span>
                        <span className="pt">string</span>
                        <p className="pd">Lower case.</p>
                      </div>
                      <div className="param">
                        <span className="pn">status</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          <span className="ic">subscribed</span>
                          {", "}
                          <span className="ic">unsubscribed</span>
                          {", "}
                          <span className="ic">bounced</span>
                          {" or "}
                          <span className="ic">complained</span>.
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">firstName, lastName, phone, company, jobTitle, city, notes</span>
                        <span className="pt">string</span>
                        <p className="pd">Text.</p>
                      </div>
                      <div className="param">
                        <span className="pn">website</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          {"With "}
                          <span className="ic">https://</span>.
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">country, timezone, language</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          <span className="ic">MZ</span>
                          {", "}
                          <span className="ic">Africa/Maputo</span>
                          {", "}
                          <span className="ic">pt</span>.
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">birthday</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          <span className="ic">1990-05-20</span>
                          {", or "}
                          <span className="ic">--05-20</span>
                          {" without a year."}
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">source, consentSource</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          {"Where the contact and its consent came from. "}
                          <span className="ic">api</span>
                          {" for contacts created with the API key."}
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">tags</span>
                        <span className="pt">string[]</span>
                        <p className="pd">Up to 50, each up to 50 characters.</p>
                      </div>
                      <div className="param">
                        <span className="pn">customFields</span>
                        <span className="pt">object</span>
                        <p className="pd">
                          {"Values by key. Defined fields hold their type: number, "}
                          <span className="ic">true</span>/<span className="ic">false</span>
                          {", "}
                          <span className="ic">"YYYY-MM-DD"</span>
                          {" for dates, the option value for a select, a list of values for a multiselect."}
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">createdAt, updatedAt</span>
                        <span className="pt">string</span>
                        <p className="pd">ISO 8601.</p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">Contact</span>
                        <span style={{ flex: "1" }}></span>
                      </div>{" "}
                      <pre className="code sm">
                        {"{\n  "}
                        <span className="w">{'"_id"'}</span>
                        {": "}
                        <span className="s">{'"6a1f…"'}</span>
                        {",\n  "}
                        <span className="w">{'"email"'}</span>
                        {": "}
                        <span className="s">{'"ana@client.com"'}</span>
                        {",\n  "}
                        <span className="w">{'"status"'}</span>
                        {": "}
                        <span className="s">{'"subscribed"'}</span>
                        {",\n  "}
                        <span className="w">{'"firstName"'}</span>
                        {": "}
                        <span className="s">{'"Ana"'}</span>
                        {",\n  "}
                        <span className="w">{'"lastName"'}</span>
                        {": "}
                        <span className="s">{'"Silva"'}</span>
                        {",\n  "}
                        <span className="w">{'"phone"'}</span>
                        {": "}
                        <span className="s">{'"+258 84 123 4567"'}</span>
                        {",\n  "}
                        <span className="w">{'"company"'}</span>
                        {": "}
                        <span className="s">{'"Loja Lda"'}</span>
                        {",\n  "}
                        <span className="w">{'"jobTitle"'}</span>
                        {": "}
                        <span className="s">{'"CEO"'}</span>
                        {",\n  "}
                        <span className="w">{'"website"'}</span>
                        {": "}
                        <span className="s">{'"https://loja.co.mz"'}</span>
                        {",\n  "}
                        <span className="w">{'"country"'}</span>
                        {": "}
                        <span className="s">{'"MZ"'}</span>
                        {",\n  "}
                        <span className="w">{'"city"'}</span>
                        {": "}
                        <span className="s">{'"Maputo"'}</span>
                        {",\n  "}
                        <span className="w">{'"timezone"'}</span>
                        {": "}
                        <span className="s">{'"Africa/Maputo"'}</span>
                        {",\n  "}
                        <span className="w">{'"language"'}</span>
                        {": "}
                        <span className="s">{'"pt"'}</span>
                        {",\n  "}
                        <span className="w">{'"birthday"'}</span>
                        {": "}
                        <span className="s">{'"1990-05-20"'}</span>
                        {",\n  "}
                        <span className="w">{'"source"'}</span>
                        {": "}
                        <span className="s">{'"api"'}</span>
                        {",\n  "}
                        <span className="w">{'"tags"'}</span>
                        {": ["}
                        <span className="s">{'"VIP"'}</span>
                        {", "}
                        <span className="s">{'"lead"'}</span>
                        {"],\n  "}
                        <span className="w">{'"customFields"'}</span>
                        {": {\n    "}
                        <span className="w">{'"nuit"'}</span>
                        {": "}
                        <span className="s">{'"400123456"'}</span>
                        {",\n    "}
                        <span className="w">{'"score"'}</span>
                        {": "}
                        <span className="v">{"8"}</span>
                        {",\n    "}
                        <span className="w">{'"plano"'}</span>
                        {": "}
                        <span className="s">{'"Pro"'}</span>
                        {",\n    "}
                        <span className="w">{'"temas"'}</span>
                        {": ["}
                        <span className="s">{'"A"'}</span>
                        {", "}
                        <span className="s">{'"B"'}</span>
                        {"],\n    "}
                        <span className="w">{'"ativo"'}</span>
                        {": "}
                        <span className="k">{"true"}</span>
                        {",\n    "}
                        <span className="w">{'"data_compra"'}</span>
                        {": "}
                        <span className="s">{'"2026-01-31"'}</span>
                        {"\n  },\n  "}
                        <span className="w">{'"audienceId"'}</span>
                        {": "}
                        <span className="s">{'"69f2…"'}</span>
                        {",\n  "}
                        <span className="w">{'"createdAt"'}</span>
                        {": "}
                        <span className="s">{'"2026-10-16T09:00:00.000Z"'}</span>
                        {",\n  "}
                        <span className="w">{'"updatedAt"'}</span>
                        {": "}
                        <span className="s">{'"2026-10-16T09:00:00.000Z"'}</span>
                        {"\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
                <h3 className="h3" id="custom-fields">
                  Custom fields
                </h3>{" "}
                <p className="p">
                  {"When a key in "}
                  <span className="ic">customFields</span>
                  {" is a field you defined in the dashboard, its value is converted to the field’s type: "}
                  <span className="ic">"8"</span>
                  {" becomes "}
                  <span className="ic">8</span>
                  {" for a number, "}
                  <span className="ic">"sim"</span>
                  {" becomes "}
                  <span className="ic">true</span>
                  {" for a boolean, "}
                  <span className="ic">"31/01/2026"</span>
                  {" becomes "}
                  <span className="ic">"2026-01-31"</span>
                  {" for a date, an option’s label becomes its value for a select, "}
                  <span className="ic">"A; B"</span>
                  {" becomes "}
                  <span className="ic">["A", "B"]</span>
                  {
                    " for a multiselect. An empty value drops the key. A value that can’t be converted is refused. Keys you haven’t defined are stored unchanged, as before."
                  }
                </p>{" "}
                <h3 className="h3" id="errors">
                  Validation errors
                </h3>{" "}
                <p className="p">
                  {"A create or update with a bad value answers "}
                  <span className="ic">400</span>
                  {" and changes nothing."}
                </p>{" "}
                <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                  <table className="err" style={{ width: "100%", borderCollapse: "collapse" }}>
                    <tbody>
                      <tr>
                        <td style={{ width: "34%" }}>
                          <span className="ic">Invalid contact field</span>
                        </td>
                        <td>
                          {"A standard field breaks its rule. "}
                          <span className="ic">message</span>
                          {" says which, like "}
                          <span className="ic">country must be a two-letter code (MZ, PT, BR…)</span>.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="ic">Invalid custom field</span>
                        </td>
                        <td>
                          {"A defined custom field got a value of the wrong type, like "}
                          <span className="ic">customFields.score: invalid value (expected a number)</span>.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="ic">Invalid customFields</span>
                        </td>
                        <td>
                          {"A key is empty, starts with "}
                          <span className="ic">$</span>
                          {" or contains "}
                          <span className="ic">.</span>.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>{" "}
                <div className="card" style={{ marginTop: "16px", overflow: "hidden" }}>
                  <div className="bar">
                    <span className="tab on">Response</span>
                    <span style={{ flex: "1" }}></span>
                    <span className="sc bad" style={{ height: "18px", padding: "0 6px", marginRight: "6px" }}>
                      400
                    </span>
                  </div>{" "}
                  <pre className="code sm">
                    {"{\n  "}
                    <span className="w">{'"error"'}</span>
                    {": "}
                    <span className="s">{'"Invalid contact field"'}</span>
                    {",\n  "}
                    <span className="w">{'"message"'}</span>
                    {": "}
                    <span className="s">{'"timezone must be an IANA name like Africa/Maputo"'}</span>
                    {"\n}"}
                  </pre>
                </div>{" "}
                <h3 className="h3" id="refused">
                  Refused addresses
                </h3>{" "}
                <p className="p">
                  {
                    "Before a contact is created (API, import, form, dashboard or integration), its address is checked. One that already bounced in this workspace, whose domain receives no mail, that is disposable or that misspells a common domain is refused: creating one contact answers "
                  }
                  <span className="ic">422</span>
                  {" with a "}
                  <span className="ic">code</span>
                  {", and bulk imports skip the address and report it. Every refusal shows in "}
                  <a href="/audiences/list-health" className="lk">
                    List health
                  </a>
                  .
                </p>{" "}
                <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                  <table className="err" style={{ width: "100%", borderCollapse: "collapse" }}>
                    <tbody>
                      <tr>
                        <td style={{ width: "34%" }}>
                          <span className="ic">invalid_email</span>
                        </td>
                        <td>
                          {"Not a valid address, like "}
                          <span className="ic">ana@</span>.
                        </td>
                      </tr>
                      <tr>
                        <td>
                          <span className="ic">email_bounced</span>
                        </td>
                        <td>The address bounced before in this workspace and can’t receive messages.</td>
                      </tr>
                      <tr>
                        <td>
                          <span className="ic">domain_no_mx</span>
                        </td>
                        <td>The domain doesn’t exist or receives no email.</td>
                      </tr>
                      <tr>
                        <td>
                          <span className="ic">disposable_email</span>
                        </td>
                        <td>A temporary (disposable) mailbox.</td>
                      </tr>
                      <tr>
                        <td>
                          <span className="ic">email_typo</span>
                        </td>
                        <td>
                          {"A misspelt common domain, like "}
                          <span className="ic">gmial.com</span>
                          {". "}
                          <span className="ic">suggestion</span>
                          {" has the probable address."}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>{" "}
                <div className="card" style={{ marginTop: "16px", overflow: "hidden" }}>
                  <div className="bar">
                    <span className="tab on">Response</span>
                    <span style={{ flex: "1" }}></span>
                    <span className="sc bad" style={{ height: "18px", padding: "0 6px", marginRight: "6px" }}>
                      422
                    </span>
                  </div>{" "}
                  <pre className="code sm">
                    {"{\n  "}
                    <span className="w">{'"success"'}</span>
                    {": "}
                    <span className="k">{"false"}</span>
                    {",\n  "}
                    <span className="w">{'"code"'}</span>
                    {": "}
                    <span className="s">{'"email_typo"'}</span>
                    {",\n  "}
                    <span className="w">{'"error"'}</span>
                    {": "}
                    <span className="s">{'"This email does not receive messages. Did you mean ana@gmail.com?"'}</span>
                    {",\n  "}
                    <span className="w">{'"suggestion"'}</span>
                    {": "}
                    <span className="s">{'"ana@gmail.com"'}</span>
                    {"\n}"}
                  </pre>
                </div>{" "}
              </section>{" "}
              <div className="pager">
                <a href="/api/get-an-email">← Get an email</a>
                <a href="/api/audiences">Audiences →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
