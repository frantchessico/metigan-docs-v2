// Generated from the docs canvas board EmbedOverview.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, TocA } from "../../components"
import "./EmbedOverview.css"

export default function EmbedOverview() {
  return (
    <div className="pg-EmbedOverview">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="embed" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Forms embed "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Overview</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Forms embed</span>
              </h1>{" "}
              <p className="lead">
                Put a Metigan form on any website. The form stays in Metigan: you edit it in the builder, save it to the link, and every page that embeds it
                shows the new version within a minute.
              </p>
              <MobileToc
                items={[
                  ["quickstart", "Quick start"],
                  ["ways", "Ways to embed"],
                  ["api-key", "Your API key never goes in the browser"],
                  ["stacks", "Guides by stack"],
                  ["channels", "Where answers show up"],
                  ["plans", "Plans"],
                  ["limits", "Not in v1"],
                ]}
              />{" "}
              <h2 className="h2" id="quickstart">
                Quick start
              </h2>{" "}
              <p className="p">
                {"Publish the form, then click "}
                <b>Embed</b>
                {" in the form builder toolbar (or "}
                <b>Embed on a site</b>
                {" in the form’s menu in the forms list). The dialog has a ready snippet for each platform, with the form id ("}
                <span className="ic">form-6710f3a2c9e77b1a2d4e5f60</span>) filled in. For a plain site it is these two lines:
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">index.html</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"<div"}</span>
                  {" data-metigan-form="}
                  <span className="s">{'"form-6710f3a2c9e77b1a2d4e5f60"'}</span>
                  {">"}
                  <span className="k">{"</div"}</span>
                  {">\n"}
                  <span className="k">{"<script"}</span>
                  {" src="}
                  <span className="s">{'"https://f.metigan.io/embed/v1.js"'}</span>
                  {" async>"}
                  <span className="k">{"</script"}</span>
                  {">"}
                </pre>
              </div>{" "}
              <p className="p">
                {
                  "That is all. The script draws the form with the fields from the builder, validates the answers, shows the success message and sends the answer to Metigan. It inherits the font of your page; colours come from the form’s theme unless you pick another one (see "
                }
                <a href="/forms-embed/styling" className="lk">
                  Styling
                </a>
                ).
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
                  The script loads once per page, however many forms the page has. Forms added later (a modal, a client-side route) are picked up on their own.
                </span>
              </div>{" "}
              <h2 className="h2" id="ways">
                Ways to embed
              </h2>{" "}
              <p className="p">Pick the one that fits how much control you want over the markup.</p>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Way</th>
                      <th>What you write</th>
                      <th>Good for</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <b>Script</b>
                      </td>
                      <td>
                        {"A "}
                        <span className="ic">{"<div data-metigan-form>"}</span>
                        {" and one "}
                        <span className="ic">{"<script>"}</span>
                      </td>
                      <td>Any site that accepts HTML: static pages, PHP, WordPress, Webflow, Shopify, Angular, Svelte, Astro</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Components</b>
                      </td>
                      <td>
                        <span className="ic">npm i @metigan/forms</span>
                        {", then "}
                        <span className="ic">{"<MetiganForm>"}</span>
                        {" or the "}
                        <span className="ic">useMetiganForm</span>
                        {" hook"}
                      </td>
                      <td>React, Next.js, Vue, Nuxt</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Your own HTML</b>
                      </td>
                      <td>
                        {"Your own "}
                        <span className="ic">{"<form>"}</span>; inputs named after the form’s fields
                      </td>
                      <td>Sites with a form design already. Works without JavaScript too</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Server-side</b>
                      </td>
                      <td>Your backend sends the answer with your API key</td>
                      <td>Laravel, Symfony, plain PHP, Node. Full control, your own validation</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Iframe</b>
                      </td>
                      <td>
                        {"An "}
                        <span className="ic">{"<iframe>"}</span>
                        {" with the hosted form link"}
                      </td>
                      <td>The exact look of the hosted page, untouched by your CSS</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <h2 className="h2" id="api-key">
                Your API key never goes in the browser
              </h2>{" "}
              <p className="p">
                Everything sent to a browser can be read by anyone: page source, devtools, the network tab. Your API key opens the whole account (it sends
                email, reads contacts, deletes audiences), so it must stay on your server.
              </p>{" "}
              <p className="p">
                {
                  "The script, the components and the HTML form need no key. They only use two public endpoints that are scoped to one published form: read its definition and submit one answer. Nothing else on your account is reachable from them. To keep a public form clean, Metigan checks the page’s domain, runs a captcha, sets a honeypot and rate-limits each visitor and each form (see "
                }
                <a href="/forms-embed/security" className="lk">
                  Security &amp; spam
                </a>
                ).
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
                  <path d="M12 4l9 16H3z" />
                  <path d="M12 10v4M12 17h.01" />
                </svg>
                <span>
                  {"Only the server-side way uses the API key. Keep it in an environment variable on the server, never in front-end code or in a "}
                  <span className="ic">NEXT_PUBLIC_</span>
                  {" / "}
                  <span className="ic">VITE_</span>
                  {" variable."}
                </span>
              </div>{" "}
              <h2 className="h2" id="stacks">
                Guides by stack
              </h2>{" "}
              <div style={{ marginTop: "18px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "12px" }}>
                <a href="/forms-embed/html" className="card way" style={{ display: "block" }}>
                  <h3>
                    {"HTML, PHP & CMS "}
                    <span className="lk">→</span>
                  </h3>
                  <p>Plain HTML, PHP templates, Webflow, Shopify, Wix, Vite, Svelte, Astro, iframe.</p>
                </a>
                <a href="/forms-embed/wordpress" className="card way" style={{ display: "block" }}>
                  <h3>
                    {"WordPress "}
                    <span className="lk">→</span>
                  </h3>
                  <p>Plugin with a shortcode and a Gutenberg block, or a Custom HTML block.</p>
                </a>
                <a href="/forms-embed/react" className="card way" style={{ display: "block" }}>
                  <h3>
                    {"React & Next.js "}
                    <span className="lk">→</span>
                  </h3>
                  <p>
                    <span className="ic">{"<MetiganForm>"}</span>
                    {" and the headless "}
                    <span className="ic">useMetiganForm</span>
                    {" hook."}
                  </p>
                </a>
                <a href="/forms-embed/vue" className="card way" style={{ display: "block" }}>
                  <h3>
                    {"Vue & Nuxt "}
                    <span className="lk">→</span>
                  </h3>
                  <p>The Vue component, or the script.</p>
                </a>
                <a href="/forms-embed/angular" className="card way" style={{ display: "block" }}>
                  <h3>
                    {"Angular "}
                    <span className="lk">→</span>
                  </h3>
                  <p>
                    {"The script in "}
                    <span className="ic">index.html</span>
                    {" and a div in the template."}
                  </p>
                </a>
                <a href="/forms-embed/your-own-html" className="card way" style={{ display: "block" }}>
                  <h3>
                    {"Your own HTML "}
                    <span className="lk">→</span>
                  </h3>
                  <p>Your markup, enhanced by the script or posted without JavaScript.</p>
                </a>
                <a href="/forms-embed/server-side" className="card way" style={{ display: "block" }}>
                  <h3>
                    {"Server-side "}
                    <span className="lk">→</span>
                  </h3>
                  <p>Laravel, Symfony, plain PHP and Node with your API key.</p>
                </a>
                <a href="/forms-embed/styling" className="card way" style={{ display: "block" }}>
                  <h3>
                    {"Styling "}
                    <span className="lk">→</span>
                  </h3>
                  <p>Themes, classes, data attributes and CSS variables.</p>
                </a>
              </div>{" "}
              <h2 className="h2" id="channels">
                Where answers show up
              </h2>{" "}
              <p className="p">
                {
                  "Embedded answers land with the others, in the form’s submissions. From there they can flow on, exactly as answers from the hosted page do: into the form’s audience as contacts, into the audience’s welcome sequences, to your "
                }
                <b>Form submitted</b>
                {" workflows, to your "}
                <span className="ic">form.submitted</span>
                {" webhook and to your inbox as a notification email (see "}
                <a href="/forms/actions" className="lk">
                  After a submission
                </a>
                ). Each submission records how it came in (<span className="ic">channel</span>
                {": "}
                <span className="ic">hosted</span>
                {", "}
                <span className="ic">embed</span>
                {", "}
                <span className="ic">html</span>
                {" or "}
                <span className="ic">api</span>
                {"), the page "}
                <span className="ic">origin</span>
                {" (for example "}
                <span className="ic">https://shop.com</span>
                {") and the "}
                <span className="ic">utm</span>
                {" parameters of the page URL."}
              </p>{" "}
              <h2 className="h2" id="plans">
                Plans
              </h2>{" "}
              <p className="p">
                {
                  "Embedding works on every plan, Free included. On Free, a form drawn by the script or the components shows a small “Made with Metigan” link under the submit button. Pro and higher plans remove it (the "
                }
                <span className="ic">formBranding</span>
                {
                  " feature). After an upgrade, embedded forms drop the link within a minute, when the cached definition refreshes. Your own HTML never gets the link: you wrote the markup."
                }
              </p>{" "}
              <h2 className="h2" id="limits">
                Not in v1
              </h2>{" "}
              <ul className="p" style={{ paddingLeft: "20px", marginBottom: "0" }}>
                <li style={{ marginTop: "8px" }}>
                  {"File uploads. A "}
                  <span className="ic">file</span>
                  {
                    " field shows a notice with a link to the hosted form page, and nothing is sent. If the file field is required, the submit button stays disabled; use the iframe or the hosted link for such forms."
                  }
                </li>
                <li style={{ marginTop: "8px" }}>
                  {"The form’s layout setting. Embedded forms render on one page, or in steps when the form has "}
                  <span className="ic">step</span>
                  {" fields. Use the iframe for the exact hosted layout."}
                </li>
              </ul>{" "}
              <div className="pager">
                <a href="/forms/actions">← After a submission</a>
                <a href="/forms-embed/html">HTML, PHP &amp; CMS →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#quickstart" className="toc-a on">
              Quick start
            </TocA>
            <TocA href="#ways" className="toc-a">
              Ways to embed
            </TocA>
            <TocA href="#api-key" className="toc-a">
              Your API key never goes in the browser
            </TocA>
            <TocA href="#stacks" className="toc-a">
              Guides by stack
            </TocA>
            <TocA href="#channels" className="toc-a">
              Where answers show up
            </TocA>
            <TocA href="#plans" className="toc-a">
              Plans
            </TocA>
            <TocA href="#limits" className="toc-a">
              Not in v1
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
