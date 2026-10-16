// Generated from the docs canvas board Sdks.dc.html by convert.py. Edit the canvas, then regenerate.
import { Header, Sidebar } from "../../components"
import "./Sdks.css"

export default function Sdks() {
  return (
    <div className="pg-Sdks">
      <div className="page">
        {" "}
        <Header section="sdks" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="sdks" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "980px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Get started "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>SDKs</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">SDKs</span>
              </h1>{" "}
              <p className="lead">
                {"Official libraries for six stacks. They all call the same REST API with your key in "}
                <span className="ic">X-API-Key</span>; anything an SDK lacks, you can call directly.
              </p>{" "}
              <div style={{ marginTop: "32px", display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "14px" }}>
                {" "}
                <a href="/sdks/node" className="card" style={{ padding: "20px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span className="ico">JS</span>
                    <span>
                      <b style={{ display: "block", fontWeight: "500" }}>Node.js</b>
                      <span className="lbl">metigan</span>
                    </span>
                  </span>
                  <span className="inst">npm install metigan</span>
                </a>{" "}
                <a href="/sdks/go" className="card" style={{ padding: "20px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span className="ico">Go</span>
                    <span>
                      <b style={{ display: "block", fontWeight: "500" }}>Go</b>
                      <span className="lbl">github.com/metigan/go</span>
                    </span>
                  </span>
                  <span className="inst">go get github.com/metigan/go@latest</span>
                </a>{" "}
                <a href="/sdks/python" className="card" style={{ padding: "20px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span className="ico">Py</span>
                    <span>
                      <b style={{ display: "block", fontWeight: "500" }}>Python</b>
                      <span className="lbl">metigan</span>
                    </span>
                  </span>
                  <span className="inst">pip install metigan</span>
                </a>{" "}
                <a href="/sdks/php" className="card" style={{ padding: "20px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span className="ico">PHP</span>
                    <span>
                      <b style={{ display: "block", fontWeight: "500" }}>PHP</b>
                      <span className="lbl">metigan/metigan-php</span>
                    </span>
                  </span>
                  <span className="inst">composer require metigan/metigan-php</span>
                </a>{" "}
                <a href="/sdks/nestjs" className="card" style={{ padding: "20px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span className="ico">Ns</span>
                    <span>
                      <b style={{ display: "block", fontWeight: "500" }}>NestJS</b>
                      <span className="lbl">@metigan/nestjs</span>
                    </span>
                  </span>
                  <span className="inst">npm install @metigan/nestjs</span>
                </a>{" "}
                <a href="/sdks/angular" className="card" style={{ padding: "20px" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span className="ico">Ng</span>
                    <span>
                      <b style={{ display: "block", fontWeight: "500" }}>Angular</b>
                      <span className="lbl">@metigan/angular</span>
                    </span>
                  </span>
                  <span className="inst">npm install @metigan/angular</span>
                </a>{" "}
              </div>{" "}
              <h2 className="h2" id="coverage">
                What each SDK covers
              </h2>{" "}
              <p className="p">
                Every SDK sends email and manages contacts. Transactional and OTP sends, and email status, are in the Node.js and Go SDKs; elsewhere, call the
                REST route.
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                {" "}
                <table className="mx">
                  <thead>
                    <tr>
                      <th></th>
                      <th>Node.js</th>
                      <th>Go</th>
                      <th>Python</th>
                      <th>PHP</th>
                      <th>NestJS</th>
                      <th>Angular</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Send an email</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                    </tr>
                    <tr>
                      <td>Transactional</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="n">—</td>
                      <td className="n">—</td>
                      <td className="n">—</td>
                      <td className="n">—</td>
                    </tr>
                    <tr>
                      <td>OTP</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="n">—</td>
                      <td className="n">—</td>
                      <td className="n">—</td>
                      <td className="n">—</td>
                    </tr>
                    <tr>
                      <td>Email status</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="n">—</td>
                      <td className="n">—</td>
                      <td className="n">—</td>
                      <td className="n">—</td>
                    </tr>
                    <tr>
                      <td>Contacts</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                    </tr>
                    <tr>
                      <td>Audiences</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                    </tr>
                    <tr>
                      <td>Templates</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                    </tr>
                    <tr>
                      <td>Forms</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                      <td className="y">✓</td>
                    </tr>
                  </tbody>
                </table>{" "}
              </div>{" "}
              <h2 className="h2" id="none">
                No SDK for your language?
              </h2>{" "}
              <p className="p">
                {"Send JSON to "}
                <span className="ic">https://api.metigan.io</span>
                {" with your key in "}
                <span className="ic">X-API-Key</span>
                {" (see the "}
                <a href="/api" style={{ color: "#D2C0FF" }}>
                  API reference
                </a>
                {"), or send over "}
                <a href="/sending/smtp" style={{ color: "#D2C0FF" }}>
                  SMTP
                </a>
                {" with no code at all."}
              </p>{" "}
              <div className="pager">
                <a href="/domains">← Domains &amp; senders</a>
                <a href="/sending/send-an-email">Send an email →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
