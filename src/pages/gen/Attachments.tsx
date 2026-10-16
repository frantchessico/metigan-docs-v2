// Generated from the docs canvas board Attachments.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./Attachments.css"

export default function Attachments() {
  return (
    <div className="pg-Attachments">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="attachments" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Sending "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Attachments</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Attachments</span>
              </h1>{" "}
              <p className="lead">
                {"Attach invoices, tickets or images to "}
                <span className="ic">POST /api/email/send</span>, as base64 in JSON or as file uploads.
              </p>
              <MobileToc
                items={[
                  ["json", "In JSON"],
                  ["inline", "Inline images"],
                  ["multipart", "As file uploads"],
                ]}
              />{" "}
              <div style={{ marginTop: "28px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "12px" }}>
                {" "}
                <div className="card stat">
                  <span style={{ fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>10</span>
                  <span className="lbl">files per email</span>
                </div>{" "}
                <div className="card stat">
                  <span style={{ fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>7 MB</span>
                  <span className="lbl">per file</span>
                </div>{" "}
                <div className="card stat">
                  <span style={{ fontSize: "26px", fontWeight: "500", letterSpacing: "-0.03em" }}>40 MB</span>
                  <span className="lbl">per request</span>
                </div>{" "}
              </div>{" "}
              <h2 className="h2" id="json">
                In JSON
              </h2>{" "}
              <p className="p">
                {"Each attachment has a "}
                <span className="ic">filename</span>
                {", its "}
                <span className="ic">content</span>
                {" in base64 and a "}
                <span className="ic">contentType</span>.
              </p>{" "}
              <TabCard k="Attachments#0" labels={["Node.js", "Go", "Python", "PHP", "cURL"]} initial={0}>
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
                      <span className="k">{"import"}</span>
                      {" { readFile } "}
                      <span className="k">{"from"}</span> <span className="s">{"'node:fs/promises'"}</span>
                      {";\n\n"}
                      <span className="k">{"await"}</span>
                      {" metigan.email."}
                      <span className="w">{"sendEmail"}</span>
                      {"({\n  from: "}
                      <span className="s">{"'Acme <billing@acme.com>'"}</span>
                      {",\n  recipients: ["}
                      <span className="s">{"'ana@client.com'"}</span>
                      {"],\n  subject: "}
                      <span className="s">{"'Your invoice'"}</span>
                      {",\n  content: "}
                      <span className="s">{"'<p>Your invoice is attached.</p>'"}</span>
                      {",\n  attachments: [{\n    filename: "}
                      <span className="s">{"'invoice-1048.pdf'"}</span>
                      {",\n    content: ("}
                      <span className="k">{"await"}</span>
                      {" readFile("}
                      <span className="s">{"'invoice-1048.pdf'"}</span>
                      {")).toString("}
                      <span className="s">{"'base64'"}</span>
                      {"),\n    contentType: "}
                      <span className="s">{"'application/pdf'"}</span>
                      {",\n  }],\n});"}
                    </TabBody>
                  </pre>{" "}
                </div>
              </TabCard>{" "}
              <h2 className="h2" id="inline">
                Inline images
              </h2>{" "}
              <p className="p">
                {"Give an image a "}
                <span className="ic">contentId</span>
                {" and point to it from the HTML with "}
                <span className="ic">cid:</span>. It shows inside the email instead of as a file.
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <pre className="code">
                  {"content: "}
                  <span className="s">{'\'<img src="cid:logo" alt="Acme">\''}</span>
                  {",\nattachments: [{ filename: "}
                  <span className="s">{"'logo.png'"}</span>
                  {", content: logoBase64,\n                contentType: "}
                  <span className="s">{"'image/png'"}</span>
                  {", contentId: "}
                  <span className="s">{"'logo'"}</span>
                  {" }]"}
                </pre>{" "}
              </div>{" "}
              <h2 className="h2" id="multipart">
                As file uploads
              </h2>{" "}
              <p className="p">
                {"Send "}
                <span className="ic">multipart/form-data</span>
                {" with the files in "}
                <span className="ic">files</span>
                {" and the other fields as form fields. Handy from a shell or a form."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <pre className="code">
                  {"curl https://api.metigan.io/api/email/send \\\n  -H "}
                  <span className="s">{'"X-API-Key: $METIGAN_API_KEY"'}</span>
                  {" \\\n  -F from="}
                  <span className="s">{'"Acme <billing@acme.com>"'}</span>
                  {" \\\n  -F recipients="}
                  <span className="s">{'"ana@client.com"'}</span>
                  {" \\\n  -F subject="}
                  <span className="s">{'"Your invoice"'}</span>
                  {" \\\n  -F content="}
                  <span className="s">{'"<p>Attached.</p>"'}</span>
                  {" \\\n  -F files=@invoice-1048.pdf"}
                </pre>{" "}
              </div>{" "}
              <p className="p">
                {"Too many files answers "}
                <span className="ic">400 Too many attachments</span>
                {"; a body over 40 MB answers "}
                <span className="ic">413 Payload too large</span>.
              </p>{" "}
              <div className="pager">
                <a href="/sending/templates">← Templates &amp; variables</a>
                <a href="/sending/smtp">SMTP relay →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#json" className="toc-a on">
              In JSON
            </TocA>
            <TocA href="#inline" className="toc-a">
              Inline images
            </TocA>
            <TocA href="#multipart" className="toc-a">
              As file uploads
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
