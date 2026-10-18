// Generated from the docs canvas board EmbedReact.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, Tab, TabBody, TabCard, TocA } from "../../components"
import "./EmbedReact.css"

export default function EmbedReact() {
  return (
    <div className="pg-EmbedReact">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="embed-react" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Forms embed "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>React &amp; Next.js</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">React &amp; Next.js</span>
              </h1>{" "}
              <p className="lead">
                <span className="ic">@metigan/forms</span>
                {" gives you a ready "}
                <span className="ic">{"<MetiganForm>"}</span>
                {" component and a headless "}
                <span className="ic">useMetiganForm</span>
                {" hook when you want to write every tag yourself."}
              </p>
              <MobileToc
                items={[
                  ["install", "Install"],
                  ["component", "The component"],
                  ["tailwind", "Tailwind with theme none"],
                  ["headless", "Headless: useMetiganForm"],
                ]}
              />{" "}
              <h2 className="h2" id="install">
                Install
              </h2>{" "}
              <TabCard k="EmbedReact#0" labels={["npm", "pnpm", "yarn"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  <div className="bar">
                    <Tab i={0}>npm</Tab>
                    <Tab i={1}>pnpm</Tab>
                    <Tab i={2}>yarn</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      {"$ "}
                      <span className="k">{"npm"}</span>
                      {" i @metigan/forms"}
                    </TabBody>
                  </pre>
                </div>
              </TabCard>{" "}
              <p className="p">No API key and no provider: the components talk to the public form endpoints. The package has no dependencies besides React.</p>{" "}
              <h2 className="h2" id="component">
                The component
              </h2>{" "}
              <TabCard k="EmbedReact#1" labels={["App Router", "Pages Router", "Vite + React"]} initial={0}>
                <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                  <div className="bar">
                    <Tab i={0}>App Router</Tab>
                    <Tab i={1}>Pages Router</Tab>
                    <Tab i={2}>Vite + React</Tab>
                    <span style={{ flex: "1" }}></span>
                    <Copy className="lbl" style={{ marginRight: "6px" }}>
                      Copy
                    </Copy>
                  </div>{" "}
                  <pre className="code">
                    <TabBody>
                      <span className="c">{"// app/contact/contact-form.tsx"}</span>
                      {"\n"}
                      <span className="s">{'"use client"'}</span>
                      {"\n\n"}
                      <span className="k">{"import"}</span>
                      {" { MetiganForm } "}
                      <span className="k">{"from"}</span> <span className="s">{'"@metigan/forms/react"'}</span>
                      {"\n"}
                      <span className="k">{"import"}</span>
                      {" { useRouter } "}
                      <span className="k">{"from"}</span> <span className="s">{'"next/navigation"'}</span>
                      {"\n\n"}
                      <span className="k">{"export"}</span> <span className="k">{"function"}</span>
                      {" ContactForm() {\n  "}
                      <span className="k">{"const"}</span>
                      {" router = useRouter()\n  "}
                      <span className="k">{"return"}</span>
                      {" (\n    "}
                      <span className="k">{"<MetiganForm"}</span>
                      {"\n      formId="}
                      <span className="s">{'"form-6710f3a2c9e77b1a2d4e5f60"'}</span>
                      {"\n      theme="}
                      <span className="s">{'"minimal"'}</span>
                      {"\n      lang="}
                      <span className="s">{'"en"'}</span>
                      {"\n      onSuccess={() => router.push("}
                      <span className="s">{'"/thanks"'}</span>
                      {")}\n    />\n  )\n}\n\n"}
                      <span className="c">{"// app/contact/page.tsx (a Server Component) renders <ContactForm />."}</span>
                      {"\n"}
                      <span className="c">{'// Without callbacks, a Server Component can render <MetiganForm formId="…" /> directly.'}</span>
                    </TabBody>
                  </pre>
                </div>
              </TabCard>{" "}
              <p className="p">
                {"The module is marked "}
                <span className="ic">"use client"</span>
                {" and is SSR-safe: nothing touches "}
                <span className="ic">window</span>
                {" at import or during render. On the server it outputs an empty "}
                <span className="ic">{"<div>"}</span>
                {"; the form mounts in an effect. Functions can’t be passed from a Server Component, so put a component with callbacks in its own "}
                <span className="ic">"use client"</span>
                {" file, as above."}
              </p>{" "}
              <h3 className="h3">Props</h3>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Prop</th>
                      <th>Type</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">formId</span>
                      </td>
                      <td>string</td>
                      <td>Required.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">theme</span>
                      </td>
                      <td>
                        <span className="ic">"metigan" | "minimal" | "none"</span>
                      </td>
                      <td>
                        {"Default "}
                        <span className="ic">"metigan"</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">lang</span>
                      </td>
                      <td>
                        <span className="ic">"pt" | "en" | "es"</span>
                      </td>
                      <td>
                        {"Default: "}
                        <span className="ic">{"<html lang>"}</span>, then the browser.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">classNames</span>
                      </td>
                      <td>object</td>
                      <td>
                        {"Extra classes per part: "}
                        <span className="ic">form</span>
                        {", "}
                        <span className="ic">field</span>
                        {", "}
                        <span className="ic">label</span>
                        {", "}
                        <span className="ic">input</span>
                        {", "}
                        <span className="ic">choice</span>
                        {", "}
                        <span className="ic">help</span>
                        {", "}
                        <span className="ic">error</span>
                        {", "}
                        <span className="ic">submit</span>
                        {", "}
                        <span className="ic">back</span>
                        {", "}
                        <span className="ic">next</span>
                        {", "}
                        <span className="ic">success</span>
                        {", "}
                        <span className="ic">formError</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">prefill</span>
                      </td>
                      <td>
                        <span className="ic">{"Record<string, string>"}</span>
                      </td>
                      <td>Values by field name.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">redirect</span>
                      </td>
                      <td>string</td>
                      <td>URL to open after a successful answer.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">analytics</span>
                      </td>
                      <td>boolean</td>
                      <td>
                        <span className="ic">false</span>
                        {": no view/start events and nothing in "}
                        <span className="ic">localStorage</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">nonce</span>
                      </td>
                      <td>string</td>
                      <td>
                        {"CSP nonce for the theme "}
                        <span className="ic">{"<style>"}</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">className</span> <span className="ic">style</span> <span className="ic">id</span>
                      </td>
                      <td></td>
                      <td>
                        {"Applied to the container "}
                        <span className="ic">{"<div>"}</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">apiBase</span>
                      </td>
                      <td>string</td>
                      <td>Only for testing.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"onReady({ form })"}</span>
                      </td>
                      <td>function</td>
                      <td>The definition is loaded and the form is drawn.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"onSubmit({ data })"}</span>
                      </td>
                      <td>function</td>
                      <td>
                        {"Answers passed validation. Return "}
                        <span className="ic">false</span>
                        {" to cancel the submission."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"onSuccess({ message, redirect })"}</span>
                      </td>
                      <td>function</td>
                      <td>
                        {"Accepted. "}
                        <span className="ic">redirect</span>
                        {" is set when the form is about to navigate."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"onError({ message, status, code })"}</span>
                      </td>
                      <td>function</td>
                      <td>
                        {"Failed. "}
                        <span className="ic">status</span>
                        {" is "}
                        <span className="ic">0</span>
                        {" for a network error."}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <h2 className="h2" id="tailwind">
                Tailwind with theme none
              </h2>{" "}
              <p className="p">
                <span className="ic">theme="none"</span>
                {" loads no CSS at all. Give each part your own classes:"}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">contact-form.tsx</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"<MetiganForm"}</span>
                  {"\n  formId="}
                  <span className="s">{'"form-6710f3a2c9e77b1a2d4e5f60"'}</span>
                  {"\n  theme="}
                  <span className="s">{'"none"'}</span>
                  {"\n  classNames={{\n    form: "}
                  <span className="s">{'"space-y-5"'}</span>
                  {",\n    field: "}
                  <span className="s">{'"space-y-1.5"'}</span>
                  {",\n    label: "}
                  <span className="s">{'"text-sm font-medium text-slate-900"'}</span>
                  {",\n    input: "}
                  <span className="s">
                    {'"w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"'}
                  </span>
                  {",\n    help: "}
                  <span className="s">{'"text-xs text-slate-500"'}</span>
                  {",\n    error: "}
                  <span className="s">{'"text-xs text-red-600"'}</span>
                  {",\n    submit: "}
                  <span className="s">{'"rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-500 disabled:opacity-50"'}</span>
                  {",\n    success: "}
                  <span className="s">{'"rounded-md bg-emerald-50 p-4 text-sm text-emerald-800"'}</span>
                  {",\n  }}\n/>"}
                </pre>
              </div>{" "}
              <h2 className="h2" id="headless">
                Headless: useMetiganForm
              </h2>{" "}
              <p className="p">The hook does the loading, validation, captcha and submission; you render the markup. Here with shadcn/ui:</p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">newsletter.tsx</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="s">{'"use client"'}</span>
                  {"\n\n"}
                  <span className="k">{"import"}</span>
                  {" { useMetiganForm } "}
                  <span className="k">{"from"}</span> <span className="s">{'"@metigan/forms/react"'}</span>
                  {"\n"}
                  <span className="k">{"import"}</span>
                  {" { Button } "}
                  <span className="k">{"from"}</span> <span className="s">{'"@/components/ui/button"'}</span>
                  {"\n"}
                  <span className="k">{"import"}</span>
                  {" { Input } "}
                  <span className="k">{"from"}</span> <span className="s">{'"@/components/ui/input"'}</span>
                  {"\n"}
                  <span className="k">{"import"}</span>
                  {" { Label } "}
                  <span className="k">{"from"}</span> <span className="s">{'"@/components/ui/label"'}</span>
                  {"\n\n"}
                  <span className="k">{"export"}</span> <span className="k">{"function"}</span>
                  {" Newsletter() {\n  "}
                  <span className="k">{"const"}</span>
                  {" f = useMetiganForm("}
                  <span className="s">{'"form-6710f3a2c9e77b1a2d4e5f60"'}</span>
                  {")\n\n  "}
                  <span className="k">{"if"}</span>
                  {" (f.status === "}
                  <span className="s">{'"loading"'}</span>
                  {") "}
                  <span className="k">{"return"}</span> <span className="k">{"null"}</span>
                  {"\n  "}
                  <span className="k">{"if"}</span>
                  {" (f.status === "}
                  <span className="s">{'"success"'}</span>
                  {") "}
                  <span className="k">{"return"}</span> <span className="k">{"<p"}</span>
                  {" className="}
                  <span className="s">{'"text-sm text-emerald-700"'}</span>
                  {">{f.message}"}
                  <span className="k">{"</p"}</span>
                  {">\n\n  "}
                  <span className="c">{"// errors and values are keyed by field id; look the id up by name"}</span>
                  {"\n  "}
                  <span className="k">{"const"}</span>
                  {" email = f.fields.find((x) => x.name === "}
                  <span className="s">{'"email"'}</span>
                  {")\n  "}
                  <span className="k">{"const"}</span>
                  {" emailError = email ? f.errors[email.id] : "}
                  <span className="k">{"undefined"}</span>
                  {"\n\n  "}
                  <span className="k">{"return"}</span>
                  {" (\n    "}
                  <span className="k">{"<form"}</span>
                  {" onSubmit={f.submit} noValidate className="}
                  <span className="s">{'"space-y-3"'}</span>
                  {">\n      "}
                  <span className="k">{"<div"}</span>
                  {" className="}
                  <span className="s">{'"space-y-1"'}</span>
                  {">\n        "}
                  <span className="k">{"<Label"}</span>
                  {" htmlFor="}
                  <span className="s">{'"email"'}</span>
                  {">E-mail"}
                  <span className="k">{"</Label"}</span>
                  {">\n        "}
                  <span className="k">{"<Input"}</span>
                  {" id="}
                  <span className="s">{'"email"'}</span>
                  {" type="}
                  <span className="s">{'"email"'}</span>
                  {" placeholder="}
                  <span className="s">{'"you@company.com"'}</span>
                  {" {...f.register("}
                  <span className="s">{'"email"'}</span>
                  {")} />\n        {emailError && "}
                  <span className="k">{"<p"}</span>
                  {" className="}
                  <span className="s">{'"text-xs text-red-600"'}</span>
                  {">{emailError}"}
                  <span className="k">{"</p"}</span>
                  {">}\n      "}
                  <span className="k">{"</div"}</span>
                  {">\n      "}
                  <span className="k">{"<label"}</span>
                  {" className="}
                  <span className="s">{'"flex items-center gap-2 text-sm"'}</span>
                  {">\n        "}
                  <span className="k">{"<input"}</span>
                  {" type="}
                  <span className="s">{'"checkbox"'}</span>
                  {" {...f.register("}
                  <span className="s">{'"topics"'}</span>
                  {", "}
                  <span className="s">{'"Product news"'}</span>
                  {")} /> Product news\n      "}
                  <span className="k">{"</label"}</span>
                  {">\n      "}
                  <span className="k">{"<div"}</span>
                  {" ref={f.captchaRef} />\n      "}
                  <span className="k">{"<Button"}</span>
                  {" type="}
                  <span className="s">{'"submit"'}</span>
                  {" disabled={f.status === "}
                  <span className="s">{'"submitting"'}</span>
                  {" || f.blocked}>Subscribe"}
                  <span className="k">{"</Button"}</span>
                  {">\n      {f.status === "}
                  <span className="s">{'"error"'}</span>
                  {" && "}
                  <span className="k">{"<p"}</span>
                  {" role="}
                  <span className="s">{'"alert"'}</span>
                  {" className="}
                  <span className="s">{'"text-xs text-red-600"'}</span>
                  {">{f.message}"}
                  <span className="k">{"</p"}</span>
                  {">}\n    "}
                  <span className="k">{"</form"}</span>
                  {">\n  )\n}"}
                </pre>
              </div>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Returns</th>
                      <th>What it is</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">form</span>
                      </td>
                      <td>The public form definition, once loaded.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">fields</span>
                      </td>
                      <td>
                        {"The fields that take an answer, each with "}
                        <span className="ic">id</span>
                        {", "}
                        <span className="ic">name</span>
                        {", "}
                        <span className="ic">type</span>
                        {", "}
                        <span className="ic">label</span>
                        {", "}
                        <span className="ic">options</span>… Map over them to render every field.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">status</span>
                      </td>
                      <td>
                        <span className="ic">loading</span>
                        {" · "}
                        <span className="ic">ready</span>
                        {" · "}
                        <span className="ic">submitting</span>
                        {" · "}
                        <span className="ic">success</span>
                        {" · "}
                        <span className="ic">error</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">values</span>
                        {" / "}
                        <span className="ic">errors</span>
                      </td>
                      <td>
                        {"Current values and error messages, "}
                        <b>keyed by field id</b>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">message</span>
                      </td>
                      <td>The success message, or the error message after a failed submit.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">formError</span>
                      </td>
                      <td>An error that is not about one field (network, rate limit).</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">register(name, option?)</span>
                      </td>
                      <td>
                        {"Props for an input: "}
                        <span className="ic">name</span>
                        {", "}
                        <span className="ic">value</span>
                        {", "}
                        <span className="ic">onChange</span>
                        {", "}
                        <span className="ic">aria-invalid</span>
                        {", and "}
                        <span className="ic">checked</span>
                        {" when you pass "}
                        <span className="ic">option</span>
                        {" for a radio or checkbox of that option. "}
                        <span className="ic">name</span>
                        {" can also be a field id."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">setValue(name, value)</span>
                      </td>
                      <td>For custom inputs (date pickers, comboboxes).</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">submit</span>
                      </td>
                      <td>
                        {"Validates and sends. Use it as the form’s "}
                        <span className="ic">onSubmit</span>
                        {" (it calls "}
                        <span className="ic">preventDefault</span>).
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">reset()</span>
                      </td>
                      <td>Back to an empty form.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">steps</span> <span className="ic">step</span> <span className="ic">next()</span> <span className="ic">back()</span>
                      </td>
                      <td>
                        {"Pages of a multi-step form (split at "}
                        <span className="ic">step</span>
                        {" fields) and moving between them."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">captchaRef</span>
                      </td>
                      <td>Attach it to an element when the form uses a captcha: the captcha iframe goes there.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">blocked</span>
                      </td>
                      <td>
                        <span className="ic">true</span>
                        {" when the form has a required file field, which cannot be sent from an embed."}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <p className="p">
                {"The second argument takes the controller options: "}
                <span className="ic">lang</span>
                {", "}
                <span className="ic">prefill</span>
                {", "}
                <span className="ic">redirect</span>
                {", "}
                <span className="ic">analytics</span>
                {", "}
                <span className="ic">apiBase</span>
                {", "}
                <span className="ic">onReady</span>
                {", "}
                <span className="ic">onSubmit</span>
                {", "}
                <span className="ic">onSuccess</span>
                {", "}
                <span className="ic">onError</span>
                {
                  ". When a redirect applies (the option, else the form’s redirect URL), the hook navigates there after success. Use the same integration names as in "
                }
                <a href="/forms-embed/your-own-html#names" className="lk">
                  your own HTML
                </a>
                .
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
                <span>A required field you don’t render makes every submit fail validation, so render every required field of the form.</span>
              </div>{" "}
              <div className="pager">
                <a href="/forms-embed/wordpress">← WordPress</a>
                <a href="/forms-embed/vue">Vue &amp; Nuxt →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#install" className="toc-a on">
              Install
            </TocA>
            <TocA href="#component" className="toc-a">
              The component
            </TocA>
            <TocA href="#tailwind" className="toc-a">
              Tailwind with theme none
            </TocA>
            <TocA href="#headless" className="toc-a">
              Headless: useMetiganForm
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
