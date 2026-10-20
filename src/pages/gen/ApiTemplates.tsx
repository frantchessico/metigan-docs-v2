// Generated from the docs canvas board ApiTemplates.dc.html by convert.py. Edit the canvas, then regenerate.
import { Header, Sidebar } from "../../components"
import "./ApiTemplates.css"

export default function ApiTemplates() {
  return (
    <div className="pg-ApiTemplates">
      <div className="page">
        {" "}
        <Header section="api" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="api-templates" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "1100px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"API reference "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Templates</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Templates</span>
              </h1>{" "}
              <p className="lead">
                {"Templates are designed in the dashboard and read here, so you can find the "}
                <span className="ic">templateId</span>
                {" to send. Guide: "}
                <a href="/sending/templates" className="lk">
                  Templates &amp; variables
                </a>
                .
              </p>{" "}
              <section className="sec" id="list" style={{ marginTop: "36px" }}>
                {" "}
                <h2>List templates</h2>{" "}
                <div className="ep">
                  <span className="m get">GET</span>https://api.metigan.io<b>/api/templates</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      One page of your templates.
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
                        <p className="pd">Default 20, up to 100.</p>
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
                        {"curl https://api.metigan.io/api/templates?page=1&limit=20 \\\n  -H "}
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
                        <span className="w">{'"templates"'}</span>
                        {": [\n    {\n      "}
                        <span className="w">{'"id"'}</span>
                        {": "}
                        <span className="s">{'"68c4…"'}</span>
                        {",\n      "}
                        <span className="w">{'"name"'}</span>
                        {": "}
                        <span className="s">{'"Order confirmed"'}</span>
                        {",\n      "}
                        <span className="w">{'"subject"'}</span>
                        {": "}
                        <span className="s">{'"Order #{{order}} confirmed"'}</span>
                        {",\n      "}
                        <span className="w">{'"components"'}</span>
                        {": [\n        "}
                        <span className="s">{'"…"'}</span>
                        {"\n      ],\n      "}
                        <span className="w">{'"createdAt"'}</span>
                        {": "}
                        <span className="s">{'"2026-09-02T10:00:00.000Z"'}</span>
                        {",\n      "}
                        <span className="w">{'"updatedAt"'}</span>
                        {": "}
                        <span className="s">{'"2026-10-01T08:30:00.000Z"'}</span>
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
                        <span className="v">{"20"}</span>
                        {"\n  }\n}"}
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <section className="sec" id="get">
                {" "}
                <h2>Get a template</h2>{" "}
                <div className="ep">
                  <span className="m get">GET</span>https://api.metigan.io<b>{"/api/templates/{id}"}</b>
                </div>{" "}
                <div className="split">
                  {" "}
                  <div>
                    <p className="p" style={{ marginTop: "0" }}>
                      {"One template with its "}
                      <span className="ic">components</span>
                      {" and "}
                      <span className="ic">styles</span>
                      {". A missing id answers "}
                      <span className="ic">404 Template not found</span>.
                    </p>
                    <p className="lbl" style={{ margin: "22px 0 0", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
                      Path
                    </p>
                    <div style={{ marginTop: "4px" }}>
                      <div className="param">
                        <span className="pn">id</span>
                        <span className="pt">string</span>
                        <span className="req">required</span>
                        <p className="pd">The template id.</p>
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
                        {"curl https://api.metigan.io/api/templates/68c4… \\\n  -H "}
                        <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                      </pre>
                    </div>
                  </div>{" "}
                </div>{" "}
              </section>{" "}
              <div className="pager">
                <a href="/api/list-health">← List health</a>
                <a href="/api/forms">Forms →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
