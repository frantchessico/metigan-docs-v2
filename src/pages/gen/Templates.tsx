// Generated from the docs canvas board Templates.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./Templates.css"

export default function Templates() {
  return (
    <div className="pg-Templates">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="templates" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Sending "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Templates &amp; variables</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Templates &amp; variables</span>
              </h1>{" "}
              <p className="lead">
                Design emails in the dashboard's editor and send them by id. Variables fill in names, order numbers and links for every recipient.
              </p>
              <MobileToc
                items={[
                  ["send", "Send a template"],
                  ["syntax", "Variable syntax"],
                  ["contact", "Contact variables"],
                  ["list", "List your templates"],
                ]}
              />{" "}
              <h2 className="h2" id="send">
                Send a template
              </h2>{" "}
              <p className="p">
                {"Build the template in "}
                <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Templates</b>
                {" in the dashboard, copy its id and send it with "}
                <span className="ic">templateId</span>
                {". Find ids with "}
                <span className="ic">GET /api/templates</span>.
              </p>{" "}
              <TabCard k="Templates#0" labels={["Node.js", "Go", "Python", "PHP", "cURL"]} initial={0}>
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
                      <span className="k">{"await"}</span>
                      {" metigan.email."}
                      <span className="w">{"sendEmail"}</span>
                      {"({\n  from: "}
                      <span className="s">{"'Acme <news@acme.com>'"}</span>
                      {",\n  recipients: ["}
                      <span className="s">{"'ana@client.com'"}</span>
                      {"],\n  subject: "}
                      <span className="s">{"'Your October picks, {{firstName}}'"}</span>
                      {",\n  templateId: "}
                      <span className="s">{"'<template id>'"}</span>
                      {",\n  variables: { firstName: "}
                      <span className="s">{"'Ana'"}</span>
                      {", coupon: "}
                      <span className="s">{"'OCT10'"}</span>
                      {" },\n});"}
                    </TabBody>
                  </pre>{" "}
                </div>
              </TabCard>{" "}
              <h2 className="h2" id="syntax">
                Variable syntax
              </h2>{" "}
              <p className="p">Variables work in the subject, the HTML and templates.</p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "34%" }}>Write</th>
                      <th>Result</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">{"{{firstName}}"}</span>
                      </td>
                      <td>The value, made safe for HTML. An unknown variable stays as written.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"{{firstName|there}}"}</span>
                      </td>
                      <td>
                        {"The value, or "}
                        <i>there</i>
                        {" when it is missing or blank."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"{{{bannerHtml}}}"}</span>
                      </td>
                      <td>The value as raw HTML, not escaped. Only for HTML you trust.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"{{unsubscribe_url}}"}</span>
                      </td>
                      <td>The recipient's own unsubscribe link, made at send time.</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <div className="card" style={{ marginTop: "16px", overflow: "hidden" }}>
                {" "}
                <div className="bar">
                  <span className="tab on">HTML</span>
                  <span style={{ flex: "1" }}></span>
                  <span className="lbl" style={{ marginRight: "6px" }}>
                    Preview for Ana
                  </span>
                </div>{" "}
                <pre className="code">
                  {"<p>Hi "}
                  <span className="v">{"{{firstName|there}}"}</span>
                  {",</p>\n<p>Use "}
                  <span className="v">{"{{coupon}}"}</span>
                  {' for 10% off this week.</p>\n<a href="'}
                  <span className="v">{"{{unsubscribe_url}}"}</span>
                  {'">Unsubscribe</a>'}
                </pre>{" "}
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
                <span>
                  {"Variable names use letters, numbers, "}
                  <span className="ic">_</span>
                  {" and "}
                  <span className="ic">.</span>
                  {", like "}
                  <span className="ic">{"{{order.id}}"}</span>
                  {". A fallback can't contain "}
                  <span className="ic">{"}"}</span>.
                </span>
              </div>{" "}
              <h2 className="h2" id="contact">
                Contact variables
              </h2>{" "}
              <p className="p">
                {"When you send with the API, the values come from "}
                <span className="ic">variables</span>. Campaigns, email sequences and A/B tests sent from the dashboard to an audience fill each contact’s
                fields instead:
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "34%" }}>Kind</th>
                      <th>Variables</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Standard fields</td>
                      <td>
                        <span className="ic">{"{{email}}"}</span> <span className="ic">{"{{firstName}}"}</span> <span className="ic">{"{{lastName}}"}</span>{" "}
                        <span className="ic">{"{{name}}"}</span> <span className="ic">{"{{phone}}"}</span> <span className="ic">{"{{company}}"}</span>{" "}
                        <span className="ic">{"{{jobTitle}}"}</span> <span className="ic">{"{{website}}"}</span> <span className="ic">{"{{country}}"}</span>{" "}
                        <span className="ic">{"{{city}}"}</span> <span className="ic">{"{{timezone}}"}</span> <span className="ic">{"{{language}}"}</span>{" "}
                        <span className="ic">{"{{birthday}}"}</span> <span className="ic">{"{{tags}}"}</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Portuguese aliases</td>
                      <td>
                        <span className="ic">{"{{primeiro_nome}}"}</span> <span className="ic">{"{{sobrenome}}"}</span>{" "}
                        <span className="ic">{"{{nome_completo}}"}</span> <span className="ic">{"{{telefone}}"}</span>{" "}
                        <span className="ic">{"{{empresa}}"}</span> <span className="ic">{"{{cargo}}"}</span> <span className="ic">{"{{site}}"}</span>{" "}
                        <span className="ic">{"{{pais}}"}</span> <span className="ic">{"{{cidade}}"}</span> <span className="ic">{"{{aniversario}}"}</span>
                      </td>
                    </tr>
                    <tr>
                      <td>Custom fields</td>
                      <td>
                        {"By key, like "}
                        <span className="ic">{"{{nuit}}"}</span>
                        {" or "}
                        <span className="ic">{"{{plano}}"}</span>
                        {". A multiselect is written as "}
                        <span className="ic">A, B</span>.
                      </td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <p className="p">
                {"The full list, with every alias, is in "}
                <a href="/audiences/contact-profile#variables" style={{ color: "#D2C0FF" }}>
                  Contact profile
                </a>
                .
              </p>{" "}
              <h2 className="h2" id="list">
                List your templates
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <pre className="code">
                  {"curl https://api.metigan.io/api/templates?page=1&limit=20 \\\n  -H "}
                  <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                </pre>{" "}
              </div>{" "}
              <p className="p">
                {"Each template has "}
                <span className="ic">id</span>
                {", "}
                <span className="ic">name</span>
                {", "}
                <span className="ic">subject</span>
                {" and its design. See "}
                <a href="/api/templates" style={{ color: "#D2C0FF" }}>
                  Templates endpoints
                </a>
                .
              </p>{" "}
              <div className="pager">
                <a href="/sending/transactional-and-otp">← Transactional &amp; OTP</a>
                <a href="/sending/attachments">Attachments →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#send" className="toc-a on">
              Send a template
            </TocA>
            <TocA href="#syntax" className="toc-a">
              Variable syntax
            </TocA>
            <TocA href="#contact" className="toc-a">
              Contact variables
            </TocA>
            <TocA href="#list" className="toc-a">
              List your templates
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
