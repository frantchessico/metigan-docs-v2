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
                {"People in your audiences. Every contact belongs to one audience; the same email can be in several. Guide: "}
                <a href="/audiences/contacts" className="lk">
                  Contacts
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
                      {" with the contact, or "}
                      <span className="ic">403 Contact limit reached</span>
                      {" when the plan is full."}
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
                        <p className="pd">Anything else, as key and value.</p>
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
                        <span className="s">{'\'{"email": "ana@client.com", "audienceId": "69f2…", "firstName": "Ana", "tags": ["trial"]}\''}</span>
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
                      {" works the same way."}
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
                        <p className="pd">Replaces the custom fields.</p>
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
                        <span className="s">{'\'{"firstName": "Ana Maria", "customFields": {"plan": "growth"}}\''}</span>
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
                      Up to 10,000 contacts per request. An email already in the audience is updated instead of repeated; bad rows are reported and skipped.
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
                          {" and any contact field."}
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
                      {"Every contact matching the filters, as JSON, or as a CSV file with "}
                      <span className="ic">format=csv</span>.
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
