// Generated from the docs canvas board Domains.dc.html by convert.py. Edit the canvas, then regenerate.
import { Header, MobileToc, Sidebar, TocA } from "../../components"
import "./Domains.css"

export default function Domains() {
  return (
    <div className="pg-Domains">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="domains" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "780px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Get started "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Domains &amp; senders</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Domains &amp; senders</span>
              </h1>{" "}
              <p className="lead">
                {"Send from your own domain once it's verified. Until then, every account can send from "}
                <span className="ic">onboarding@metigan.io</span>.
              </p>
              <MobileToc
                items={[
                  ["shared", "Shared sender"],
                  ["add", "Add your domain"],
                  ["records", "DNS records"],
                  ["send", "Send from it"],
                  ["error", "Not verified"],
                ]}
              />{" "}
              <h2 className="h2" id="shared">
                Start with the shared sender
              </h2>{" "}
              <p className="p">
                <span className="ic">onboarding@metigan.io</span>
                {" works without any setup, from the API, the SDKs and SMTP. Use it to try Metigan, then switch "}
                <span className="ic">from</span>
                {" to your own address."}
              </p>{" "}
              <h2 className="h2" id="add">
                Add your domain
              </h2>{" "}
              <div className="st">
                <span className="sn">1</span>
                <p className="p" style={{ margin: "2px 0 0" }}>
                  {"In the dashboard, open "}
                  <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Domains</b>
                  {" and add the domain you send from, such as "}
                  <span className="ic">yourbrand.com</span>
                  {" or "}
                  <span className="ic">mail.yourbrand.com</span>.
                </p>
              </div>{" "}
              <div className="st">
                <span className="sn">2</span>
                <p className="p" style={{ margin: "2px 0 0" }}>
                  Add the four TXT records it shows at your DNS provider.
                </p>
              </div>{" "}
              <div className="st">
                <span className="sn">3</span>
                <p className="p" style={{ margin: "2px 0 0" }}>
                  {"Click "}
                  <b style={{ fontWeight: "500", color: "#FFFFFF" }}>Verify</b>
                  {". Each record turns from "}
                  <span className="chip amb">pending</span>
                  {" to "}
                  <span className="chip ok">valid</span>, and the domain is verified when all four are valid.
                </p>
              </div>{" "}
              <h2 className="h2" id="records">
                DNS records
              </h2>{" "}
              <p className="p">All four are TXT records. Your dashboard shows the exact values for your domain.</p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "18%" }}>Record</th>
                      <th style={{ width: "34%" }}>Name</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Ownership</td>
                      <td className="mono">yourbrand.com</td>
                      <td className="mono">{"metigan-verification=<token>"}</td>
                    </tr>
                    <tr>
                      <td>SPF</td>
                      <td className="mono">yourbrand.com</td>
                      <td className="mono">v=spf1 include:_spf.metigan.io ~all</td>
                    </tr>
                    <tr>
                      <td>DKIM</td>
                      <td className="mono">metigan._domainkey.yourbrand.com</td>
                      <td className="mono">{"v=DKIM1; k=rsa; p=<public key>"}</td>
                    </tr>
                    <tr>
                      <td>DMARC</td>
                      <td className="mono">_dmarc.yourbrand.com</td>
                      <td className="mono">v=DMARC1; p=quarantine; rua=mailto:dmarc@yourbrand.com</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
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
                  {"Already have an SPF record? Don't add a second one: add "}
                  <span className="ic">include:_spf.metigan.io</span>
                  {" to the one you have."}
                </span>
              </div>{" "}
              <h2 className="h2" id="send">
                Send from it
              </h2>{" "}
              <p className="p">
                {"Once verified, use any address on the domain as "}
                <span className="ic">from</span>. A verified domain also works in the other workspaces of the same account.
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <pre className="code">
                  <span className="s">{'"from"'}</span>
                  {": "}
                  <span className="s">{'"Acme <orders@yourbrand.com>"'}</span>
                </pre>{" "}
              </div>{" "}
              <h2 className="h2" id="error">
                When the domain isn't verified
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <div style={{ display: "flex", alignItems: "center", gap: "8px", padding: "10px 14px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
                  <span className="chip bad mono">403</span>
                  <span className="lbl">Response</span>
                </div>{" "}
                <pre className="code">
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
                  <span className="s">
                    {'"The domain yourbrand.com is not verified in this account. Verify it (Domains) or send from onboarding@metigan.io."'}
                  </span>
                  {"\n}"}
                </pre>{" "}
              </div>{" "}
              <div className="pager">
                <a href="/authentication">← Authentication</a>
                <a href="/sdks">SDKs →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#shared" className="toc-a">
              Shared sender
            </TocA>
            <TocA href="#add" className="toc-a on">
              Add your domain
            </TocA>
            <TocA href="#records" className="toc-a">
              DNS records
            </TocA>
            <TocA href="#send" className="toc-a">
              Send from it
            </TocA>
            <TocA href="#error" className="toc-a">
              Not verified
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
