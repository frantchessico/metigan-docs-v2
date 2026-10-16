// Generated from the docs canvas board Statuses.dc.html by convert.py. Edit the canvas, then regenerate.
import { Header, MobileToc, Sidebar, TocA } from "../../components"
import "./Statuses.css"

export default function Statuses() {
  return (
    <div className="pg-Statuses">
      <div className="page">
        {" "}
        <Header section="webhooks" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="statuses" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Events "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Email statuses</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Email statuses</span>
              </h1>{" "}
              <p className="lead">
                {"Every email you send has one status, from the moment it leaves Metigan to the moment it lands, or doesn't. Follow it by its "}
                <span className="ic">emailId</span>.
              </p>
              <MobileToc
                items={[
                  ["flow", "How an email moves"],
                  ["list", "The five statuses"],
                  ["engagement", "Opens and clicks"],
                  ["check", "Check one email"],
                ]}
              />{" "}
              <h2 className="h2" id="flow">
                How an email moves
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", padding: "28px 24px" }}>
                {" "}
                <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                  {" "}
                  <span className="chip gr">sent</span>
                  <span className="lbl">→</span>
                  <span className="chip ok">delivered</span>
                  <span className="lbl">→</span>
                  <span className="chip vi">opened</span>{" "}
                </div>{" "}
                <div
                  style={{
                    marginTop: "18px",
                    paddingTop: "18px",
                    borderTop: "1px dashed rgba(255,255,255,.08)",
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    flexWrap: "wrap",
                  }}
                >
                  {" "}
                  <span className="lbl" style={{ marginRight: "4px" }}>
                    or it stops at
                  </span>
                  <span className="chip bad">bounced</span>
                  <span className="chip bad">failed</span>{" "}
                </div>{" "}
              </div>{" "}
              <h2 className="h2" id="list">
                The five statuses
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "24%" }}>Status</th>
                      <th>What it means</th>
                      <th style={{ width: "26%" }}>Webhook</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="chip gr">sent</span>
                      </td>
                      <td>Metigan handed the email to the recipient's mail server.</td>
                      <td>
                        <span className="ic">email.sent</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip ok">delivered</span>
                      </td>
                      <td>The mail server accepted it.</td>
                      <td>
                        <span className="ic">email.delivered</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip vi">opened</span>
                      </td>
                      <td>The recipient opened it at least once.</td>
                      <td>
                        <span className="ic">email.opened</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip bad">bounced</span>
                      </td>
                      <td>
                        {"The server refused it, for example an address that doesn't exist. "}
                        <span className="ic">bounceReason</span>
                        {" says why."}
                      </td>
                      <td>
                        <span className="ic">email.bounced</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="chip bad">failed</span>
                      </td>
                      <td>
                        {"Metigan couldn't send it. "}
                        <span className="ic">failureReason</span>
                        {" says why."}
                      </td>
                      <td>
                        <span className="ic">email.failed</span>
                      </td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h2 className="h2" id="engagement">
                Opens and clicks
              </h2>{" "}
              <p className="p">
                {"Engagement is counted next to the status, not as a status. "}
                <span className="ic">openCount</span>
                {" and "}
                <span className="ic">clickCount</span>
                {" grow every time; each click also fires "}
                <span className="ic">email.clicked</span>.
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
                  {"Spam complaints and unsubscribes reach you as "}
                  <span className="ic">email.complained</span>
                  {" and "}
                  <span className="ic">email.unsubscribed</span>
                  {" on your "}
                  <a href="/webhooks" className="lk">
                    webhooks
                  </a>
                  .
                </span>
              </div>{" "}
              <h2 className="h2" id="check">
                Check one email
              </h2>{" "}
              <p className="p">
                <span className="ic">{"GET /api/email/{emailId}"}</span>
                {" returns where an email is right now. It needs a full-access key."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">Response</span>
                  <span style={{ flex: "1" }}></span>
                  <span className="lbl" style={{ marginRight: "6px" }}>
                    200
                  </span>
                </div>{" "}
                <pre className="code">
                  {"{\n  "}
                  <span className="w">{'"success"'}</span>
                  {": "}
                  <span className="k">{"true"}</span>
                  {",\n  "}
                  <span className="w">{'"data"'}</span>
                  {": {\n    "}
                  <span className="w">{'"emailId"'}</span>
                  {": "}
                  <span className="s">{'"<email id>"'}</span>
                  {",\n    "}
                  <span className="w">{'"status"'}</span>
                  {": "}
                  <span className="s">{'"delivered"'}</span>
                  {",\n    "}
                  <span className="w">{'"recipient"'}</span>
                  {": "}
                  <span className="s">{'"ana@client.com"'}</span>
                  {",\n    "}
                  <span className="w">{'"subject"'}</span>
                  {": "}
                  <span className="s">{'"Order #1048 confirmed"'}</span>
                  {",\n    "}
                  <span className="w">{'"queuedAt"'}</span>
                  {": "}
                  <span className="s">{'"2026-10-16T09:00:01Z"'}</span>
                  {",\n    "}
                  <span className="w">{'"deliveredAt"'}</span>
                  {": "}
                  <span className="s">{'"2026-10-16T09:00:03Z"'}</span>
                  {",\n    "}
                  <span className="w">{'"openCount"'}</span>
                  {": "}
                  <span className="v">{"0"}</span>
                  {",\n    "}
                  <span className="w">{'"clickCount"'}</span>
                  {": "}
                  <span className="v">{"0"}</span>
                  {"\n  }\n}"}
                </pre>{" "}
              </div>{" "}
              <p className="p">
                {"Right after sending, the email may not be there yet: a "}
                <span className="ic">404</span>
                {" means try again in a few seconds. To follow many emails, use "}
                <a href="/webhooks" className="lk">
                  webhooks
                </a>
                {" instead of asking one by one."}
              </p>{" "}
              <div className="pager">
                <a href="/webhooks">← Webhooks</a>
                <a href="/api">API reference →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#flow" className="toc-a on">
              How an email moves
            </TocA>
            <TocA href="#list" className="toc-a">
              The five statuses
            </TocA>
            <TocA href="#engagement" className="toc-a">
              Opens and clicks
            </TocA>
            <TocA href="#check" className="toc-a">
              Check one email
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
