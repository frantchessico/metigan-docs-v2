// Generated from the docs canvas board Webhooks.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./Webhooks.css"

export default function Webhooks() {
  return (
    <div className="pg-Webhooks">
      <div className="page">
        {" "}
        <Header section="webhooks" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="webhooks" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "780px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="lbl" style={{ fontSize: "13px" }}>
                {"Events "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Webhooks</span>
              </nav>{" "}
              <h1 style={{ margin: "16px 0 0", fontSize: "46px", fontWeight: "500", letterSpacing: "-0.045em" }}>
                <span className="silver">Webhooks</span>
              </h1>{" "}
              <p className="p" style={{ fontSize: "17px", color: "#A6A1B5" }}>
                {"Metigan sends a signed "}
                <span className="ic">POST</span>
                {
                  " to your server when something happens to an email, a contact, an audience, a form or a workflow — delivered, opened, bounced, a form answered and more."
                }
              </p>{" "}
              <h2 className="h2" id="setup">
                Add an endpoint
              </h2>{" "}
              <p className="p">
                {"In the dashboard, open "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Developers → Webhooks</b>, enter an HTTPS URL and choose the events. You get a signing secret
                for that endpoint. Failed deliveries are retried automatically, and every attempt shows in the dashboard.
              </p>{" "}
              <h2 className="h2" id="events">
                Event types
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="ev" style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      <th>Event</th>
                      <th>When</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="evn">email.sent</td>
                      <td>The message was accepted and queued for delivery.</td>
                    </tr>
                    <tr>
                      <td className="evn">email.delivered</td>
                      <td>The receiving mail server accepted the message.</td>
                    </tr>
                    <tr>
                      <td className="evn">email.opened</td>
                      <td>The recipient opened the message (fires on each open).</td>
                    </tr>
                    <tr>
                      <td className="evn">email.clicked</td>
                      <td>The recipient clicked a tracked link (fires on each click).</td>
                    </tr>
                    <tr>
                      <td className="evn">email.bounced</td>
                      <td>The message bounced (hard or soft).</td>
                    </tr>
                    <tr>
                      <td className="evn">email.complained</td>
                      <td>The recipient marked the message as spam.</td>
                    </tr>
                    <tr>
                      <td className="evn">email.unsubscribed</td>
                      <td>The recipient unsubscribed with the one-click link.</td>
                    </tr>
                    <tr>
                      <td className="evn">email.failed</td>
                      <td>The message could not be sent.</td>
                    </tr>
                    <tr>
                      <td className="evn">contact.created</td>
                      <td>A contact was added to an audience.</td>
                    </tr>
                    <tr>
                      <td className="evn">contact.deleted</td>
                      <td>A contact was removed.</td>
                    </tr>
                    <tr>
                      <td className="evn">contact.removed</td>
                      <td>
                        {
                          "List health removed an address from all your audiences: it bounced, a list cleanup ran, or you removed it as inactive. Restorable for 90 days. See "
                        }
                        <a href="#contact-removed" style={{ color: "#D2C0FF" }}>
                          payload
                        </a>
                        .
                      </td>
                    </tr>
                    <tr>
                      <td className="evn">form.submitted</td>
                      <td>
                        {"Someone answered one of your forms: hosted page, embed, HTML post or API. See "}
                        <a href="#form-submitted" style={{ color: "#D2C0FF" }}>
                          payload
                        </a>
                        .
                      </td>
                    </tr>
                    <tr>
                      <td className="evn">automation.triggered</td>
                      <td>
                        {"An active workflow fired: a contact joined its audience, or its form was answered. See "}
                        <a href="#automation-triggered" style={{ color: "#D2C0FF" }}>
                          payload
                        </a>
                        .
                      </td>
                    </tr>
                    <tr>
                      <td className="evn">audience.created · updated · deleted</td>
                      <td>An audience changed.</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h2 className="h2" id="payload">
                Payload
              </h2>{" "}
              <p className="p">Every delivery has the same envelope: the event, the message it belongs to, its data and a timestamp in milliseconds.</p>{" "}
              <TabCard k="Webhooks#0" labels={["email.opened", "email.bounced", "email.clicked"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  {" "}
                  <div style={{ display: "flex", alignItems: "center", gap: "4px", padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                    <Tab i={0}>email.opened</Tab>
                    <Tab i={1}>email.bounced</Tab>
                    <Tab i={2}>email.clicked</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      <span className="k">{"POST"}</span>
                      {" https://yourapp.com/webhooks/metigan\n"}
                      <span className="w">{"X-Webhook-Signature"}</span>
                      {": t=1760522320,v1=5257a869…\n"}
                      <span className="w">{"X-Webhook-Id"}</span>
                      {": <your endpoint id>\n"}
                      <span className="w">{"X-Webhook-Timestamp"}</span>
                      {": 1760522320\n\n{\n  "}
                      <span className="s">{'"event"'}</span>
                      {": "}
                      <span className="s">{'"email.opened"'}</span>
                      {",\n  "}
                      <span className="s">{'"messageId"'}</span>
                      {": "}
                      <span className="s">{'"d7a3746e-e79f-4caf-a911-3957a33541d0"'}</span>
                      {",\n  "}
                      <span className="s">{'"data"'}</span>
                      {": {\n    "}
                      <span className="s">{'"recipient"'}</span>
                      {": "}
                      <span className="s">{'"ana@client.com"'}</span>
                      {",\n    "}
                      <span className="s">{'"subject"'}</span>
                      {": "}
                      <span className="s">{'"Your receipt"'}</span>
                      {",\n    "}
                      <span className="s">{'"status"'}</span>
                      {": "}
                      <span className="s">{'"opened"'}</span>
                      {",\n    "}
                      <span className="s">{'"timestamp"'}</span>
                      {": "}
                      <span className="s">{'"2026-10-15T09:58:40.000Z"'}</span>
                      {",\n    "}
                      <span className="s">{'"metadata"'}</span>
                      {": { "}
                      <span className="s">{'"device"'}</span>
                      {": "}
                      <span className="s">{'"desktop"'}</span>
                      {" }\n  },\n  "}
                      <span className="s">{'"timestamp"'}</span>
                      {": 1760522320000\n}"}
                    </TabBody>
                  </pre>{" "}
                </div>
              </TabCard>{" "}
              <h2 className="h2" id="form-submitted">
                form.submitted
              </h2>{" "}
              <p className="p">
                {
                  "Sent once for each accepted form submission, from every channel, a few seconds after it arrives. Suspected bots send nothing. Password answers are never included. See "
                }
                <a href="/forms/actions" style={{ color: "#D2C0FF" }}>
                  After a submission
                </a>
                {" for everything else that runs."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div style={{ display: "flex", alignItems: "center", gap: "4px", padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                  <span className="tab on">form.submitted</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"{\n  "}
                  <span className="s">{'"event"'}</span>
                  {": "}
                  <span className="s">{'"form.submitted"'}</span>
                  {",\n  "}
                  <span className="s">{'"messageId"'}</span>
                  {": "}
                  <span className="s">{'"form_6ac11c3b1ad575b2f7fb9b51"'}</span>
                  {",\n  "}
                  <span className="s">{'"data"'}</span>
                  {": {\n    "}
                  <span className="w">{'"formId"'}</span>
                  {": "}
                  <span className="s">{'"form-6ac11c2a1ad575b2f7fb9b50"'}</span>
                  {",\n    "}
                  <span className="w">{'"formTitle"'}</span>
                  {": "}
                  <span className="s">{'"Contact us"'}</span>
                  {",\n    "}
                  <span className="w">{'"submissionId"'}</span>
                  {": "}
                  <span className="s">{'"6ac11c3b1ad575b2f7fb9b51"'}</span>
                  {",\n    "}
                  <span className="w">{'"submittedAt"'}</span>
                  {": "}
                  <span className="s">{'"2026-01-15T12:00:00Z"'}</span>
                  {",\n    "}
                  <span className="w">{'"channel"'}</span>
                  {": "}
                  <span className="s">{'"embed"'}</span>
                  {",\n    "}
                  <span className="w">{'"origin"'}</span>
                  {": "}
                  <span className="s">{'"https://acme.com"'}</span>
                  {",\n    "}
                  <span className="w">{'"utm"'}</span>
                  {": { "}
                  <span className="w">{'"source"'}</span>
                  {": "}
                  <span className="s">{'"google"'}</span>
                  {", "}
                  <span className="w">{'"campaign"'}</span>
                  {": "}
                  <span className="s">{'"spring"'}</span>
                  {" },\n    "}
                  <span className="w">{'"data"'}</span>
                  {": { "}
                  <span className="w">{'"email"'}</span>
                  {": "}
                  <span className="s">{'"jane@example.com"'}</span>
                  {", "}
                  <span className="w">{'"name"'}</span>
                  {": "}
                  <span className="s">{'"Jane Doe"'}</span>
                  {", "}
                  <span className="w">{'"message"'}</span>
                  {": "}
                  <span className="s">{'"Hi!"'}</span>
                  {" },\n    "}
                  <span className="w">{'"answers"'}</span>
                  {": [\n      { "}
                  <span className="w">{'"id"'}</span>
                  {": "}
                  <span className="s">{'"q-8x86ctv"'}</span>
                  {", "}
                  <span className="w">{'"name"'}</span>
                  {": "}
                  <span className="s">{'"email"'}</span>
                  {", "}
                  <span className="w">{'"label"'}</span>
                  {": "}
                  <span className="s">{'"Email"'}</span>
                  {", "}
                  <span className="w">{'"type"'}</span>
                  {": "}
                  <span className="s">{'"email"'}</span>
                  {", "}
                  <span className="w">{'"value"'}</span>
                  {": "}
                  <span className="s">{'"jane@example.com"'}</span>
                  {" },\n      { "}
                  <span className="w">{'"id"'}</span>
                  {": "}
                  <span className="s">{'"q-2m4kd9a"'}</span>
                  {", "}
                  <span className="w">{'"name"'}</span>
                  {": "}
                  <span className="s">{'"name"'}</span>
                  {", "}
                  <span className="w">{'"label"'}</span>
                  {": "}
                  <span className="s">{'"Your name"'}</span>
                  {", "}
                  <span className="w">{'"type"'}</span>
                  {": "}
                  <span className="s">{'"text"'}</span>
                  {", "}
                  <span className="w">{'"value"'}</span>
                  {": "}
                  <span className="s">{'"Jane Doe"'}</span>
                  {" },\n      { "}
                  <span className="w">{'"id"'}</span>
                  {": "}
                  <span className="s">{'"q-7p0rt3c"'}</span>
                  {", "}
                  <span className="w">{'"name"'}</span>
                  {": "}
                  <span className="s">{'"message"'}</span>
                  {", "}
                  <span className="w">{'"label"'}</span>
                  {": "}
                  <span className="s">{'"Message"'}</span>
                  {", "}
                  <span className="w">{'"type"'}</span>
                  {": "}
                  <span className="s">{'"textarea"'}</span>
                  {", "}
                  <span className="w">{'"value"'}</span>
                  {": "}
                  <span className="s">{'"Hi!"'}</span>
                  {" }\n    ],\n    "}
                  <span className="w">{'"contact"'}</span>
                  {": { "}
                  <span className="w">{'"id"'}</span>
                  {": "}
                  <span className="s">{'"6ac11b951ad575b2f7fb9b42"'}</span>
                  {", "}
                  <span className="w">{'"status"'}</span>
                  {": "}
                  <span className="s">{'"created"'}</span>
                  {", "}
                  <span className="w">{'"audienceId"'}</span>
                  {": "}
                  <span className="s">{'"6ac11b811ad575b2f7fb9b41"'}</span>
                  {" }\n  },\n  "}
                  <span className="s">{'"timestamp"'}</span>
                  {": 1768478400000\n}"}
                </pre>{" "}
              </div>{" "}
              <div className="card" style={{ marginTop: "18px", overflowX: "auto" }}>
                <table className="ev" style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      <th>Field</th>
                      <th>Type</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="evn">formId</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string</td>
                      <td>
                        {"The form, as "}
                        <span className="ic">{"form-<id>"}</span>.
                      </td>
                    </tr>
                    <tr>
                      <td className="evn">formTitle</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string</td>
                      <td>The form’s title.</td>
                    </tr>
                    <tr>
                      <td className="evn">submissionId</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string</td>
                      <td>
                        The saved submission. Empty (<span className="ic">""</span>) when the form keeps no responses.
                      </td>
                    </tr>
                    <tr>
                      <td className="evn">submittedAt</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string</td>
                      <td>When it was submitted, RFC 3339 in UTC.</td>
                    </tr>
                    <tr>
                      <td className="evn">channel</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string</td>
                      <td>
                        {"How it came in: "}
                        <span className="ic">hosted</span>
                        {", "}
                        <span className="ic">embed</span>
                        {", "}
                        <span className="ic">html</span>
                        {" or "}
                        <span className="ic">api</span>.
                      </td>
                    </tr>
                    <tr>
                      <td className="evn">origin</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string</td>
                      <td>
                        {"The page it was sent from, for example "}
                        <span className="ic">https://acme.com</span>.
                      </td>
                    </tr>
                    <tr>
                      <td className="evn">utm</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>object</td>
                      <td>
                        {"The "}
                        <span className="ic">utm_*</span>
                        {" parameters of the page URL, without the prefix. Absent when there were none."}
                      </td>
                    </tr>
                    <tr>
                      <td className="evn">data</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>object</td>
                      <td>Answers keyed by each field’s integration name.</td>
                    </tr>
                    <tr>
                      <td className="evn">answers</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>object[]</td>
                      <td>
                        {"The same answers in form order, each with "}
                        <span className="ic">id</span>
                        {", "}
                        <span className="ic">name</span>
                        {", "}
                        <span className="ic">label</span>
                        {", "}
                        <span className="ic">type</span>
                        {" and "}
                        <span className="ic">value</span>.
                      </td>
                    </tr>
                    <tr>
                      <td className="evn">contact</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>object</td>
                      <td>
                        {"The contact the submission created or updated: "}
                        <span className="ic">id</span>
                        {", "}
                        <span className="ic">status</span>
                        {" ("}
                        <span className="ic">created</span>
                        {" or "}
                        <span className="ic">updated</span>
                        {") and "}
                        <span className="ic">audienceId</span>. Absent when no contact was added.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <h2 className="h2" id="automation-triggered">
                automation.triggered
              </h2>{" "}
              <p className="p">
                {"Sent each time an active workflow fires, so your server can run the next step. Workflows with the trigger "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Form submitted</b>
                {" fire on every submission of their form; "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Subscriber joins</b>
                {" workflows fire when a new contact joins their audience. Each fire is delivered once."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div style={{ display: "flex", alignItems: "center", gap: "4px", padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                  <span className="tab on">automation.triggered</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"{\n  "}
                  <span className="s">{'"event"'}</span>
                  {": "}
                  <span className="s">{'"automation.triggered"'}</span>
                  {",\n  "}
                  <span className="s">{'"messageId"'}</span>
                  {": "}
                  <span className="s">{'"wf_6ac11d4c1ad575b2f7fb9b60_6ac11c3b1ad575b2f7fb9b51"'}</span>
                  {",\n  "}
                  <span className="s">{'"data"'}</span>
                  {": {\n    "}
                  <span className="w">{'"workflowId"'}</span>
                  {": "}
                  <span className="s">{'"6ac11d4c1ad575b2f7fb9b60"'}</span>
                  {",\n    "}
                  <span className="w">{'"workflowName"'}</span>
                  {": "}
                  <span className="s">{'"Welcome"'}</span>
                  {",\n    "}
                  <span className="w">{'"trigger"'}</span>
                  {": "}
                  <span className="s">{'"form_submitted"'}</span>
                  {",\n    "}
                  <span className="w">{'"source"'}</span>
                  {": "}
                  <span className="s">{'"form_submitted"'}</span>
                  {",\n    "}
                  <span className="w">{'"data"'}</span>
                  {": {\n      "}
                  <span className="w">{'"formId"'}</span>
                  {": "}
                  <span className="s">{'"form-6ac11c2a1ad575b2f7fb9b50"'}</span>
                  {",\n      "}
                  <span className="w">{'"email"'}</span>
                  {": "}
                  <span className="s">{'"jane@example.com"'}</span>
                  {",\n      "}
                  <span className="c">{"// … and the rest of the form.submitted data"}</span>
                  {"\n    }\n  },\n  "}
                  <span className="s">{'"timestamp"'}</span>
                  {": 1768478400000\n}"}
                </pre>{" "}
              </div>{" "}
              <div className="card" style={{ marginTop: "18px", overflowX: "auto" }}>
                <table className="ev" style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      <th>Field</th>
                      <th>Type</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="evn">workflowId</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string</td>
                      <td>The workflow that fired.</td>
                    </tr>
                    <tr>
                      <td className="evn">workflowName</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string</td>
                      <td>Its name.</td>
                    </tr>
                    <tr>
                      <td className="evn">trigger</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string</td>
                      <td>
                        {"The workflow’s trigger: "}
                        <span className="ic">form_submitted</span>
                        {" or "}
                        <span className="ic">subscriber_joins</span>.
                      </td>
                    </tr>
                    <tr>
                      <td className="evn">source</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string</td>
                      <td>What fired it this time.</td>
                    </tr>
                    <tr>
                      <td className="evn">data</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>object</td>
                      <td>
                        {"For "}
                        <span className="ic">form_submitted</span>
                        {": the "}
                        <span className="ic">form.submitted</span>
                        {" data plus the respondent’s "}
                        <span className="ic">email</span>
                        {". For "}
                        <span className="ic">subscriber_joins</span>
                        {": "}
                        <span className="ic">contactId</span>
                        {", "}
                        <span className="ic">email</span>
                        {" and "}
                        <span className="ic">audienceId</span>.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <h2 className="h2" id="contact-removed">
                contact.removed
              </h2>{" "}
              <p className="p">
                {"Sent once per address when "}
                <a href="/audiences/list-health" style={{ color: "#D2C0FF" }}>
                  list health
                </a>
                {
                  " takes it out of every audience of the workspace. A copy of the contacts is kept for 90 days. A refusal of your sender (block list, reputation, SPF/DKIM/DMARC) never removes anyone, so it never fires this event."
                }
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div style={{ display: "flex", alignItems: "center", gap: "4px", padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                  <span className="tab on">contact.removed</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"{\n  "}
                  <span className="s">{'"event"'}</span>
                  {": "}
                  <span className="s">{'"contact.removed"'}</span>
                  {",\n  "}
                  <span className="s">{'"messageId"'}</span>
                  {": "}
                  <span className="s">{'"6ad3a91c2be4f10012cd5e71"'}</span>
                  {",\n  "}
                  <span className="s">{'"data"'}</span>
                  {": {\n    "}
                  <span className="w">{'"email"'}</span>
                  {": "}
                  <span className="s">{'"jane@exmaple.com"'}</span>
                  {",\n    "}
                  <span className="w">{'"reason"'}</span>
                  {": "}
                  <span className="s">{'"bounce_invalid"'}</span>
                  {",\n    "}
                  <span className="w">{'"category"'}</span>
                  {": "}
                  <span className="s">{'"invalid"'}</span>
                  {",\n    "}
                  <span className="w">{'"code"'}</span>
                  {": "}
                  <span className="s">{'"5.1.1"'}</span>
                  {",\n    "}
                  <span className="w">{'"diagnostic"'}</span>
                  {": "}
                  <span className="s">{'"550 5.1.1 <jane@exmaple.com>: Recipient address rejected: User unknown"'}</span>
                  {",\n    "}
                  <span className="w">{'"audiences"'}</span>
                  {": ["}
                  <span className="s">{'"Newsletter"'}</span>
                  {", "}
                  <span className="s">{'"Customers"'}</span>
                  {"],\n    "}
                  <span className="w">{'"contacts"'}</span>
                  {": "}
                  <span className="v">{"2"}</span>
                  {",\n    "}
                  <span className="w">{'"removalId"'}</span>
                  {": "}
                  <span className="s">{'"6ad3a91c2be4f10012cd5e71"'}</span>
                  {",\n    "}
                  <span className="w">{'"restorable"'}</span>
                  {": "}
                  <span className="k">{"true"}</span>
                  {",\n    "}
                  <span className="w">{'"timestamp"'}</span>
                  {": "}
                  <span className="s">{'"2026-01-15T12:00:00Z"'}</span>
                  {"\n  },\n  "}
                  <span className="s">{'"timestamp"'}</span>
                  {": 1768478400000\n}"}
                </pre>{" "}
              </div>{" "}
              <div className="card" style={{ marginTop: "18px", overflowX: "auto" }}>
                <table className="ev" style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      <th>Field</th>
                      <th>Type</th>
                      <th>Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="evn">email</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string</td>
                      <td>The address that was removed.</td>
                    </tr>
                    <tr>
                      <td className="evn">reason</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string</td>
                      <td>
                        <span className="ic">bounce_invalid</span>
                        {" (the address or domain does not exist), "}
                        <span className="ic">bounce_soft</span>
                        {" (it kept failing temporarily: 3 times in 30 days), "}
                        <span className="ic">cleanup</span>
                        {" (you cleaned the list) or "}
                        <span className="ic">inactive</span>
                        {" (you removed it as inactive)."}
                      </td>
                    </tr>
                    <tr>
                      <td className="evn">category</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string</td>
                      <td>
                        {"The bounce category: "}
                        <span className="ic">invalid</span>
                        {", "}
                        <span className="ic">temporary</span>
                        {" or "}
                        <span className="ic">undetermined</span>
                        {". Empty for "}
                        <span className="ic">inactive</span>.
                      </td>
                    </tr>
                    <tr>
                      <td className="evn">code</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string</td>
                      <td>
                        {"The enhanced status code of the bounce, for example "}
                        <span className="ic">5.1.1</span>.
                      </td>
                    </tr>
                    <tr>
                      <td className="evn">diagnostic</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string</td>
                      <td>The receiving server’s reply.</td>
                    </tr>
                    <tr>
                      <td className="evn">audiences</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string[]</td>
                      <td>The names of the audiences it was in.</td>
                    </tr>
                    <tr>
                      <td className="evn">contacts</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>number</td>
                      <td>How many contacts were removed (one per audience).</td>
                    </tr>
                    <tr>
                      <td className="evn">removalId</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string</td>
                      <td>
                        {"Pass it to "}
                        <a href="/api/list-health#restore" style={{ color: "#D2C0FF" }}>
                          restore
                        </a>
                        {" to bring the contacts back."}
                      </td>
                    </tr>
                    <tr>
                      <td className="evn">restorable</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>boolean</td>
                      <td>
                        <span className="ic">false</span>
                        {" when the address bounced again after an earlier restore: it can’t be restored twice."}
                      </td>
                    </tr>
                    <tr>
                      <td className="evn">timestamp</td>
                      <td style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "12.5px", color: "#8D899C", whiteSpace: "nowrap" }}>string</td>
                      <td>When it was removed, RFC 3339 in UTC.</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <h2 className="h2" id="verify">
                Verify the signature
              </h2>{" "}
              <p className="p">
                <span className="ic">X-Webhook-Signature</span>
                {" is "}
                <span className="ic">{"t=<unix seconds>,v1=<hex>"}</span>
                {", where "}
                <span className="ic">v1</span>
                {" is the HMAC-SHA256 of "}
                <span className="ic">{'"<t>.<raw body>"'}</span>
                {" with your endpoint's secret. Compute it on the raw body, before parsing the JSON."}
              </p>{" "}
              <TabCard k="Webhooks#1" labels={["Node.js", "Go", "Python", "PHP"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  {" "}
                  <div style={{ display: "flex", gap: "4px", padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                    <Tab i={0}>Node.js</Tab>
                    <Tab i={1}>Go</Tab>
                    <Tab i={2}>Python</Tab>
                    <Tab i={3}>PHP</Tab>
                    <span style={{ flex: "1" }}></span>
                    <span className="lbl mono" style={{ alignSelf: "center", marginRight: "6px" }}>
                      verify.ts
                    </span>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      <span className="k">{"import"}</span>
                      {" crypto "}
                      <span className="k">{"from"}</span> <span className="s">{"'node:crypto'"}</span>
                      {";\n\n"}
                      <span className="k">{"export function"}</span> <span className="w">{"verifyMetigan"}</span>
                      {"(rawBody: string, header: string, secret: string) {\n  "}
                      <span className="k">{"const"}</span>
                      {" { t, v1 } = Object.fromEntries(header.split("}
                      <span className="s">{"','"}</span>
                      {").map((p) => p.split("}
                      <span className="s">{"'='"}</span>
                      {")));\n  "}
                      <span className="c">{"// Reject old deliveries to stop replays."}</span>
                      {"\n  "}
                      <span className="k">{"if"}</span>
                      {" (Math.abs(Date.now() / 1000 - Number(t)) > 300) "}
                      <span className="k">{"return"}</span> <span className="k">{"false"}</span>
                      {";\n  "}
                      <span className="k">{"const"}</span>
                      {" expected = crypto.createHmac("}
                      <span className="s">{"'sha256'"}</span>
                      {", secret).update("}
                      <span className="s">{"`${t}.${rawBody}`"}</span>
                      {").digest("}
                      <span className="s">{"'hex'"}</span>
                      {");\n  "}
                      <span className="k">{"return"}</span>
                      {" v1?.length === expected.length && crypto.timingSafeEqual(Buffer.from(v1), Buffer.from(expected));\n}"}
                    </TabBody>
                  </pre>{" "}
                </div>
              </TabCard>{" "}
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
                  {"Answer with a "}
                  <span className="ic">2xx</span>
                  {" quickly and do the work in the background. Opens and clicks fire once per open and click, so the same email can produce several events."}
                </span>
              </div>{" "}
              <div
                style={{
                  marginTop: "56px",
                  paddingTop: "22px",
                  borderTop: "1px solid rgba(255,255,255,.07)",
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "13px",
                  color: "#A9A5B6",
                }}
              >
                <a href="/audiences/forms">← Forms &amp; submissions</a>
                <a href="/email-statuses">Email statuses →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontSize: "12px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#setup" className="toc-a">
              Add an endpoint
            </TocA>
            <TocA href="#events" className="toc-a on">
              Event types
            </TocA>
            <TocA href="#payload" className="toc-a">
              Payload
            </TocA>
            <TocA href="#form-submitted" className="toc-a">
              form.submitted
            </TocA>
            <TocA href="#automation-triggered" className="toc-a">
              automation.triggered
            </TocA>
            <TocA href="#contact-removed" className="toc-a">
              contact.removed
            </TocA>
            <TocA href="#verify" className="toc-a">
              Verify the signature
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
