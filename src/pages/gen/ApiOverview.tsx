// Generated from the docs canvas board ApiOverview.dc.html by convert.py. Edit the canvas, then regenerate.
import { Header, MobileToc, Sidebar, TocA } from "../../components"
import "./ApiOverview.css"

export default function ApiOverview() {
  return (
    <div className="pg-ApiOverview">
      <div className="page">
        {" "}
        <Header section="api" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="api" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "860px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"API reference "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Overview</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">API reference</span>
              </h1>{" "}
              <p className="lead">A JSON API over HTTPS. Every SDK calls these same routes.</p>
              <MobileToc
                items={[
                  ["base", "Base URL"],
                  ["auth", "Authentication"],
                  ["errors", "Errors"],
                  ["limits", "Rate limits"],
                  ["idem", "Idempotency"],
                  ["endpoints", "Endpoints"],
                ]}
              />{" "}
              <h2 className="h2" id="base">
                Base URL
              </h2>{" "}
              <div className="ep">
                <span className="m get" style={{ minWidth: "0" }}>
                  HTTPS
                </span>
                https://api.metigan.io
              </div>{" "}
              <p className="p">
                Send and receive JSON (<span className="ic">Content-Type: application/json</span>). Dates are ISO 8601 in UTC.
              </p>{" "}
              <h2 className="h2" id="auth">
                Authentication
              </h2>{" "}
              <p className="p">
                {"Put an API key in the "}
                <span className="ic">X-API-Key</span>
                {" header. Create keys in the dashboard under "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>API keys</b>; each belongs to one workspace.
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "30%" }}>Access</th>
                      <th>Can call</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="chip vi">Full access</span>
                      </td>
                      <td>Every route.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip gr">Sending access</span>
                      </td>
                      <td>
                        <span className="ic">/api/email/send</span>
                        {", "}
                        <span className="ic">/api/transactional/send</span>
                        {", "}
                        <span className="ic">/api/otp/send</span>
                        {" and "}
                        <span className="ic">/api/logs</span>
                        {". Anything else answers "}
                        <span className="ic">403</span>.
                      </td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <p className="p">
                {"More in "}
                <a href="/authentication" className="lk">
                  Authentication
                </a>
                .
              </p>{" "}
              <h2 className="h2" id="errors">
                Errors
              </h2>{" "}
              <p className="p">
                {"Errors use the HTTP status and a JSON body with a short "}
                <span className="ic">error</span>
                {", and often a "}
                <span className="ic">message</span>
                {" and a "}
                <span className="ic">code</span>
                {" you can show or log."}
              </p>{" "}
              <div className="split" style={{ gridTemplateColumns: "minmax(0, 1fr) minmax(0, 400px)" }}>
                {" "}
                <div className="card" style={{ overflow: "hidden" }}>
                  {" "}
                  <table className="err" style={{ width: "100%", borderCollapse: "collapse" }}>
                    <tbody>
                      <tr>
                        <td style={{ width: "72px" }}>
                          <span className="sc amb">400</span>
                        </td>
                        <td>A field is missing or invalid.</td>
                      </tr>
                      <tr>
                        <td>
                          <span className="sc amb">401</span>
                        </td>
                        <td>No API key was sent.</td>
                      </tr>
                      <tr>
                        <td>
                          <span className="sc bad">403</span>
                        </td>
                        <td>The key is invalid, can't call this route, or the sender's domain isn't verified.</td>
                      </tr>
                      <tr>
                        <td>
                          <span className="sc amb">404</span>
                        </td>
                        <td>The resource doesn't exist in this workspace.</td>
                      </tr>
                      <tr>
                        <td>
                          <span className="sc amb">409</span>
                        </td>
                        <td>A conflict, like a slug in use or a retry still running.</td>
                      </tr>
                      <tr>
                        <td>
                          <span className="sc bad">429</span>
                        </td>
                        <td>Too many requests, or a plan limit was reached.</td>
                      </tr>
                      <tr>
                        <td>
                          <span className="sc bad">5xx</span>
                        </td>
                        <td>Something failed on our side. Retry with the same idempotency key.</td>
                      </tr>
                    </tbody>
                  </table>{" "}
                </div>{" "}
                <div className="card" style={{ overflow: "hidden" }}>
                  {" "}
                  <div className="bar">
                    <span className="tab on">
                      <span className="sc bad" style={{ height: "18px", padding: "0 6px", marginRight: "6px" }}>
                        403
                      </span>
                      Example
                    </span>
                  </div>{" "}
                  <pre className="code sm">
                    {"{\n  "}
                    <span className="s">{'"success"'}</span>
                    {": "}
                    <span className="k">{"false"}</span>
                    {",\n  "}
                    <span className="s">{'"error"'}</span>
                    {": "}
                    <span className="s">{'"Domain not verified"'}</span>
                    {",\n  "}
                    <span className="s">{'"code"'}</span>
                    {": "}
                    <span className="s">{'"domain_not_verified"'}</span>
                    {",\n  "}
                    <span className="s">{'"message"'}</span>
                    {": "}
                    <span className="s">{'"The domain acme.com is not\n    verified in this account. …"'}</span>
                    {"\n}"}
                  </pre>{" "}
                </div>{" "}
              </div>{" "}
              <h2 className="h2" id="limits">
                Rate limits
              </h2>{" "}
              <div style={{ marginTop: "18px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
                {" "}
                <div className="card stat">
                  <span className="num">100 / s</span>
                  <span className="lbl">requests per workspace</span>
                </div>{" "}
                <div className="card stat">
                  <span className="num">Separate</span>
                  <span className="lbl">budget for sending routes</span>
                </div>{" "}
              </div>{" "}
              <p className="p">
                {"Every response says where you stand. Past the limit you get "}
                <span className="ic">429</span>
                {" with "}
                <span className="ic">code: "rate_limited"</span>
                {"; wait the seconds in "}
                <span className="ic">Retry-After</span>.
              </p>{" "}
              <div className="card" style={{ marginTop: "16px", overflow: "hidden" }}>
                {" "}
                <pre className="code">
                  {"X-RateLimit-Limit: "}
                  <span className="v">{"100"}</span>
                  {"\nX-RateLimit-Remaining: "}
                  <span className="v">{"97"}</span>
                  {"\nX-RateLimit-Reset: "}
                  <span className="v">{"1"}</span>
                  {"          "}
                  <span className="c">{"# seconds until it refills"}</span>
                  {"\nRetry-After: "}
                  <span className="v">{"1"}</span>
                  {"          "}
                  <span className="c">{"# only on 429"}</span>
                </pre>{" "}
              </div>{" "}
              <h2 className="h2" id="idem">
                Idempotency
              </h2>{" "}
              <p className="p">
                {"Send routes accept an "}
                <span className="ic">Idempotency-Key</span>
                {" header (or an "}
                <span className="ic">idempotencyKey</span>
                {" field). A retry with the same key doesn't send again: you get the first response back, marked "}
                <span className="ic">Idempotent-Replayed: true</span>, for 24 hours.
              </p>{" "}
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
                  {"Reusing a key with a different body answers "}
                  <span className="ic">422</span>
                  {". A retry while the first request is still running answers "}
                  <span className="ic">409</span>.
                </span>
              </div>{" "}
              <h2 className="h2" id="endpoints">
                Endpoints
              </h2>{" "}
              <div style={{ marginTop: "18px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
                {" "}
                <a href="/api/send-an-email" className="card" style={{ padding: "20px" }}>
                  <b style={{ fontWeight: "500" }}>Email</b>
                  <p className="pd">Send, transactional, OTP, and look up one email.</p>
                </a>{" "}
                <a href="/api/contacts" className="card" style={{ padding: "20px" }}>
                  <b style={{ fontWeight: "500" }}>Contacts</b>
                  <p className="pd">Create, list, update, tag, import and export.</p>
                </a>{" "}
                <a href="/api/audiences" className="card" style={{ padding: "20px" }}>
                  <b style={{ fontWeight: "500" }}>Audiences</b>
                  <p className="pd">Create, stats, merge, duplicate and clean.</p>
                </a>{" "}
                <a href="/api/templates" className="card" style={{ padding: "20px" }}>
                  <b style={{ fontWeight: "500" }}>Templates</b>
                  <p className="pd">List templates and get one by id.</p>
                </a>{" "}
                <a href="/api/forms" className="card" style={{ padding: "20px" }}>
                  <b style={{ fontWeight: "500" }}>Forms</b>
                  <p className="pd">Create, publish, analytics and submissions.</p>
                </a>{" "}
                <a href="/webhooks" className="card" style={{ padding: "20px" }}>
                  <b style={{ fontWeight: "500" }}>Webhooks</b>
                  <p className="pd">13 events, signed with HMAC-SHA256.</p>
                </a>{" "}
              </div>{" "}
              <div className="pager">
                <a href="/email-statuses">← Email statuses</a>
                <a href="/api/send-an-email">Send an email →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#base" className="toc-a on">
              Base URL
            </TocA>
            <TocA href="#auth" className="toc-a">
              Authentication
            </TocA>
            <TocA href="#errors" className="toc-a">
              Errors
            </TocA>
            <TocA href="#limits" className="toc-a">
              Rate limits
            </TocA>
            <TocA href="#idem" className="toc-a">
              Idempotency
            </TocA>
            <TocA href="#endpoints" className="toc-a">
              Endpoints
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
