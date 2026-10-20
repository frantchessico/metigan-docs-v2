// Generated from the docs canvas board ApiAudiences.dc.html by convert.py. Edit the canvas, then regenerate.
import { Header, Sidebar } from "../../components"
import "./ApiAudiences.css"

export default function ApiAudiences() {
  return (
    <div className="pg-ApiAudiences">
      <div className="page">
        {" "}
        <Header section="api" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="api-audiences" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "1100px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"API reference "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Audiences</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Audiences</span>
              </h1>{" "}
              <p className="lead">
                {"Lists of contacts you email together. Guide: "}
                <a href="/audiences/audiences" className="lk">
                  Audiences
                </a>
                .
              </p>{" "}
              <section className="sec" id="create" style={{ marginTop: "36px" }}>
                {" "}
                <h2>Create an audience</h2>{" "}
                <div className="ep">
                  <span className="m post">POST</span>https://api.metigan.io<b>/api/audiences</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"Answers "}
                      <span className="ic">201</span>
                      {" with the audience and its "}
                      <span className="ic">count</span>.
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Body
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">name</span>
                        <span className="pt">string</span>
                        <span className="req">required</span>
                        <p className="pd">A name you will recognise.</p>
                      </div>
                      <div className="param">
                        <span className="pn">description</span>
                        <span className="pt">string</span>
                        <p className="pd">What it is for.</p>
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
                        {" https://api.metigan.io/api/audiences \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                        {" \\\n  -H "}
                        <span className="s">{'"Content-Type: application/json"'}</span>
                        {" \\\n  -d "}
                        <span className="s">{'\'{"name": "Newsletter", "description": "Monthly product news"}\''}</span>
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
                        <span className="s">{'"69f2…"'}</span>
                        {",\n  "}
                        <span className="w">{'"name"'}</span>
                        {": "}
                        <span className="s">{'"Newsletter"'}</span>
                        {",\n  "}
                        <span className="w">{'"description"'}</span>
                        {": "}
                        <span className="s">{'"Monthly product news"'}</span>
                        {",\n  "}
                        <span className="w">{'"createdAt"'}</span>
                        {": "}
                        <span className="s">{'"2026-10-01T12:00:00.000Z"'}</span>
                        {",\n  "}
                        <span className="w">{'"updatedAt"'}</span>
                        {": "}
                        <span className="s">{'"2026-10-16T09:00:00.000Z"'}</span>
                        {",\n  "}
                        <span className="w">{'"count"'}</span>
                        {": "}
                        <span className="v">{"0"}</span>
                        {"\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="list">
                {" "}
                <h2>List audiences</h2>{" "}
                <div className="ep">
                  <span className="m get">GET</span>https://api.metigan.io<b>/api/audiences</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"One page of audiences, each with its "}
                      <span className="ic">count</span>
                      {". Search by name with "}
                      <span className="ic">GET /api/audiences/search?q=</span>.
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Query
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">page</span>
                        <span className="pt">integer</span>
                        <p className="pd">Default 1.</p>
                      </div>
                      <div className="param">
                        <span className="pn">limit</span>
                        <span className="pt">integer</span>
                        <p className="pd">Page size.</p>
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
                        {"curl https://api.metigan.io/api/audiences?page=1 \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="get">
                {" "}
                <h2>Get an audience</h2>{" "}
                <div className="ep">
                  <span className="m get">GET</span>https://api.metigan.io<b>{"/api/audiences/{id}"}</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      The audience and a page of its contacts.
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Path
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">id</span>
                        <span className="pt">string</span>
                        <span className="req">required</span>
                        <p className="pd">The audience id.</p>
                      </div>
                    </div>
                  </div>{" "}
                  <div className="stick">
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
                        <span className="w">{'"_id"'}</span>
                        {": "}
                        <span className="s">{'"69f2…"'}</span>
                        {",\n  "}
                        <span className="w">{'"name"'}</span>
                        {": "}
                        <span className="s">{'"Newsletter"'}</span>
                        {",\n  "}
                        <span className="w">{'"description"'}</span>
                        {": "}
                        <span className="s">{'"Monthly product news"'}</span>
                        {",\n  "}
                        <span className="w">{'"createdAt"'}</span>
                        {": "}
                        <span className="s">{'"2026-10-01T12:00:00.000Z"'}</span>
                        {",\n  "}
                        <span className="w">{'"updatedAt"'}</span>
                        {": "}
                        <span className="s">{'"2026-10-16T09:00:00.000Z"'}</span>
                        {",\n  "}
                        <span className="w">{'"count"'}</span>
                        {": "}
                        <span className="v">{"1240"}</span>
                        {",\n  "}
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
                        {"\n    }\n  ]\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="update">
                {" "}
                <h2>Update an audience</h2>{" "}
                <div className="ep">
                  <span className="m put">PATCH</span>https://api.metigan.io<b>{"/api/audiences/{id}"}</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"Rename it or change its description. "}
                      <span className="ic">PUT</span>
                      {" works the same way. "}
                      <span className="ic">DELETE</span>
                      {" on this path deletes it."}
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Body
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">name</span>
                        <span className="pt">string</span>
                        <p className="pd">New name.</p>
                      </div>
                      <div className="param">
                        <span className="pn">description</span>
                        <span className="pt">string</span>
                        <p className="pd">New description.</p>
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
                        {" https://api.metigan.io/api/audiences/69f2… \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                        {" \\\n  -H "}
                        <span className="s">{'"Content-Type: application/json"'}</span>
                        {" \\\n  -d "}
                        <span className="s">{'\'{"name": "Monthly newsletter"}\''}</span>
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="stats">
                {" "}
                <h2>Audience stats</h2>{" "}
                <div className="ep">
                  <span className="m get">GET</span>https://api.metigan.io<b>{"/api/audiences/{id}/stats"}</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"Contacts by status. For the total alone, "}
                      <span className="ic">{"GET /api/audiences/{id}/count"}</span>
                      {" returns "}
                      <span className="ic">{'{ "count": … }'}</span>.
                    </p>
                  </div>{" "}
                  <div className="stick">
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
                        <span className="w">{'"audienceId"'}</span>
                        {": "}
                        <span className="s">{'"69f2…"'}</span>
                        {",\n  "}
                        <span className="w">{'"name"'}</span>
                        {": "}
                        <span className="s">{'"Newsletter"'}</span>
                        {",\n  "}
                        <span className="w">{'"total"'}</span>
                        {": "}
                        <span className="v">{"1240"}</span>
                        {",\n  "}
                        <span className="w">{'"subscribed"'}</span>
                        {": "}
                        <span className="v">{"1180"}</span>
                        {",\n  "}
                        <span className="w">{'"unsubscribed"'}</span>
                        {": "}
                        <span className="v">{"41"}</span>
                        {",\n  "}
                        <span className="w">{'"pending"'}</span>
                        {": "}
                        <span className="v">{"0"}</span>
                        {",\n  "}
                        <span className="w">{'"bounced"'}</span>
                        {": "}
                        <span className="v">{"16"}</span>
                        {",\n  "}
                        <span className="w">{'"complained"'}</span>
                        {": "}
                        <span className="v">{"3"}</span>
                        {",\n  "}
                        <span className="w">{'"growthRate"'}</span>
                        {": "}
                        <span className="v">{"4.2"}</span>
                        {",\n  "}
                        <span className="w">{'"subscriptionRate"'}</span>
                        {": "}
                        <span className="s">{'"95.16"'}</span>
                        {"\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="merge">
                {" "}
                <h2>Merge audiences</h2>{" "}
                <div className="ep">
                  <span className="m post">POST</span>https://api.metigan.io<b>/api/audiences/merge</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      Moves every contact from the source into the target, then deletes the source. Answers with the target audience.
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Body
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">sourceAudienceId</span>
                        <span className="pt">string</span>
                        <span className="req">required</span>
                        <p className="pd">Emptied and deleted.</p>
                      </div>
                      <div className="param">
                        <span className="pn">targetAudienceId</span>
                        <span className="pt">string</span>
                        <span className="req">required</span>
                        <p className="pd">Receives the contacts.</p>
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
                        {" https://api.metigan.io/api/audiences/merge \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                        {" \\\n  -H "}
                        <span className="s">{'"Content-Type: application/json"'}</span>
                        {" \\\n  -d "}
                        <span className="s">{'\'{"sourceAudienceId": "6a00…", "targetAudienceId": "69f2…"}\''}</span>
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="duplicate">
                {" "}
                <h2>Duplicate an audience</h2>{" "}
                <div className="ep">
                  <span className="m post">POST</span>https://api.metigan.io<b>{"/api/audiences/{id}/duplicate"}</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"Copies the audience and its contacts. Answers "}
                      <span className="ic">201</span>
                      {" with the copy."}
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Body
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">name</span>
                        <span className="pt">string</span>
                        <p className="pd">Name of the copy.</p>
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
                        {" https://api.metigan.io/api/audiences/69f2…/duplicate \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                        {" \\\n  -H "}
                        <span className="s">{'"Content-Type: application/json"'}</span>
                        {" \\\n  -d "}
                        <span className="s">{'\'{"name": "Newsletter (copy)"}\''}</span>
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="clean">
                {" "}
                <h2>Clean an audience</h2>{" "}
                <div className="ep">
                  <span className="m post">POST</span>https://api.metigan.io<b>{"/api/audiences/{id}/clean"}</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      Deletes the contacts that unsubscribed or bounced.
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
                        {" https://api.metigan.io/api/audiences/69f2…/clean \\\n  -H "}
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
                        <span className="w">{'"removed"'}</span>
                        {": "}
                        <span className="v">{"57"}</span>
                        {"\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <div className="pager">
                <a href="/api/contacts">← Contacts</a>
                <a href="/api/list-health">List health →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
