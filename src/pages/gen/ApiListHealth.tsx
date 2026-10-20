// Generated from the docs canvas board ApiListHealth.dc.html by convert.py. Edit the canvas, then regenerate.
import { Header, Sidebar } from "../../components"
import "./ApiListHealth.css"

export default function ApiListHealth() {
  return (
    <div className="pg-ApiListHealth">
      <div className="page">
        {" "}
        <Header section="api" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="api-list-health" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "1100px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"API reference "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>List health</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">List health</span>
              </h1>{" "}
              <p className="lead">
                {"Contacts whose address bounced, the marketing hold they cause, removals you can restore and contacts that never engage. Every answer is "}
                <span className="ic">{'{"success": true, "data": …}'}</span>
                {". A read-only key can call the "}
                <span className="ic">GET</span>
                {" routes. Guide: "}
                <a href="/audiences/list-health" className="lk">
                  List health
                </a>
                .
              </p>{" "}
              <section className="sec" id="report" style={{ marginTop: "36px" }}>
                {" "}
                <h2>Get the report</h2>{" "}
                <div className="ep">
                  <span className="m get">GET</span>https://api.metigan.io<b>/api/v1/list-health</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      <span className="ic">status</span>
                      {" is "}
                      <span className="ic">blocked</span>
                      {" while "}
                      <span className="ic">dirty</span>
                      {" contacts still hold an address that bounced: marketing sends wait until you clean the list. Transactional mail is never held."}
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Response
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">status</span>
                        <span className="pt">"clean" | "blocked"</span>
                        <p className="pd">Whether marketing can send.</p>
                      </div>
                      <div className="param">
                        <span className="pn">dirty</span>
                        <span className="pt">number</span>
                        <p className="pd">
                          {"Contacts that hold a bounced address; "}
                          <span className="ic">sample</span>
                          {" shows up to 50."}
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">removed</span>
                        <span className="pt">object</span>
                        <p className="pd">
                          {"Removals of the last 30 days by reason; "}
                          <span className="ic">recent</span>
                          {" lists the newest 20."}
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">senderBlocks</span>
                        <span className="pt">object[]</span>
                        <p className="pd">
                          {"Receivers that refused your sender in the last 30 days, by domain: "}
                          <span className="ic">domain</span>
                          {", "}
                          <span className="ic">count</span>
                          {", "}
                          <span className="ic">latest</span>
                          {", "}
                          <span className="ic">reason</span>. Nobody was removed; check your sending domain.
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">rejected</span>
                        <span className="pt">object[]</span>
                        <p className="pd">
                          {"Addresses refused at entry in the last 30 days: "}
                          <span className="ic">source</span>
                          {", "}
                          <span className="ic">reason</span>
                          {", "}
                          <span className="ic">count</span>
                          {", "}
                          <span className="ic">latest</span>
                          {", "}
                          <span className="ic">samples</span>.
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">retentionDays</span>
                        <span className="pt">number</span>
                        <p className="pd">How long a removal can be restored (90).</p>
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
                        {"curl https://api.metigan.io/api/v1/list-health \\\n  -H "}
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
                        {",\n  "}
                        <span className="w">{'"data"'}</span>
                        {": {\n    "}
                        <span className="w">{'"status"'}</span>
                        {": "}
                        <span className="s">{'"blocked"'}</span>
                        {",\n    "}
                        <span className="w">{'"dirty"'}</span>
                        {": "}
                        <span className="v">{"12"}</span>
                        {",\n    "}
                        <span className="w">{'"sample"'}</span>
                        {": [\n      { "}
                        <span className="w">{'"email"'}</span>
                        {": "}
                        <span className="s">{'"old@exmaple.com"'}</span>
                        {", "}
                        <span className="w">{'"audience"'}</span>
                        {": "}
                        <span className="s">{'"Newsletter"'}</span>
                        {",\n        "}
                        <span className="w">{'"contactId"'}</span>
                        {": "}
                        <span className="s">{'"6a1f…"'}</span>
                        {", "}
                        <span className="w">{'"reason"'}</span>
                        {": "}
                        <span className="s">{'"hard_bounce"'}</span>
                        {", "}
                        <span className="w">{'"code"'}</span>
                        {": "}
                        <span className="s">{'"5.1.1"'}</span>
                        {",\n        "}
                        <span className="w">{'"bouncedAt"'}</span>
                        {": "}
                        <span className="s">{'"2026-03-02T10:00:00Z"'}</span>
                        {" }\n    ],\n    "}
                        <span className="w">{'"removed"'}</span>
                        {": { "}
                        <span className="w">{'"bounce_invalid"'}</span>
                        {": "}
                        <span className="v">{"4"}</span>
                        {", "}
                        <span className="w">{'"bounce_soft"'}</span>
                        {": "}
                        <span className="v">{"1"}</span>
                        {" },\n    "}
                        <span className="w">{'"recent"'}</span>
                        {": [ … ],\n    "}
                        <span className="w">{'"senderBlocks"'}</span>
                        {": [\n      { "}
                        <span className="w">{'"domain"'}</span>
                        {": "}
                        <span className="s">{'"outlook.com"'}</span>
                        {", "}
                        <span className="w">{'"count"'}</span>
                        {": "}
                        <span className="v">{"3"}</span>
                        {", "}
                        <span className="w">{'"latest"'}</span>
                        {": "}
                        <span className="s">{'"2026-10-20T08:12:00Z"'}</span>
                        {",\n        "}
                        <span className="w">{'"reason"'}</span>
                        {": "}
                        <span className="s">{'"550 5.7.1 … blocked using Spamhaus"'}</span>
                        {" }\n    ],\n    "}
                        <span className="w">{'"rejected"'}</span>
                        {": [\n      { "}
                        <span className="w">{'"source"'}</span>
                        {": "}
                        <span className="s">{'"form"'}</span>
                        {", "}
                        <span className="w">{'"reason"'}</span>
                        {": "}
                        <span className="s">{'"typo"'}</span>
                        {", "}
                        <span className="w">{'"count"'}</span>
                        {": "}
                        <span className="v">{"2"}</span>
                        {",\n        "}
                        <span className="w">{'"latest"'}</span>
                        {": "}
                        <span className="s">{'"2026-10-19T17:40:00Z"'}</span>
                        {", "}
                        <span className="w">{'"samples"'}</span>
                        {": [ … ] }\n    ],\n    "}
                        <span className="w">{'"retentionDays"'}</span>
                        {": "}
                        <span className="v">{"90"}</span>
                        {",\n    "}
                        <span className="w">{'"checkedAt"'}</span>
                        {": "}
                        <span className="s">{'"2026-10-21T09:00:00Z"'}</span>
                        {"\n  }\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="dirty">
                {" "}
                <h2>List the contacts that hold sending</h2>{" "}
                <div className="ep">
                  <span className="m get">GET</span>https://api.metigan.io<b>/api/v1/list-health/dirty</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      Contacts still in an audience whose address is suppressed for a bounce, with the bounce that caused it.
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Query
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">limit</span>
                        <span className="pt">number</span>
                        <p className="pd">1 to 1,000. Default 200.</p>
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
                        {"curl "}
                        <span className="s">{'"https://api.metigan.io/api/v1/list-health/dirty?limit=100"'}</span>
                        {" \\\n  -H "}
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
                        {",\n  "}
                        <span className="w">{'"data"'}</span>
                        {": {\n    "}
                        <span className="w">{'"total"'}</span>
                        {": "}
                        <span className="v">{"12"}</span>
                        {",\n    "}
                        <span className="w">{'"contacts"'}</span>
                        {": [\n      { "}
                        <span className="w">{'"email"'}</span>
                        {": "}
                        <span className="s">{'"old@exmaple.com"'}</span>
                        {", "}
                        <span className="w">{'"audience"'}</span>
                        {": "}
                        <span className="s">{'"Newsletter"'}</span>
                        {", "}
                        <span className="w">{'"contactId"'}</span>
                        {": "}
                        <span className="s">{'"6a1f…"'}</span>
                        {",\n        "}
                        <span className="w">{'"reason"'}</span>
                        {": "}
                        <span className="s">{'"hard_bounce"'}</span>
                        {", "}
                        <span className="w">{'"code"'}</span>
                        {": "}
                        <span className="s">{'"5.1.1"'}</span>
                        {",\n        "}
                        <span className="w">{'"diagnostic"'}</span>
                        {": "}
                        <span className="s">{'"550 5.1.1 User unknown"'}</span>
                        {", "}
                        <span className="w">{'"bouncedAt"'}</span>
                        {": "}
                        <span className="s">{'"2026-03-02T10:00:00Z"'}</span>
                        {" }\n    ]\n  }\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="clean">
                {" "}
                <h2>Clean the list</h2>{" "}
                <div className="ep">
                  <span className="m post">POST</span>https://api.metigan.io<b>/api/v1/list-health/clean</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"Removes every contact whose address bounced from all audiences, keeping a copy of each for 90 days, and sends "}
                      <a href="/webhooks#contact-removed" className="lk">
                        contact.removed
                      </a>
                      {" for each address. Held marketing sends then start. One call removes up to 5,000 contacts: call again while "}
                      <span className="ic">clean</span>
                      {" is "}
                      <span className="ic">false</span>.
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Response
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">addresses</span>
                        <span className="pt">number</span>
                        <p className="pd">Addresses removed.</p>
                      </div>
                      <div className="param">
                        <span className="pn">contacts</span>
                        <span className="pt">number</span>
                        <p className="pd">Contacts removed (one per audience).</p>
                      </div>
                      <div className="param">
                        <span className="pn">clean</span>
                        <span className="pt">boolean</span>
                        <p className="pd">Nothing left to clean.</p>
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
                        {" https://api.metigan.io/api/v1/list-health/clean \\\n  -H "}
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
                        {",\n  "}
                        <span className="w">{'"data"'}</span>
                        {": { "}
                        <span className="w">{'"addresses"'}</span>
                        {": "}
                        <span className="v">{"9"}</span>
                        {", "}
                        <span className="w">{'"contacts"'}</span>
                        {": "}
                        <span className="v">{"12"}</span>
                        {", "}
                        <span className="w">{'"clean"'}</span>
                        {": "}
                        <span className="k">{"true"}</span>
                        {" }\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="removals">
                {" "}
                <h2>List removals</h2>{" "}
                <div className="ep">
                  <span className="m get">GET</span>https://api.metigan.io<b>/api/v1/list-health/removals</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      Removed addresses, newest first.
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Query
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">reason</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          <span className="ic">bounce_invalid</span>
                          {", "}
                          <span className="ic">bounce_soft</span>
                          {", "}
                          <span className="ic">cleanup</span>
                          {" or "}
                          <span className="ic">inactive</span>. All when left out.
                        </p>
                      </div>
                      <div className="param">
                        <span className="pn">page</span>
                        <span className="pt">number</span>
                        <p className="pd">From 1.</p>
                      </div>
                      <div className="param">
                        <span className="pn">limit</span>
                        <span className="pt">number</span>
                        <p className="pd">1 to 200. Default 20.</p>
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
                        {"curl "}
                        <span className="s">{'"https://api.metigan.io/api/v1/list-health/removals?reason=bounce_invalid&page=1&limit=20"'}</span>
                        {" \\\n  -H "}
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
                        {",\n  "}
                        <span className="w">{'"data"'}</span>
                        {": {\n    "}
                        <span className="w">{'"removals"'}</span>
                        {": [\n      {\n        "}
                        <span className="w">{'"id"'}</span>
                        {": "}
                        <span className="s">{'"6ad3a91c2be4f10012cd5e71"'}</span>
                        {",\n        "}
                        <span className="w">{'"email"'}</span>
                        {": "}
                        <span className="s">{'"jane@exmaple.com"'}</span>
                        {",\n        "}
                        <span className="w">{'"reason"'}</span>
                        {": "}
                        <span className="s">{'"bounce_invalid"'}</span>
                        {",\n        "}
                        <span className="w">{'"category"'}</span>
                        {": "}
                        <span className="s">{'"invalid"'}</span>
                        {",\n        "}
                        <span className="w">{'"code"'}</span>
                        {": "}
                        <span className="s">{'"5.1.1"'}</span>
                        {",\n        "}
                        <span className="w">{'"diagnostic"'}</span>
                        {": "}
                        <span className="s">{'"550 5.1.1 User unknown"'}</span>
                        {",\n        "}
                        <span className="w">{'"actor"'}</span>
                        {": "}
                        <span className="s">{'"system"'}</span>
                        {",\n        "}
                        <span className="w">{'"audiences"'}</span>
                        {": ["}
                        <span className="s">{'"Newsletter"'}</span>
                        {", "}
                        <span className="s">{'"Customers"'}</span>
                        {"],\n        "}
                        <span className="w">{'"contacts"'}</span>
                        {": "}
                        <span className="v">{"2"}</span>
                        {",\n        "}
                        <span className="w">{'"restorable"'}</span>
                        {": "}
                        <span className="k">{"true"}</span>
                        {",\n        "}
                        <span className="w">{'"expiresAt"'}</span>
                        {": "}
                        <span className="s">{'"2027-01-13T12:00:00Z"'}</span>
                        {",\n        "}
                        <span className="w">{'"createdAt"'}</span>
                        {": "}
                        <span className="s">{'"2026-10-15T12:00:00Z"'}</span>
                        {"\n      }\n    ],\n    "}
                        <span className="w">{'"total"'}</span>
                        {": "}
                        <span className="v">{"1"}</span>
                        {", "}
                        <span className="w">{'"page"'}</span>
                        {": "}
                        <span className="v">{"1"}</span>
                        {", "}
                        <span className="w">{'"limit"'}</span>
                        {": "}
                        <span className="v">{"20"}</span>
                        {"\n  }\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="restore">
                {" "}
                <h2>Restore a removal</h2>{" "}
                <div className="ep">
                  <span className="m post">POST</span>https://api.metigan.io<b>{"/api/v1/list-health/removals/{id}/restore"}</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      Puts the contacts back in their audiences (skipping an audience that has the address again or no longer exists) and lifts the bounce
                      suppression. Do it only when the address works again: one that bounces after a restore is removed for good.
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Body
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">reason</span>
                        <span className="pt">string</span>
                        <p className="pd">
                          {"Why the address is good again, like "}
                          <span className="ic">fixed</span>
                          {" or "}
                          <span className="ic">mistake</span>. Up to 500 characters, kept with the restore.
                        </p>
                      </div>
                    </div>{" "}
                    <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                      <table className="err" style={{ width: "100%", borderCollapse: "collapse" }}>
                        <tbody>
                          <tr>
                            <td style={{ width: "120px" }}>
                              <span className="sc amb">404</span>
                            </td>
                            <td>
                              <span className="ic">not_found</span>: no such removal in this workspace.
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <span className="sc amb">409</span>
                            </td>
                            <td>
                              <span className="ic">already_restored</span>
                              {", or "}
                              <span className="ic">not_restorable</span>: the address bounced again after an earlier restore.
                            </td>
                          </tr>
                          <tr>
                            <td>
                              <span className="sc bad">410</span>
                            </td>
                            <td>
                              <span className="ic">expired</span>: older than 90 days.
                            </td>
                          </tr>
                        </tbody>
                      </table>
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
                        {" https://api.metigan.io/api/v1/list-health/removals/6ad3a91c2be4f10012cd5e71/restore \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                        {" \\\n  -H "}
                        <span className="s">{'"Content-Type: application/json"'}</span>
                        {" \\\n  -d "}
                        <span className="s">{'\'{"reason": "fixed"}\''}</span>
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
                        {",\n  "}
                        <span className="w">{'"data"'}</span>
                        {": { "}
                        <span className="w">{'"email"'}</span>
                        {": "}
                        <span className="s">{'"jane@exmaple.com"'}</span>
                        {", "}
                        <span className="w">{'"contacts"'}</span>
                        {": "}
                        <span className="v">{"2"}</span>
                        {" }\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="inactive">
                {" "}
                <h2>List inactive contacts</h2>{" "}
                <div className="ep">
                  <span className="m get">GET</span>https://api.metigan.io<b>/api/v1/list-health/inactive</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      Contacts that got at least 3 emails in the period (<span className="ic">minSent</span>) and opened or clicked none. Someone whose first
                      email of the period is less than 30 days old is not counted yet.
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Query
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">months</span>
                        <span className="pt">number</span>
                        <p className="pd">1 to 24. Default 6.</p>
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
                        {"curl "}
                        <span className="s">{'"https://api.metigan.io/api/v1/list-health/inactive?months=6"'}</span>
                        {" \\\n  -H "}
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
                        {",\n  "}
                        <span className="w">{'"data"'}</span>
                        {": {\n    "}
                        <span className="w">{'"contacts"'}</span>
                        {": [\n      { "}
                        <span className="w">{'"email"'}</span>
                        {": "}
                        <span className="s">{'"quiet@client.com"'}</span>
                        {", "}
                        <span className="w">{'"sent"'}</span>
                        {": "}
                        <span className="v">{"7"}</span>
                        {",\n        "}
                        <span className="w">{'"firstSent"'}</span>
                        {": "}
                        <span className="s">{'"2026-05-02T09:00:00Z"'}</span>
                        {", "}
                        <span className="w">{'"lastSent"'}</span>
                        {": "}
                        <span className="s">{'"2026-10-01T09:00:00Z"'}</span>
                        {",\n        "}
                        <span className="w">{'"audiences"'}</span>
                        {": ["}
                        <span className="s">{'"Newsletter"'}</span>
                        {"] }\n    ],\n    "}
                        <span className="w">{'"total"'}</span>
                        {": "}
                        <span className="v">{"1"}</span>
                        {",\n    "}
                        <span className="w">{'"minSent"'}</span>
                        {": "}
                        <span className="v">{"3"}</span>
                        {"\n  }\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="remove-inactive">
                {" "}
                <h2>Remove inactive contacts</h2>{" "}
                <div className="ep">
                  <span className="m post">POST</span>https://api.metigan.io<b>/api/v1/list-health/inactive/remove</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      Removes the given addresses from all audiences, but only those still inactive now (someone who just opened is kept). Each one can be
                      restored for 90 days.
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Body
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">emails</span>
                        <span className="pt">string[]</span>
                        <span className="req">required</span>
                        <p className="pd">1 to 5,000 addresses, from the list above.</p>
                      </div>
                      <div className="param">
                        <span className="pn">months</span>
                        <span className="pt">number</span>
                        <p className="pd">The period they were checked with.</p>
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
                        {" https://api.metigan.io/api/v1/list-health/inactive/remove \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                        {" \\\n  -H "}
                        <span className="s">{'"Content-Type: application/json"'}</span>
                        {" \\\n  -d "}
                        <span className="s">{'\'{"emails": ["quiet@client.com"], "months": 6}\''}</span>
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
                        {",\n  "}
                        <span className="w">{'"data"'}</span>
                        {": { "}
                        <span className="w">{'"addresses"'}</span>
                        {": "}
                        <span className="v">{"1"}</span>
                        {", "}
                        <span className="w">{'"contacts"'}</span>
                        {": "}
                        <span className="v">{"1"}</span>
                        {", "}
                        <span className="w">{'"clean"'}</span>
                        {": "}
                        <span className="k">{"false"}</span>
                        {" }\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="send-hold">
                {" "}
                <h2>Marketing sends on a dirty list</h2>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"While "}
                      <span className="ic">status</span>
                      {" is "}
                      <span className="ic">blocked</span>
                      {", "}
                      <a href="/api/send-an-email" className="lk">
                        POST /api/email/send
                      </a>
                      {" with "}
                      <span className="ic">type: "marketing"</span>
                      {" answers "}
                      <span className="ic">409</span>
                      {". Campaigns, sequences and A/B tests don’t fail: they wait with the reason "}
                      <span className="ic">List cleanup required</span>
                      {" and start after the cleanup. Transactional and OTP mail always goes out."}
                    </p>
                  </div>{" "}
                  <div className="stick">
                    <div className="card" style={{ overflow: "hidden" }}>
                      <div className="bar">
                        <span className="tab on">Response</span>
                        <span style={{ flex: "1" }}></span>
                        <span className="sc amb" style={{ height: "18px", padding: "0 6px", marginRight: "6px" }}>
                          409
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
                        <span className="s">{'"list_cleanup_required"'}</span>
                        {",\n  "}
                        <span className="w">{'"error"'}</span>
                        {": "}
                        <span className="s">{'"List cleanup required"'}</span>
                        {",\n  "}
                        <span className="w">{'"message"'}</span>
                        {": "}
                        <span className="s">
                          {
                            '"12 contacts in your audiences already bounced. Clean the list (POST /api/v1/list-health/clean or Contacts → List health) before sending marketing email."'
                          }
                        </span>
                        {",\n  "}
                        <span className="w">{'"dirtyContacts"'}</span>
                        {": "}
                        <span className="v">{"12"}</span>
                        {"\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <div className="pager">
                <a href="/api/audiences">← Audiences</a>
                <a href="/api/templates">Templates →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
