// Generated from the docs canvas board Main.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, MobileHeader, Tab, TabBody, TabCard } from "../../components"
import "./Main.css"

export default function Main() {
  return (
    <div className="pg-Main">
      <div className="page">
        {" "}
        <header
          style={{
            position: "sticky",
            top: "0",
            zIndex: "10",
            borderBottom: "1px solid rgba(255,255,255,.07)",
            background: "rgba(6,5,9,.8)",
            backdropFilter: "blur(16px)",
          }}
          className="hdr-desk"
        >
          {" "}
          <div
            style={{
              maxWidth: "1440px",
              margin: "0 auto",
              padding: "0 28px",
              height: "64px",
              display: "flex",
              alignItems: "center",
              gap: "22px",
              boxSizing: "border-box",
            }}
          >
            {" "}
            <a href="/" aria-label="Metigan Docs" style={{ display: "inline-flex", alignItems: "center", gap: "9px" }}>
              <svg width="22" height="18" viewBox="84 80 232 190" aria-hidden="true">
                <path
                  d="M84 270V190A70 70 0 0 1 224 190V270H176V190A22 22 0 0 0 132 190V270ZM176 270V150A70 70 0 0 1 316 150V270H268V150A22 22 0 0 0 224 150V270Z"
                  fill="#FFFFFF"
                />
              </svg>
              <span style={{ fontSize: "17px", fontWeight: "600", letterSpacing: "-0.04em" }}>metigan</span>
              <span
                style={{
                  height: "22px",
                  padding: "0 9px",
                  borderRadius: "999px",
                  background: "rgba(159,103,255,.16)",
                  color: "#D2C0FF",
                  fontSize: "11.5px",
                  fontWeight: "500",
                  display: "inline-flex",
                  alignItems: "center",
                }}
              >
                Docs
              </span>
            </a>{" "}
            <nav style={{ display: "flex", gap: "22px", marginLeft: "18px", fontSize: "13.5px", color: "#A9A5B6" }}>
              <a href="/quickstart">Guides</a>
              <a href="/api/send-an-email">API reference</a>
              <a href="#sdks">SDKs</a>
              <a href="/webhooks">Webhooks</a>
            </nav>{" "}
            <span style={{ flex: "1" }}></span>{" "}
            <a
              href="#search"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                width: "260px",
                height: "38px",
                padding: "0 8px 0 14px",
                borderRadius: "999px",
                background: "rgba(255,255,255,.04)",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,.1)",
                fontSize: "13px",
                color: "#6F6A80",
                boxSizing: "border-box",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8D899C" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <span style={{ flex: "1" }}>Search docs…</span>
              <span className="kbd">⌘K</span>
            </a>{" "}
            <a href="https://www.metigan.io" style={{ fontSize: "13.5px", color: "#A9A5B6" }}>
              metigan.io
            </a>{" "}
            <a href="https://app.metigan.io" className="btn btn-p">
              Dashboard
            </a>{" "}
          </div>{" "}
        </header>
        <div className="hdr-mob-wrap">
          <MobileHeader />
        </div>{" "}
        <section style={{ position: "relative" }}>
          {" "}
          <div className="grid-bg" style={{ position: "absolute", inset: "0" }}></div>{" "}
          <div
            style={{
              position: "absolute",
              width: "1000px",
              height: "700px",
              left: "50%",
              top: "-320px",
              transform: "translateX(-50%)",
              borderRadius: "999px",
              background: "radial-gradient(ellipse, rgba(124,58,237,.36), transparent 62%)",
            }}
          ></div>{" "}
          <div
            className="wrap"
            style={{
              paddingTop: "96px",
              paddingBottom: "72px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "20px",
            }}
          >
            {" "}
            <span className="eyebrow">Documentation</span>{" "}
            <h1 className="h1">
              <span className="silver">Build with</span> <em>Metigan</em>
            </h1>{" "}
            <p className="lead" style={{ maxWidth: "600px" }}>
              Send transactional and marketing email with the API, the SDKs or SMTP — and follow every message with webhooks.
            </p>{" "}
            <a
              href="#search"
              style={{
                marginTop: "8px",
                display: "flex",
                alignItems: "center",
                gap: "12px",
                width: "100%",
                maxWidth: "560px",
                height: "54px",
                padding: "0 10px 0 20px",
                borderRadius: "999px",
                background: "rgba(18,16,26,.8)",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,.12), 0 20px 50px rgba(0,0,0,.4)",
                fontSize: "15px",
                color: "#6F6A80",
                boxSizing: "border-box",
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#A9A5B6" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <span style={{ flex: "1", textAlign: "left" }}>Search guides, endpoints and SDKs</span>
              <span className="kbd">⌘K</span>
            </a>{" "}
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "8px", fontSize: "13px", color: "#8D899C" }}>
              <span>Popular:</span>
              <a href="/quickstart" style={{ color: "#D2C0FF" }}>
                Quickstart
              </a>
              <span>·</span>
              <a href="/api/send-an-email" style={{ color: "#D2C0FF" }}>
                Send an email
              </a>
              <span>·</span>
              <a href="/sending/smtp" style={{ color: "#D2C0FF" }}>
                SMTP relay
              </a>
              <span>·</span>
              <a href="/webhooks" style={{ color: "#D2C0FF" }}>
                Webhooks
              </a>
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <section className="wrap" style={{ paddingBottom: "64px" }}>
          {" "}
          <div className="grid3" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
            {" "}
            <a href="/quickstart" className="card hl" style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div className="ico">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </div>
              <div>
                <h2 className="ft">Quickstart</h2>
                <p className="fd">Create an API key, install an SDK and send your first email.</p>
              </div>
              <span style={{ marginTop: "auto", fontSize: "13px", color: "#D2C0FF" }}>Start here →</span>
            </a>{" "}
            <a href="/authentication" className="card" style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div className="ico">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="4" y="10" width="16" height="10" rx="2" />
                  <path d="M8 10V7a4 4 0 018 0v3" />
                </svg>
              </div>
              <div>
                <h2 className="ft">Authentication</h2>
                <p className="fd">
                  {"API keys, the "}
                  <span className="mono" style={{ fontSize: "12px", color: "#D6D3E0" }}>
                    X-API-Key
                  </span>
                  {" header and keys that only send."}
                </p>
              </div>
              <span style={{ marginTop: "auto", fontSize: "13px", color: "#D2C0FF" }}>Read →</span>
            </a>{" "}
            <a href="/domains" className="card" style={{ padding: "26px", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div className="ico">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 3l8 4v5c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V7z" />
                </svg>
              </div>
              <div>
                <h2 className="ft">Domains &amp; senders</h2>
                <p className="fd">Verify SPF, DKIM and DMARC, or start with onboarding@metigan.io.</p>
              </div>
              <span style={{ marginTop: "auto", fontSize: "13px", color: "#D2C0FF" }}>Read →</span>
            </a>{" "}
          </div>{" "}
        </section>{" "}
        <section className="wrap" style={{ paddingBottom: "72px" }}>
          {" "}
          <div className="grid2" style={{ display: "grid", gridTemplateColumns: "minmax(0, .8fr) minmax(0, 1.2fr)", gap: "48px", alignItems: "center" }}>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <span className="eyebrow">Send an email</span>
              <h2 className="h2">
                <span className="silver">One request.</span> <em>Any language.</em>
              </h2>
              <p className="lead" style={{ fontSize: "15.5px" }}>
                {"Every SDK calls the same endpoint, "}
                <span className="mono" style={{ fontSize: "13px", color: "#D6D3E0" }}>
                  POST /api/email/send
                </span>
                . Send from your verified domain, or from onboarding@metigan.io while you set it up.
              </p>
              <a href="/api/send-an-email" style={{ fontSize: "14px", fontWeight: "500", color: "#D2C0FF" }}>
                API reference →
              </a>
            </div>{" "}
            <TabCard k="Main#0" labels={["Node.js", "Go", "Python", "PHP", "cURL"]} initial={0}>
              <div className="card" style={{ overflow: "hidden" }}>
                {" "}
                <div style={{ display: "flex", alignItems: "center", gap: "4px", padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,.06)" }}>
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
                    {" Metigan "}
                    <span className="k">{"from"}</span> <span className="s">{"'metigan'"}</span>
                    {";\n\n"}
                    <span className="k">{"const"}</span>
                    {" metigan = "}
                    <span className="k">{"new"}</span>
                    {" Metigan({ apiKey: process.env."}
                    <span className="w">{"METIGAN_API_KEY"}</span>
                    {" });\n\n"}
                    <span className="k">{"await"}</span>
                    {" metigan.email."}
                    <span className="w">{"sendEmail"}</span>
                    {"({\n  from: "}
                    <span className="s">{"'orders@yourbrand.com'"}</span>
                    {",\n  recipients: ["}
                    <span className="s">{"'ana@client.com'"}</span>
                    {"],\n  subject: "}
                    <span className="s">{"'Your receipt'"}</span>
                    {",\n  content: "}
                    <span className="s">{"'<strong>Thanks for your order!</strong>'"}</span>
                    {",\n});"}
                  </TabBody>
                </pre>{" "}
              </div>
            </TabCard>{" "}
          </div>{" "}
        </section>{" "}
        <section className="wrap" id="sdks" style={{ paddingBottom: "72px" }}>
          {" "}
          <div style={{ display: "flex", alignItems: "end", justifyContent: "space-between", gap: "20px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <span className="eyebrow">SDKs</span>
              <h2 className="h2">
                <span className="silver">Official SDKs</span>
              </h2>
            </div>
            <span className="lbl">Or call the REST API, or send over SMTP</span>
          </div>{" "}
          <div className="grid4" style={{ marginTop: "24px", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "12px" }}>
            {" "}
            <a href="/sdks/node" className="card" style={{ padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span className="ico mono" style={{ fontSize: "11px", color: "#FFFFFF" }}>
                  JS
                </span>
                <b style={{ fontWeight: "500" }}>Node.js</b>
              </span>
              <span className="mono" style={{ fontSize: "11.5px", color: "#8D899C" }}>
                npm i metigan
              </span>
            </a>{" "}
            <a href="/sdks/go" className="card" style={{ padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span className="ico mono" style={{ fontSize: "11px", color: "#FFFFFF" }}>
                  Go
                </span>
                <b style={{ fontWeight: "500" }}>Go</b>
              </span>
              <span className="mono" style={{ fontSize: "11.5px", color: "#8D899C" }}>
                go get github.com/metigan/go
              </span>
            </a>{" "}
            <a href="/sdks/python" className="card" style={{ padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span className="ico mono" style={{ fontSize: "11px", color: "#FFFFFF" }}>
                  Py
                </span>
                <b style={{ fontWeight: "500" }}>Python</b>
              </span>
              <span className="mono" style={{ fontSize: "11.5px", color: "#8D899C" }}>
                pip install metigan
              </span>
            </a>{" "}
            <a href="/sdks/php" className="card" style={{ padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span className="ico mono" style={{ fontSize: "11px", color: "#FFFFFF" }}>
                  PHP
                </span>
                <b style={{ fontWeight: "500" }}>PHP</b>
              </span>
              <span className="mono" style={{ fontSize: "11.5px", color: "#8D899C" }}>
                composer require metigan/metigan-php
              </span>
            </a>{" "}
            <a href="/sdks/nestjs" className="card" style={{ padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span className="ico mono" style={{ fontSize: "11px", color: "#FFFFFF" }}>
                  Ns
                </span>
                <b style={{ fontWeight: "500" }}>NestJS</b>
              </span>
              <span className="mono" style={{ fontSize: "11.5px", color: "#8D899C" }}>
                npm i @metigan/nestjs
              </span>
            </a>{" "}
            <a href="/sdks/angular" className="card" style={{ padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span className="ico mono" style={{ fontSize: "11px", color: "#FFFFFF" }}>
                  Ng
                </span>
                <b style={{ fontWeight: "500" }}>Angular</b>
              </span>
              <span className="mono" style={{ fontSize: "11.5px", color: "#8D899C" }}>
                npm i @metigan/angular
              </span>
            </a>{" "}
            <a href="/api/send-an-email" className="card" style={{ padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span className="ico mono" style={{ fontSize: "11px", color: "#FFFFFF" }}>
                  {"{ }"}
                </span>
                <b style={{ fontWeight: "500" }}>REST API</b>
              </span>
              <span className="mono" style={{ fontSize: "11.5px", color: "#8D899C" }}>
                https://api.metigan.io
              </span>
            </a>{" "}
            <a href="/sending/smtp" className="card" style={{ padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
              <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span className="ico mono" style={{ fontSize: "11px", color: "#FFFFFF" }}>
                  @
                </span>
                <b style={{ fontWeight: "500" }}>SMTP relay</b>
              </span>
              <span className="mono" style={{ fontSize: "11.5px", color: "#8D899C" }}>
                smtp.metigan.io · 587
              </span>
            </a>{" "}
          </div>{" "}
        </section>{" "}
        <section className="wrap" style={{ paddingBottom: "96px" }}>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <span className="eyebrow">Explore</span>
            <h2 className="h2">
              <span className="silver">Everything in the docs</span>
            </h2>
          </div>{" "}
          <div className="grid4" style={{ marginTop: "24px", display: "grid", gridTemplateColumns: "repeat(4, minmax(0, 1fr))", gap: "16px" }}>
            {" "}
            <div className="card" style={{ padding: "22px 22px 10px" }}>
              <h3 className="ft" style={{ marginBottom: "10px" }}>
                Sending
              </h3>
              <a href="/api/send-an-email" className="link">
                {"Send an email "}
                <span className="lbl">→</span>
              </a>
              <a href="/sending/transactional-and-otp" className="link">
                {"Transactional & OTP "}
                <span className="lbl">→</span>
              </a>
              <a href="/sending/templates" className="link">
                {"Templates & variables "}
                <span className="lbl">→</span>
              </a>
              <a href="/sending/attachments" className="link">
                {"Attachments "}
                <span className="lbl">→</span>
              </a>
              <a href="/sending/smtp" className="link">
                {"SMTP relay "}
                <span className="lbl">→</span>
              </a>
            </div>{" "}
            <div className="card" style={{ padding: "22px 22px 10px" }}>
              <h3 className="ft" style={{ marginBottom: "10px" }}>
                Audiences
              </h3>
              <a href="/audiences/contacts" className="link">
                {"Contacts "}
                <span className="lbl">→</span>
              </a>
              <a href="/audiences/contact-profile" className="link">
                {"Contact profile "}
                <span className="lbl">→</span>
              </a>
              <a href="/audiences/audiences" className="link">
                {"Audiences "}
                <span className="lbl">→</span>
              </a>
              <a href="/audiences/forms" className="link">
                {"Forms & submissions "}
                <span className="lbl">→</span>
              </a>
              <a href="/audiences/contacts" className="link">
                {"Unsubscribes "}
                <span className="lbl">→</span>
              </a>
            </div>{" "}
            <div className="card" style={{ padding: "22px 22px 10px" }}>
              <h3 className="ft" style={{ marginBottom: "10px" }}>
                Events
              </h3>
              <a href="/webhooks" className="link">
                {"Webhooks "}
                <span className="lbl">→</span>
              </a>
              <a href="/webhooks" className="link">
                {"Event types "}
                <span className="lbl">→</span>
              </a>
              <a href="/webhooks" className="link">
                {"Verify signatures "}
                <span className="lbl">→</span>
              </a>
              <a href="/email-statuses" className="link">
                {"Email statuses "}
                <span className="lbl">→</span>
              </a>
            </div>{" "}
            <div className="card" style={{ padding: "22px 22px 10px" }}>
              <h3 className="ft" style={{ marginBottom: "10px" }}>
                API reference
              </h3>
              <a href="/api/send-an-email" className="link">
                {"Email "}
                <span className="lbl">→</span>
              </a>
              <a href="/audiences/contacts" className="link">
                {"Contacts "}
                <span className="lbl">→</span>
              </a>
              <a href="/audiences/audiences" className="link">
                {"Audiences "}
                <span className="lbl">→</span>
              </a>
              <a href="/sending/templates" className="link">
                {"Templates "}
                <span className="lbl">→</span>
              </a>
              <a href="/api" className="link">
                {"Errors & rate limits "}
                <span className="lbl">→</span>
              </a>
            </div>{" "}
          </div>{" "}
        </section>{" "}
        <footer style={{ borderTop: "1px solid rgba(255,255,255,.07)" }}>
          {" "}
          <div className="wrap" style={{ height: "76px", display: "flex", alignItems: "center", gap: "24px", fontSize: "13px", color: "#6F6A80" }}>
            <span>© 2026 Metigan</span>
            <span style={{ flex: "1" }}></span>
            <a href="https://www.metigan.io">metigan.io</a>
            <a href="https://app.metigan.io">Dashboard</a>
            <a href="mailto:support@metigan.io">support@metigan.io</a>
          </div>{" "}
        </footer>{" "}
      </div>
    </div>
  )
}
