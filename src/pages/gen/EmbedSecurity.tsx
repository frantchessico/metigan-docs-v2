// Generated from the docs canvas board EmbedSecurity.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, TocA } from "../../components"
import "./EmbedSecurity.css"

export default function EmbedSecurity() {
  return (
    <div className="pg-EmbedSecurity">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="embed-security" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Forms embed "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Security &amp; spam</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Security &amp; spam</span>
              </h1>{" "}
              <p className="lead">
                An embedded form is on the open internet. Metigan stacks several cheap checks so that the form keeps working for people and stays closed to most
                bots.
              </p>
              <MobileToc
                items={[
                  ["layers", "What protects a form"],
                  ["domains", "Allowed domains"],
                  ["captcha", "Captcha"],
                  ["honeypot", "Honeypot and timing"],
                  ["limits", "Rate limits"],
                  ["csp", "Content Security Policy"],
                  ["privacy", "Privacy"],
                ]}
              />{" "}
              <h2 className="h2" id="layers">
                What protects a form
              </h2>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Layer</th>
                      <th>Stops</th>
                      <th>Does not stop</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>No secret in the page</td>
                      <td>Stolen API keys: only the public form id is in the snippet.</td>
                      <td>—</td>
                    </tr>
                    <tr>
                      <td>Allowed domains</td>
                      <td>Other websites putting your form on their pages.</td>
                      <td>
                        {"Scripts outside a browser: they can fake the "}
                        <span className="ic">Origin</span>
                        {" header."}
                      </td>
                    </tr>
                    <tr>
                      <td>Honeypot and timing</td>
                      <td>Most simple bots. They get a fake “success” so they learn nothing.</td>
                      <td>Bots that run JavaScript like a browser.</td>
                    </tr>
                    <tr>
                      <td>Captcha (Cloudflare Turnstile)</td>
                      <td>Bots that run JavaScript.</td>
                      <td>Spam typed by hand.</td>
                    </tr>
                    <tr>
                      <td>Rate limits</td>
                      <td>Floods that would burn your quota and notifications.</td>
                      <td>—</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <h2 className="h2" id="domains">
                Allowed domains
              </h2>{" "}
              <p className="p">
                {"In the form builder, click "}
                <b>Embed</b>
                {" and open "}
                <b>Domains and security</b>
                {", then add entries under "}
                <b>Allowed sites</b>
                {". Up to 20 entries. With an empty list, any website can embed the form. Changes go live when you click "}
                <b>Save to link</b>.
              </p>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Entry</th>
                      <th>Matches</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">shop.com</span>
                      </td>
                      <td>
                        <span className="ic">https://shop.com</span>
                        {" only (no scheme means "}
                        <span className="ic">https</span>; a path is dropped).
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">https://*.shop.com</span>
                      </td>
                      <td>
                        {"Every subdomain, like "}
                        <span className="ic">https://www.shop.com</span>
                        {" and "}
                        <span className="ic">https://eu.shop.com</span>
                        {". Not "}
                        <span className="ic">https://shop.com</span>
                        {" itself: add it too."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">http://localhost:3000</span>
                      </td>
                      <td>Your local dev server. The scheme and the port must match.</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <ul className="p" style={{ paddingLeft: "20px", marginBottom: "0" }}>
                <li style={{ marginTop: "8px" }}>
                  {"Always allowed: "}
                  <span className="ic">metigan.io</span>
                  {" and its subdomains (the hosted page) and the form’s custom domain."}
                </li>
                <li style={{ marginTop: "8px" }}>
                  {"Metigan checks the "}
                  <span className="ic">Origin</span>
                  {" header, or the origin of "}
                  <span className="ic">Referer</span>
                  {" when there is no "}
                  <span className="ic">Origin</span>. If the list is not empty and the request has neither, it is refused.
                </li>
                <li style={{ marginTop: "8px" }}>
                  <b>Turn off embedding</b>
                  {
                    " (same panel) refuses every other site without unpublishing the form: snippets pasted on sites stop submitting, while the form’s own page and custom domain keep working."
                  }
                </li>
                <li style={{ marginTop: "8px" }}>
                  {"A refused submission returns "}
                  <span className="ic">403</span>
                  {" with "}
                  <span className="ic">code: "origin_not_allowed"</span>.
                </li>
              </ul>{" "}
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
                  {"Allowed domains stop other sites from using your form in a browser. They are not authentication: anyone can send a request with a fake "}
                  <span className="ic">Origin</span>
                  {" from a script. That is what the captcha and the rate limits are for."}
                </span>
              </div>{" "}
              <h2 className="h2" id="captcha">
                Captcha
              </h2>{" "}
              <p className="p">
                <b>Bot protection</b>
                {", in the Embed dialog under "}
                <b>Domains and security</b>, turns the captcha on or off. It is on by default. Metigan uses Cloudflare Turnstile, which is free, sets no
                tracking cookies and is invisible for most visitors.
              </p>{" "}
              <p className="p">
                {"Turnstile only runs on registered domains, so the embed runs it in a small iframe from "}
                <span className="ic">https://f.metigan.io</span>
                {" and gets the token from it. It stays hidden (zero height) unless Cloudflare wants the visitor to click, then it shows a 70 px box inside "}
                <span className="ic">.mtg-captcha</span>. A fresh token is requested right before each submit; if it is rejected (
                <span className="ic">captcha_failed</span>), the script gets another and retries once.
              </p>{" "}
              <ul className="p" style={{ paddingLeft: "20px", marginBottom: "0" }}>
                <li style={{ marginTop: "8px" }}>The script, the React/Vue components and enhance mode handle the captcha for you.</li>
                <li style={{ marginTop: "8px" }}>
                  A plain HTML form without the script cannot get a token: turn captcha off for no-JS forms, or add the script.
                </li>
                <li style={{ marginTop: "8px" }}>Server-side submissions with your API key skip the captcha.</li>
                <li style={{ marginTop: "8px" }}>
                  If Cloudflare cannot be reached to check a token, the answer is accepted rather than lost; allowed domains, the honeypot, timing and rate
                  limits still apply.
                </li>
              </ul>{" "}
              <h2 className="h2" id="honeypot">
                Honeypot and timing
              </h2>{" "}
              <p className="p">
                The script adds a hidden field (<span className="ic">_mtg_hp</span>
                {
                  ") that people never see; bots that fill every input fill it too. It also sends how long the form was open: an answer sent less than 1.5 seconds after the form was shown is treated as a bot. Both get the normal success answer, but nothing is stored. For no-JS forms, add the honeypot yourself (see "
                }
                <a href="/forms-embed/your-own-html#no-js" className="lk">
                  Your own HTML
                </a>
                ).
              </p>{" "}
              <h2 className="h2" id="limits">
                Rate limits
              </h2>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Limit</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Per visitor IP</td>
                      <td>10 submissions a minute</td>
                    </tr>
                    <tr>
                      <td>Per form</td>
                      <td>120 submissions a minute</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <p className="p">
                {"Over the limit, the API answers "}
                <span className="ic">429</span>
                {" with a "}
                <span className="ic">Retry-After</span>
                {
                  " header and the form shows a “try again in a moment” message. Viewing the form is not limited the same way: definitions are cached for 60 seconds."
                }
              </p>{" "}
              <h2 className="h2" id="csp">
                Content Security Policy
              </h2>{" "}
              <p className="p">If your site sends a CSP header, allow:</p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">Content-Security-Policy</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"script-src  "}
                  <span className="s">{"'self'"}</span>
                  {" https://f.metigan.io;\nconnect-src "}
                  <span className="s">{"'self'"}</span>
                  {" https://api.metigan.io;\nframe-src   https://f.metigan.io;\nimg-src     "}
                  <span className="s">{"'self'"}</span>
                  {" https: data:;\nstyle-src   "}
                  <span className="s">{"'self'"}</span> <span className="s">{"'unsafe-inline'"}</span>
                  {";"}
                </pre>
              </div>{" "}
              <ul className="p" style={{ paddingLeft: "20px", marginBottom: "0" }}>
                <li style={{ marginTop: "8px" }}>
                  <span className="ic">script-src</span>: the embed script. Not needed with the npm package, which is bundled with your code.
                </li>
                <li style={{ marginTop: "8px" }}>
                  <span className="ic">connect-src</span>: loading the form and sending answers.
                </li>
                <li style={{ marginTop: "8px" }}>
                  <span className="ic">frame-src</span>
                  {": the captcha iframe and the iframe embed, both on "}
                  <span className="ic">f.metigan.io</span>
                  {". Turnstile runs inside that iframe, under its own policy, so "}
                  <span className="ic">challenges.cloudflare.com</span>
                  {" is not needed on your page."}
                </li>
                <li style={{ marginTop: "8px" }}>
                  <span className="ic">img-src</span>: images of image-choice options and the cover image, which can be on any https host.
                </li>
                <li style={{ marginTop: "8px" }}>
                  <span className="ic">style-src</span>
                  {": the theme is one "}
                  <span className="ic">{'<style id="metigan-forms-css">'}</span>
                  {" element. Instead of "}
                  <span className="ic">'unsafe-inline'</span>, use a nonce: put it on the script tag (<span className="ic">{'<script nonce="…" src=…>'}</span>
                  {") and it is copied to the style, or pass "}
                  <span className="ic">nonce</span>
                  {" to "}
                  <span className="ic">mount()</span>
                  {" / "}
                  <span className="ic">{"<MetiganForm nonce>"}</span>
                  {". "}
                  <span className="ic">theme="none"</span>
                  {" needs no style permission."}
                </li>
              </ul>{" "}
              <h2 className="h2" id="privacy">
                Privacy
              </h2>{" "}
              <ul className="p" style={{ paddingLeft: "20px", marginBottom: "0" }}>
                <li style={{ marginTop: "8px" }}>
                  {"To count unique visitors, the script keeps a random visitor id in "}
                  <span className="ic">localStorage</span>
                  {" on your domain, under the key "}
                  <span className="ic">mtg_v</span>. It is not a cookie and it is not shared across sites.
                </li>
                <li style={{ marginTop: "8px" }}>
                  {"It reads "}
                  <span className="ic">utm_*</span>
                  {" parameters from the page URL and stores them with the answer."}
                </li>
                <li style={{ marginTop: "8px" }}>The view and start events power the form’s analytics (views, starts, completion time).</li>
                <li style={{ marginTop: "8px" }}>
                  {"With "}
                  <span className="ic">data-analytics="off"</span>
                  {" (or "}
                  <span className="ic">analytics: false</span>), the script sends no view/start events and stores nothing in the browser. Submissions still
                  work.
                </li>
                <li style={{ marginTop: "8px" }}>
                  The form’s content is rendered as text, never as HTML, so a form definition cannot inject markup into your page.
                </li>
              </ul>{" "}
              <p className="p">
                {
                  "Mention Metigan in your privacy notice as the processor of the form’s answers. If your consent banner blocks non-essential storage until consent, set "
                }
                <span className="ic">data-analytics="off"</span>
                {" until the visitor agrees."}
              </p>{" "}
              <div className="pager">
                <a href="/forms-embed/javascript-api">← JavaScript API</a>
                <a href="/webhooks">Webhooks →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#layers" className="toc-a on">
              What protects a form
            </TocA>
            <TocA href="#domains" className="toc-a">
              Allowed domains
            </TocA>
            <TocA href="#captcha" className="toc-a">
              Captcha
            </TocA>
            <TocA href="#honeypot" className="toc-a">
              Honeypot and timing
            </TocA>
            <TocA href="#limits" className="toc-a">
              Rate limits
            </TocA>
            <TocA href="#csp" className="toc-a">
              Content Security Policy
            </TocA>
            <TocA href="#privacy" className="toc-a">
              Privacy
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
