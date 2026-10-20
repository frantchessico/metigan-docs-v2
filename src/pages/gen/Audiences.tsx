// Generated from the docs canvas board Audiences.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./Audiences.css"

export default function Audiences() {
  return (
    <div className="pg-Audiences">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="audiences" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Audiences "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Audiences</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Audiences</span>
              </h1>{" "}
              <p className="lead">
                An audience is a list of contacts you email together: customers, a newsletter, a waitlist. Each one keeps its own contacts and counts.
              </p>
              <MobileToc
                items={[
                  ["create", "Create an audience"],
                  ["stats", "See how it is doing"],
                  ["tidy", "Keep it tidy"],
                  ["routes", "All routes"],
                ]}
              />{" "}
              <h2 className="h2" id="create">
                Create an audience
              </h2>{" "}
              <TabCard k="Audiences#0" labels={["Node.js", "Go", "Python", "PHP", "cURL"]} initial={0}>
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
                      {" audience = "}
                      <span className="k">{"await"}</span>
                      {" metigan.audiences."}
                      <span className="w">{"create"}</span>
                      {"({\n  name: "}
                      <span className="s">{"'Newsletter'"}</span>
                      {",\n  description: "}
                      <span className="s">{"'Monthly product news'"}</span>
                      {",\n});\n\n"}
                      <span className="c">{"// audience._id → use it as audienceId when adding contacts"}</span>
                    </TabBody>
                  </pre>{" "}
                </div>
              </TabCard>{" "}
              <p className="p">
                {"Every audience comes back with its "}
                <span className="ic">_id</span>
                {", "}
                <span className="ic">name</span>
                {" and "}
                <span className="ic">count</span>, the number of contacts in it.
              </p>{" "}
              <h2 className="h2" id="stats">
                See how it is doing
              </h2>{" "}
              <p className="p">
                <span className="ic">{"GET /api/audiences/{id}/stats"}</span>
                {" breaks the audience down by contact status."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", padding: "20px" }}>
                {" "}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "18px 12px" }}>
                  {" "}
                  <div>
                    <span className="lbl">total</span>
                  </div>{" "}
                  <div>
                    <span className="chip ok">subscribed</span>
                  </div>{" "}
                  <div>
                    <span className="chip gr">unsubscribed</span>
                  </div>{" "}
                  <div>
                    <span className="chip bad">bounced</span>
                  </div>{" "}
                  <div>
                    <span className="chip amb">complained</span>
                  </div>{" "}
                  <div>
                    <span className="lbl">subscriptionRate</span>
                  </div>{" "}
                </div>{" "}
              </div>{" "}
              <p className="p">
                {"For a quick number, "}
                <span className="ic">{"GET /api/audiences/{id}/count"}</span>
                {" returns just "}
                <span className="ic">{'{ "count": … }'}</span>.
              </p>{" "}
              <h2 className="h2" id="tidy">
                Keep it tidy
              </h2>{" "}
              <div style={{ marginTop: "18px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px" }}>
                {" "}
                <div className="card" style={{ padding: "20px" }}>
                  <b style={{ fontWeight: "500" }}>Clean</b>
                  <p className="p" style={{ fontSize: "14px" }}>
                    {"Removes contacts that unsubscribed or bounced. Returns how many with "}
                    <span className="ic">removed</span>
                    {". Bounced addresses already leave every audience by themselves: see "}
                    <a href="/audiences/list-health" className="lk">
                      List health
                    </a>
                    .
                  </p>
                </div>{" "}
                <div className="card" style={{ padding: "20px" }}>
                  <b style={{ fontWeight: "500" }}>Merge</b>
                  <p className="p" style={{ fontSize: "14px" }}>
                    Moves every contact from one audience into another, then deletes the first.
                  </p>
                </div>{" "}
                <div className="card" style={{ padding: "20px" }}>
                  <b style={{ fontWeight: "500" }}>Duplicate</b>
                  <p className="p" style={{ fontSize: "14px" }}>
                    {"Copies an audience and its contacts under a new "}
                    <span className="ic">name</span>.
                  </p>
                </div>{" "}
              </div>{" "}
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
                <span>Merge can't be undone: the source audience is gone once its contacts move.</span>
              </div>{" "}
              <h2 className="h2" id="routes">
                All routes
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="route">
                  <span className="m post">POST</span>
                  <code>/api/audiences</code>
                  <span>Create</span>
                </div>{" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>/api/audiences</code>
                  <span>
                    {"List, with "}
                    <span className="ic">page</span>
                    {" and "}
                    <span className="ic">limit</span>
                  </span>
                </div>{" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>/api/audiences/search?q=</code>
                  <span>Search by name</span>
                </div>{" "}
                <div className="route">
                  <span className="m get">GET</span>
                  <code>{"/api/audiences/{id}"}</code>
                  <span>One audience and its contacts</span>
                </div>{" "}
                <div className="route">
                  <span className="m put">PATCH</span>
                  <code>{"/api/audiences/{id}"}</code>
                  <span>Rename or describe</span>
                </div>{" "}
                <div className="route">
                  <span className="m del">DELETE</span>
                  <code>{"/api/audiences/{id}"}</code>
                  <span>Delete</span>
                </div>{" "}
                <div className="route">
                  <span className="m post">POST</span>
                  <code>/api/audiences/merge</code>
                  <span>
                    <span className="ic">sourceAudienceId</span>
                    {" into "}
                    <span className="ic">targetAudienceId</span>
                  </span>
                </div>{" "}
                <div className="route">
                  <span className="m post">POST</span>
                  <code>{"/api/audiences/{id}/duplicate"}</code>
                  <Copy>Copy</Copy>
                </div>{" "}
                <div className="route">
                  <span className="m post">POST</span>
                  <code>{"/api/audiences/{id}/clean"}</code>
                  <span>Remove unsubscribed and bounced</span>
                </div>{" "}
              </div>{" "}
              <p className="p">
                {"Request and response details are in the "}
                <a href="/api/audiences" className="lk">
                  API reference
                </a>
                .
              </p>{" "}
              <div className="pager">
                <a href="/audiences/contact-profile">← Contact profile</a>
                <a href="/audiences/list-health">List health →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#create" className="toc-a on">
              Create an audience
            </TocA>
            <TocA href="#stats" className="toc-a">
              See how it is doing
            </TocA>
            <TocA href="#tidy" className="toc-a">
              Keep it tidy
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
