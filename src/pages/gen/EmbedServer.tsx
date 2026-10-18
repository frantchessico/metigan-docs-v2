// Generated from the docs canvas board EmbedServer.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./EmbedServer.css"

export default function EmbedServer() {
  return (
    <div className="pg-EmbedServer">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="embed-server" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Forms embed "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Server-side</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Server-side</span>
              </h1>{" "}
              <p className="lead">
                Your site renders and validates the form, and your backend sends the answer to Metigan with your API key. The key stays on the server.
              </p>
              <MobileToc
                items={[
                  ["when", "When to use it"],
                  ["php", "PHP: Laravel, Symfony, plain PHP"],
                  ["node", "Node.js"],
                ]}
              />{" "}
              <h2 className="h2" id="when">
                When to use it
              </h2>{" "}
              <ul className="p" style={{ paddingLeft: "20px", marginBottom: "0" }}>
                <li style={{ marginTop: "8px" }}>
                  You already have a form and a backend, and want the answers in Metigan (audience, webhooks, notifications).
                </li>
                <li style={{ marginTop: "8px" }}>You need checks of your own first: a logged-in user, an order number, your own captcha.</li>
                <li style={{ marginTop: "8px" }}>You combine Metigan with other systems in one request.</li>
              </ul>{" "}
              <p className="p">
                {"Answers sent this way are marked "}
                <span className="ic">channel: "api"</span>
                {". Allowed domains and the captcha do not apply: the API key is the proof. Keys in "}
                <span className="ic">data</span>
                {" are field names or field ids (if both are sent for one field, the id wins). The "}
                <b>Server (API)</b>
                {" tab of the Embed dialog generates the call with your field names."}
              </p>{" "}
              <h2 className="h2" id="php">
                PHP: Laravel, Symfony, plain PHP
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">composer</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"$ "}
                  <span className="k">{"composer"}</span>
                  {" require metigan/metigan-php"}
                </pre>
              </div>{" "}
              <TabCard k="EmbedServer#0" labels={["Laravel", "Symfony", "Plain PHP"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  <div className="bar">
                    <Tab i={0}>Laravel</Tab>
                    <Tab i={1}>Symfony</Tab>
                    <Tab i={2}>Plain PHP</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      <span className="c">{"// app/Http/Controllers/ContactController.php"}</span>
                      {"\n"}
                      <span className="k">{"use"}</span>
                      {" Illuminate\\Http\\Request;\n"}
                      <span className="k">{"use"}</span>
                      {" Metigan\\MetiganClient;\n"}
                      <span className="k">{"use"}</span>
                      {" Metigan\\Exception\\ApiException;\n\n"}
                      <span className="k">{"class"}</span>
                      {" ContactController extends Controller\n{\n    "}
                      <span className="k">{"public"}</span> <span className="k">{"function"}</span>
                      {" store(Request $request)\n    {\n        $input = $request->validate([\n            "}
                      <span className="s">{"'full_name'"}</span>
                      {" => "}
                      <span className="s">{"'required|string|max:200'"}</span>
                      {",\n            "}
                      <span className="s">{"'email'"}</span>
                      {"     => "}
                      <span className="s">{"'required|email'"}</span>
                      {",\n            "}
                      <span className="s">{"'message'"}</span>
                      {"   => "}
                      <span className="s">{"'nullable|string|max:5000'"}</span>
                      {",\n        ]);\n\n        "}
                      <span className="c">{"// METIGAN_API_KEY lives in .env, never in a view or in JavaScript."}</span>
                      {"\n        $metigan = "}
                      <span className="k">{"new"}</span>
                      {" MetiganClient(env("}
                      <span className="s">{"'METIGAN_API_KEY'"}</span>
                      {"));\n\n        "}
                      <span className="k">{"try"}</span>
                      {" {\n            $metigan->forms()->submit("}
                      <span className="s">{"'form-6710f3a2c9e77b1a2d4e5f60'"}</span>
                      {", $input);\n        } "}
                      <span className="k">{"catch"}</span>
                      {" (ApiException $e) {\n            "}
                      <span className="k">{"return"}</span>
                      {" back()->withErrors(["}
                      <span className="s">{"'form'"}</span>
                      {" => $e->getMessage()])->withInput();\n        }\n\n        "}
                      <span className="k">{"return"}</span>
                      {" redirect("}
                      <span className="s">{"'/thanks'"}</span>
                      {");\n    }\n}"}
                    </TabBody>
                  </pre>
                </div>
              </TabCard>{" "}
              <p className="p">
                {"A validation error from Metigan throws "}
                <span className="ic">Metigan\Exception\ValidationException</span>
                {"; other errors throw "}
                <span className="ic">Metigan\Exception\ApiException</span>
                {" with the HTTP status."}
              </p>{" "}
              <h2 className="h2" id="node">
                Node.js
              </h2>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">npm</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"$ "}
                  <span className="k">{"npm"}</span>
                  {" i metigan"}
                </pre>
              </div>{" "}
              <TabCard k="EmbedServer#1" labels={["Next.js route", "Express", "cURL"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  <div className="bar">
                    <Tab i={0}>Next.js route</Tab>
                    <Tab i={1}>Express</Tab>
                    <Tab i={2}>cURL</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      <span className="c">{"// app/api/contact/route.ts (runs on the server)"}</span>
                      {"\n"}
                      <span className="k">{"import"}</span>
                      {" Metigan "}
                      <span className="k">{"from"}</span> <span className="s">{'"metigan"'}</span>
                      {"\n\n"}
                      <span className="k">{"const"}</span>
                      {" metigan = "}
                      <span className="k">{"new"}</span>
                      {" Metigan({ apiKey: process.env.METIGAN_API_KEY! })\n\n"}
                      <span className="k">{"export"}</span> <span className="k">{"async"}</span> <span className="k">{"function"}</span>
                      {" POST(req: Request) {\n  "}
                      <span className="k">{"const"}</span>
                      {" body = "}
                      <span className="k">{"await"}</span>
                      {" req.formData()\n  "}
                      <span className="k">{"await"}</span>
                      {" metigan.forms.submit({\n    formId: "}
                      <span className="s">{'"form-6710f3a2c9e77b1a2d4e5f60"'}</span>
                      {",\n    data: {\n      full_name: String(body.get("}
                      <span className="s">{'"full_name"'}</span>
                      {") ?? "}
                      <span className="s">{'""'}</span>
                      {"),\n      email: String(body.get("}
                      <span className="s">{'"email"'}</span>
                      {") ?? "}
                      <span className="s">{'""'}</span>
                      {"),\n    },\n  })\n  "}
                      <span className="k">{"return"}</span>
                      {" Response.redirect("}
                      <span className="k">{"new"}</span>
                      {" URL("}
                      <span className="s">{'"/thanks"'}</span>
                      {", req.url), "}
                      <span className="v">{"303"}</span>
                      {")\n}"}
                    </TabBody>
                  </pre>
                </div>
              </TabCard>{" "}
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
                  {"Never call these from a browser bundle. In Next.js, keep the key in a variable without the "}
                  <span className="ic">NEXT_PUBLIC_</span>
                  {" prefix and only read it in route handlers, server actions or "}
                  <span className="ic">getServerSideProps</span>.
                </span>
              </div>{" "}
              <p className="p">
                {"Value shapes per field type are in the "}
                <a href="/api/forms-embed#values" className="lk">
                  API reference
                </a>
                .
              </p>{" "}
              <div className="pager">
                <a href="/forms-embed/your-own-html">← Your own HTML</a>
                <a href="/forms-embed/styling">Styling →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#when" className="toc-a on">
              When to use it
            </TocA>
            <TocA href="#php" className="toc-a">
              PHP: Laravel, Symfony, plain PHP
            </TocA>
            <TocA href="#node" className="toc-a">
              Node.js
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
