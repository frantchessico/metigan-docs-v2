// Generated from the docs canvas board EmbedStyling.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, TocA } from "../../components"
import "./EmbedStyling.css"

export default function EmbedStyling() {
  return (
    <div className="pg-EmbedStyling">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="embed-styling" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Forms embed "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Styling</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Styling</span>
              </h1>{" "}
              <p className="lead">
                The form is drawn in the normal DOM of your page, not in a shadow root, with stable class names and CSS variables. Your CSS always wins.
              </p>
              <MobileToc
                items={[
                  ["themes", "Themes"],
                  ["specificity", "Your CSS always wins"],
                  ["dom", "Markup"],
                  ["variables", "CSS variables"],
                  ["examples", "Examples"],
                ]}
              />{" "}
              <h2 className="h2" id="themes">
                Themes
              </h2>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Theme</th>
                      <th>What it loads</th>
                      <th>Use it when</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">metigan</span>
                        {" (default)"}
                      </td>
                      <td>The form’s Appearance from the builder: one of four looks, mapped to the CSS variables.</td>
                      <td>You want what you saw in the builder.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">minimal</span>
                      </td>
                      <td>Layout and spacing only. No colours: text, borders and buttons inherit from your page.</td>
                      <td>Your site has its own design.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">none</span>
                      </td>
                      <td>No CSS at all. Only the markup and the classes below.</td>
                      <td>Tailwind, shadcn/ui, Bootstrap, or a full design of your own.</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <p className="p">
                {"Set it with "}
                <span className="ic">data-theme</span>
                {" on the div, "}
                <span className="ic">theme</span>
                {" on the component, or the shortcode’s "}
                <span className="ic">theme</span>.
              </p>{" "}
              <h3 className="h3">The four looks of the metigan theme</h3>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Builder theme</th>
                      <th>On your page</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">claro</span>
                        {" (Light)"}
                      </td>
                      <td>Transparent background, no card, no padding: the fields sit directly on your page. Dark text, dark button.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">papel</span>
                        {" (Paper)"}
                      </td>
                      <td>A warm off-white card with a soft shadow and padding.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">noite</span>
                        {" (Night)"}
                      </td>
                      <td>
                        A dark card (<span className="ic">#1A1A1D</span>
                        {") with light text; sets "}
                        <span className="ic">color-scheme: dark</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">marca</span>
                        {" (Brand)"}
                      </td>
                      <td>
                        {"A white card whose button and selected choices use the form’s "}
                        <b>accent colour</b>; the button text turns black or white by contrast.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <p className="p">
                {"The accent colour is only used by "}
                <span className="ic">marca</span>
                {". With the other looks, change the button colour with "}
                <span className="ic">--mtg-primary</span>. The builder’s “bordered” input style is applied too (
                <span className="ic">data-input-style="bordered"</span>).
              </p>{" "}
              <h2 className="h2" id="specificity">
                Your CSS always wins
              </h2>{" "}
              <p className="p">
                {"All theme CSS lives in "}
                <span className="ic">@layer metigan</span>
                {", and every selector is wrapped in "}
                <span className="ic">:where()</span>
                {", which has zero specificity. Any rule of yours, Bootstrap’s or a plain "}
                <span className="ic">{".mtg-input {…}"}</span>
                {", overrides it without "}
                <span className="ic">!important</span>
                {". The font is "}
                <span className="ic">inherit</span>
                {" by default. The CSS is one "}
                <span className="ic">{'<style id="metigan-forms-css">'}</span>
                {" added to the page once; "}
                <span className="ic">theme="none"</span>
                {" never adds it."}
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
                  {"If your own CSS uses cascade layers (Tailwind v4 does, with "}
                  <span className="ic">@layer theme, base, components, utilities</span>
                  {"), the layer declared first loses. Declare "}
                  <span className="ic">metigan</span>
                  {" before the others, at the very top of your main stylesheet: "}
                  <span className="ic">@layer metigan;</span>
                </span>
              </div>{" "}
              <h2 className="h2" id="dom">
                Markup
              </h2>{" "}
              <p className="p">This structure is a public contract: it does not change within v1.</p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">Rendered form</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"<form"}</span>
                  {" class="}
                  <span className="s">{'"mtg-form"'}</span>
                  {" data-theme="}
                  <span className="s">{'"metigan"'}</span>
                  {" data-state="}
                  <span className="s">{'"idle"'}</span>
                  {" novalidate>\n  "}
                  <span className="k">{"<div"}</span>
                  {" class="}
                  <span className="s">{'"mtg-header"'}</span>
                  {">\n    "}
                  <span className="k">{"<p"}</span>
                  {" class="}
                  <span className="s">{'"mtg-eyebrow"'}</span>
                  {">…"}
                  <span className="k">{"</p"}</span>
                  {">\n    "}
                  <span className="k">{"<h2"}</span>
                  {" class="}
                  <span className="s">{'"mtg-title"'}</span>
                  {">Contact"}
                  <span className="k">{"</h2"}</span>
                  {">\n    "}
                  <span className="k">{"<p"}</span>
                  {" class="}
                  <span className="s">{'"mtg-description"'}</span>
                  {">…"}
                  <span className="k">{"</p"}</span>
                  {">\n  "}
                  <span className="k">{"</div"}</span>
                  {">\n  "}
                  <span className="k">{"<div"}</span>
                  {" class="}
                  <span className="s">{'"mtg-progress"'}</span>
                  {">"}
                  <span className="k">{"<div"}</span>
                  {" class="}
                  <span className="s">{'"mtg-progress-bar"'}</span>
                  {">"}
                  <span className="k">{"</div"}</span>
                  {">"}
                  <span className="k">{"</div"}</span>
                  {">  "}
                  <span className="c">{"<!-- multi-step only -->"}</span>
                  {"\n  "}
                  <span className="k">{"<div"}</span>
                  {" class="}
                  <span className="s">{'"mtg-step"'}</span>
                  {" data-step="}
                  <span className="s">{'"0"'}</span>
                  {">\n    "}
                  <span className="k">{"<div"}</span>
                  {" class="}
                  <span className="s">{'"mtg-field"'}</span>
                  {" data-type="}
                  <span className="s">{'"email"'}</span>
                  {" data-name="}
                  <span className="s">{'"email"'}</span>
                  {">\n      "}
                  <span className="k">{"<label"}</span>
                  {" class="}
                  <span className="s">{'"mtg-label"'}</span>
                  {" for="}
                  <span className="s">{'"…"'}</span>
                  {">E-mail "}
                  <span className="k">{"<span"}</span>
                  {" class="}
                  <span className="s">{'"mtg-required"'}</span>
                  {">*"}
                  <span className="k">{"</span"}</span>
                  {">"}
                  <span className="k">{"</label"}</span>
                  {">\n      "}
                  <span className="k">{"<input"}</span>
                  {" class="}
                  <span className="s">{'"mtg-input"'}</span>
                  {" type="}
                  <span className="s">{'"email"'}</span>
                  {" aria-invalid="}
                  <span className="s">{'"false"'}</span>
                  {" aria-describedby="}
                  <span className="s">{'"…"'}</span>
                  {">\n      "}
                  <span className="k">{"<p"}</span>
                  {" class="}
                  <span className="s">{'"mtg-help"'}</span>
                  {">…"}
                  <span className="k">{"</p"}</span>
                  {">\n      "}
                  <span className="k">{"<p"}</span>
                  {" class="}
                  <span className="s">{'"mtg-error"'}</span>
                  {" role="}
                  <span className="s">{'"alert"'}</span>
                  {">"}
                  <span className="k">{"</p"}</span>
                  {">\n    "}
                  <span className="k">{"</div"}</span>
                  {">\n    "}
                  <span className="k">{"<div"}</span>
                  {" class="}
                  <span className="s">{'"mtg-field"'}</span>
                  {" data-type="}
                  <span className="s">{'"checkbox"'}</span>
                  {" data-name="}
                  <span className="s">{'"topics"'}</span>
                  {">\n      "}
                  <span className="k">{"<span"}</span>
                  {" class="}
                  <span className="s">{'"mtg-label"'}</span>
                  {">Topics"}
                  <span className="k">{"</span"}</span>
                  {">\n      "}
                  <span className="k">{"<div"}</span>
                  {" class="}
                  <span className="s">{'"mtg-choices"'}</span>
                  {">\n        "}
                  <span className="k">{"<label"}</span>
                  {" class="}
                  <span className="s">{'"mtg-choice"'}</span>
                  {">"}
                  <span className="k">{"<input"}</span>
                  {" class="}
                  <span className="s">{'"mtg-choice-input"'}</span>
                  {" type="}
                  <span className="s">{'"checkbox"'}</span>
                  {">"}
                  <span className="k">{"<span"}</span>
                  {" class="}
                  <span className="s">{'"mtg-choice-label"'}</span>
                  {">Pricing"}
                  <span className="k">{"</span"}</span>
                  {">"}
                  <span className="k">{"</label"}</span>
                  {">\n      "}
                  <span className="k">{"</div"}</span>
                  {">\n    "}
                  <span className="k">{"</div"}</span>
                  {">\n  "}
                  <span className="k">{"</div"}</span>
                  {">\n  "}
                  <span className="k">{"<div"}</span>
                  {" class="}
                  <span className="s">{'"mtg-captcha"'}</span>
                  {">"}
                  <span className="k">{"</div"}</span>
                  {">\n  "}
                  <span className="k">{"<p"}</span>
                  {" class="}
                  <span className="s">{'"mtg-form-error"'}</span>
                  {" role="}
                  <span className="s">{'"alert"'}</span>
                  {">"}
                  <span className="k">{"</p"}</span>
                  {">\n  "}
                  <span className="k">{"<div"}</span>
                  {" class="}
                  <span className="s">{'"mtg-actions"'}</span>
                  {">\n    "}
                  <span className="k">{"<button"}</span>
                  {" class="}
                  <span className="s">{'"mtg-back"'}</span>
                  {">Back"}
                  <span className="k">{"</button"}</span>
                  {">"}
                  <span className="k">{"<button"}</span>
                  {" class="}
                  <span className="s">{'"mtg-next"'}</span>
                  {">Next"}
                  <span className="k">{"</button"}</span>
                  {">"}
                  <span className="k">{"<button"}</span>
                  {" class="}
                  <span className="s">{'"mtg-submit"'}</span>
                  {">Send"}
                  <span className="k">{"</button"}</span>
                  {">\n  "}
                  <span className="k">{"</div"}</span>
                  {">\n  "}
                  <span className="k">{"<div"}</span>
                  {" class="}
                  <span className="s">{'"mtg-success"'}</span>
                  {" role="}
                  <span className="s">{'"status"'}</span>
                  {">Thanks!"}
                  <span className="k">{"</div"}</span>
                  {">\n  "}
                  <span className="k">{"<a"}</span>
                  {" class="}
                  <span className="s">{'"mtg-branding"'}</span>
                  {" href="}
                  <span className="s">{'"https://metigan.io/?ref=form-badge"'}</span>
                  {">Made with Metigan"}
                  <span className="k">{"</a"}</span>
                  {">  "}
                  <span className="c">{"<!-- Free plan -->"}</span>
                  {"\n"}
                  <span className="k">{"</form"}</span>
                  {">"}
                </pre>
              </div>{" "}
              <h3 className="h3">Classes</h3>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Class</th>
                      <th>Element</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">.mtg-form</span>
                      </td>
                      <td>
                        {"The "}
                        <span className="ic">{"<form>"}</span>
                        {". Holds the CSS variables and "}
                        <span className="ic">data-state</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-s</span>
                      </td>
                      <td>
                        {"Added to "}
                        <span className="ic">.mtg-form</span>
                        {" when a theme is on ("}
                        <span className="ic">metigan</span>
                        {" or "}
                        <span className="ic">minimal</span>); the theme CSS is scoped to it.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-header</span> <span className="ic">.mtg-eyebrow</span> <span className="ic">.mtg-title</span>{" "}
                        <span className="ic">.mtg-description</span>
                      </td>
                      <td>Title block from the builder.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-progress</span> <span className="ic">.mtg-progress-bar</span>
                      </td>
                      <td>Progress bar, multi-step forms only.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-step</span>
                      </td>
                      <td>
                        {"One page of fields, with "}
                        <span className="ic">data-step="0"</span>
                        {", "}
                        <span className="ic">"1"</span>…
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-field</span>
                      </td>
                      <td>Wrapper of one field: label, input, help and error.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-label</span> <span className="ic">.mtg-required</span>
                      </td>
                      <td>
                        {"Label, and the "}
                        <span className="ic">*</span>
                        {" of required fields."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-step-title</span> <span className="ic">.mtg-heading</span>
                      </td>
                      <td>
                        {"Title of a step, and "}
                        <span className="ic">heading</span>
                        {" fields."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-input</span>
                      </td>
                      <td>
                        {"Every text-like control; textareas also get "}
                        <span className="ic">.mtg-textarea</span>
                        {", selects "}
                        <span className="ic">.mtg-select</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-choices</span> <span className="ic">.mtg-choice</span> <span className="ic">.mtg-choice-input</span>{" "}
                        <span className="ic">.mtg-choice-label</span>
                      </td>
                      <td>
                        {"Radio, checkbox, image choice and rating options. "}
                        <span className="ic">.mtg-choices</span>
                        {" has "}
                        <span className="ic">data-display</span>
                        {": "}
                        <span className="ic">list</span>
                        {", "}
                        <span className="ic">stars</span>
                        {", "}
                        <span className="ic">scale</span>
                        {" or "}
                        <span className="ic">images</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-choice-image</span> <span className="ic">.mtg-scale-labels</span>
                      </td>
                      <td>Image of an image choice; the low/high labels of a scale.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-range-row</span> <span className="ic">.mtg-range</span> <span className="ic">.mtg-range-value</span>
                      </td>
                      <td>Slider and its value.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-matrix-wrap</span> <span className="ic">.mtg-matrix</span>
                      </td>
                      <td>Matrix table.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-notice</span> <span className="ic">.mtg-link</span>
                      </td>
                      <td>
                        {"Notice shown for "}
                        <span className="ic">file</span>
                        {" fields, with a link to the hosted form."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-help</span>
                      </td>
                      <td>Help text under the field.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-error</span>
                      </td>
                      <td>The field’s error message.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-captcha</span>
                      </td>
                      <td>Where the captcha appears, when Cloudflare asks the visitor to click.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-form-error</span>
                      </td>
                      <td>Errors that are not about one field (network, rate limit).</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-actions</span> <span className="ic">.mtg-back</span> <span className="ic">.mtg-next</span>{" "}
                        <span className="ic">.mtg-submit</span>
                      </td>
                      <td>
                        {"Buttons. "}
                        <span className="ic">.mtg-actions</span>
                        {" has "}
                        <span className="ic">data-position</span>
                        {" ("}
                        <span className="ic">left</span>
                        {", "}
                        <span className="ic">center</span>
                        {", "}
                        <span className="ic">right</span>
                        {") and "}
                        <span className="ic">data-full-width</span>
                        {" from the builder’s button settings."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-success</span>
                      </td>
                      <td>Success message.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">.mtg-branding</span>
                      </td>
                      <td>“Made with Metigan” link, Free plan only.</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <h3 className="h3">Data attributes</h3>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Attribute</th>
                      <th>On</th>
                      <th>Values</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">data-state</span>
                      </td>
                      <td>
                        <span className="ic">.mtg-form</span>
                      </td>
                      <td>
                        <span className="ic">idle</span>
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
                        <span className="ic">data-theme</span>
                      </td>
                      <td>
                        <span className="ic">.mtg-form</span>
                      </td>
                      <td>
                        <span className="ic">metigan</span>
                        {" · "}
                        <span className="ic">minimal</span>
                        {" · "}
                        <span className="ic">none</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">data-appearance</span>
                      </td>
                      <td>
                        <span className="ic">.mtg-form</span>
                      </td>
                      <td>
                        {"Builder theme: "}
                        <span className="ic">claro</span>
                        {" · "}
                        <span className="ic">papel</span>
                        {" · "}
                        <span className="ic">noite</span>
                        {" · "}
                        <span className="ic">marca</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">data-input-style</span>
                      </td>
                      <td>
                        <span className="ic">.mtg-form</span>
                      </td>
                      <td>
                        <span className="ic">bordered</span>
                        {" when the builder uses bordered inputs"}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">data-type</span>
                      </td>
                      <td>
                        <span className="ic">.mtg-field</span>
                      </td>
                      <td>
                        {"The field type: "}
                        <span className="ic">email</span>
                        {", "}
                        <span className="ic">select</span>
                        {", "}
                        <span className="ic">rating</span>…
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">data-name</span>
                      </td>
                      <td>
                        <span className="ic">.mtg-field</span>
                      </td>
                      <td>The field’s integration name.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">data-invalid</span>
                      </td>
                      <td>
                        <span className="ic">.mtg-field</span>
                      </td>
                      <td>
                        {"Present while the field has an error. The input also gets "}
                        <span className="ic">aria-invalid="true"</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">data-step</span>
                      </td>
                      <td>
                        <span className="ic">.mtg-step</span>
                      </td>
                      <td>
                        {"Step index, from "}
                        <span className="ic">0</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">data-display</span>
                      </td>
                      <td>
                        <span className="ic">.mtg-choices</span>
                      </td>
                      <td>
                        <span className="ic">list</span>
                        {" · "}
                        <span className="ic">stars</span>
                        {" · "}
                        <span className="ic">scale</span>
                        {" · "}
                        <span className="ic">images</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">data-filled</span>
                      </td>
                      <td>
                        <span className="ic">.mtg-choice</span>
                        {" (stars)"}
                      </td>
                      <td>Present on stars up to the chosen rating.</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <h2 className="h2" id="variables">
                CSS variables
              </h2>{" "}
              <p className="p">
                {"Set them on "}
                <span className="ic">.mtg-form</span>
                {" (or any parent). The defaults below come from the theme CSS; "}
                <span className="ic">papel</span>
                {", "}
                <span className="ic">noite</span>
                {" and "}
                <span className="ic">marca</span>
                {" override some of them (next table)."}
              </p>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Variable</th>
                      <th>Controls</th>
                      <th>metigan (claro)</th>
                      <th>minimal</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">--mtg-font</span>
                      </td>
                      <td>Font family</td>
                      <td>
                        <span className="ic">inherit</span>
                      </td>
                      <td>
                        <span className="ic">inherit</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">--mtg-text</span>
                      </td>
                      <td>Text colour</td>
                      <td>
                        <span className="ic">#111113</span>
                      </td>
                      <td>
                        <span className="ic">inherit</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">--mtg-muted</span>
                      </td>
                      <td>Help text, eyebrow, description</td>
                      <td>
                        <span className="ic">#5E5E63</span>
                      </td>
                      <td>
                        <span className="ic">inherit</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">--mtg-placeholder</span>
                      </td>
                      <td>Placeholders, empty stars</td>
                      <td>
                        <span className="ic">#8A8A90</span>
                      </td>
                      <td>
                        <span className="ic">currentColor</span>
                        {" at 50%"}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">--mtg-bg</span>
                      </td>
                      <td>Form background</td>
                      <td>
                        <span className="ic">transparent</span>
                      </td>
                      <td>
                        <span className="ic">transparent</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">--mtg-field-bg</span>
                      </td>
                      <td>Input and choice background</td>
                      <td>
                        <span className="ic">#F6F6F4</span>
                      </td>
                      <td>
                        <span className="ic">transparent</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">--mtg-border</span>
                      </td>
                      <td>Input and choice outline</td>
                      <td>
                        <span className="ic">rgba(17,17,19,.06)</span>
                      </td>
                      <td>
                        <span className="ic">currentColor</span>
                        {" at 32%"}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">--mtg-primary</span>
                      </td>
                      <td>Submit button, selected choices, progress bar, focus</td>
                      <td>
                        <span className="ic">#111113</span>
                      </td>
                      <td>
                        <span className="ic">currentColor</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">--mtg-primary-text</span>
                      </td>
                      <td>Text on primary</td>
                      <td>
                        <span className="ic">#FFFFFF</span>
                      </td>
                      <td>
                        <span className="ic">inherit</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">--mtg-error</span>
                      </td>
                      <td>Error text and invalid outlines</td>
                      <td>
                        <span className="ic">#C2291D</span>
                      </td>
                      <td>
                        <span className="ic">#C2291D</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">--mtg-radius</span>
                      </td>
                      <td>Corner radius of inputs (the card uses 1.6×)</td>
                      <td>
                        <span className="ic">14px</span>
                      </td>
                      <td>
                        <span className="ic">8px</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">--mtg-gap</span>
                      </td>
                      <td>Space between fields</td>
                      <td>
                        <span className="ic">20px</span>
                      </td>
                      <td>
                        <span className="ic">18px</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">--mtg-input-height</span>
                      </td>
                      <td>Minimum height of inputs</td>
                      <td>
                        <span className="ic">48px</span>
                      </td>
                      <td>
                        <span className="ic">44px</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">--mtg-focus</span>
                      </td>
                      <td>Focus ring</td>
                      <td>
                        <span className="ic">--mtg-primary</span>
                        {" at 16%"}
                      </td>
                      <td>
                        <span className="ic">currentColor</span>
                        {" at 18%"}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">--mtg-shadow</span>
                      </td>
                      <td>Card shadow</td>
                      <td>
                        <span className="ic">none</span>
                      </td>
                      <td>
                        <span className="ic">none</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">--mtg-pad</span>
                      </td>
                      <td>Card padding</td>
                      <td>
                        <span className="ic">0px</span>
                      </td>
                      <td>
                        <span className="ic">0px</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Builder theme</th>
                      <th>Overrides</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">papel</span>
                      </td>
                      <td>
                        {"text "}
                        <span className="ic">#1F1B16</span>
                        {", muted "}
                        <span className="ic">#6B6358</span>
                        {", bg "}
                        <span className="ic">#FFFDF8</span>
                        {", field-bg "}
                        <span className="ic">#FFFFFF</span>
                        {", border "}
                        <span className="ic">rgba(31,27,22,.12)</span>
                        {", primary "}
                        <span className="ic">#1F1B16</span>
                        {", primary-text "}
                        <span className="ic">#FFFDF8</span>
                        {", error "}
                        <span className="ic">#B3261E</span>
                        {", a soft shadow, pad "}
                        <span className="ic">clamp(18px, 5%, 32px)</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">noite</span>
                      </td>
                      <td>
                        {"text "}
                        <span className="ic">#F2F2F0</span>
                        {", muted "}
                        <span className="ic">#A3A3A8</span>
                        {", bg "}
                        <span className="ic">#1A1A1D</span>
                        {", field-bg "}
                        <span className="ic">#232327</span>
                        {", border "}
                        <span className="ic">rgba(242,242,240,.10)</span>
                        {", primary "}
                        <span className="ic">#F2F2F0</span>
                        {", primary-text "}
                        <span className="ic">#111113</span>
                        {", error "}
                        <span className="ic">#FF8A80</span>
                        {", pad "}
                        <span className="ic">clamp(18px, 5%, 32px)</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">marca</span>
                      </td>
                      <td>
                        {"bg and field-bg "}
                        <span className="ic">#FFFFFF</span>
                        {", border "}
                        <span className="ic">rgba(17,17,19,.14)</span>, primary = the accent colour (<span className="ic">--mtg-accent</span>
                        {", default "}
                        <span className="ic">#2B50E8</span>), primary-text black or white by contrast (<span className="ic">--mtg-accent-text</span>
                        {"), a shadow, pad "}
                        <span className="ic">clamp(18px, 5%, 32px)</span>
                      </td>
                    </tr>
                    <tr>
                      <td>bordered inputs</td>
                      <td>field-bg = bg, border = text colour at 18%</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <p className="p">
                {"Inputs draw their outline with an inset "}
                <span className="ic">box-shadow</span>
                {", not "}
                <span className="ic">border</span>
                {": override "}
                <span className="ic">box-shadow</span>
                {" (or set "}
                <span className="ic">--mtg-border</span>) to change it.
              </p>{" "}
              <h2 className="h2" id="examples">
                Examples
              </h2>{" "}
              <h3 className="h3">Brand colours</h3>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">style.css</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {".mtg-form {\n  "}
                  <span className="w">{"--mtg-primary"}</span>
                  {": #0f766e;\n  "}
                  <span className="w">{"--mtg-primary-text"}</span>
                  {": #ffffff;\n  "}
                  <span className="w">{"--mtg-radius"}</span>
                  {": "}
                  <span className="v">{"10px"}</span>
                  {";\n  "}
                  <span className="w">{"--mtg-gap"}</span>
                  {": "}
                  <span className="v">{"18px"}</span>
                  {";\n  "}
                  <span className="w">{"--mtg-input-height"}</span>
                  {": "}
                  <span className="v">{"44px"}</span>
                  {";\n}\n\n"}
                  <span className="c">{"/* full control with the classes */"}</span>
                  {"\n.mtg-input { box-shadow: inset "}
                  <span className="v">{"0"}</span> <span className="v">{"0"}</span> <span className="v">{"0"}</span> <span className="v">{"2px"}</span>
                  {" #d4d4d8; }\n.mtg-field[data-invalid] .mtg-input { box-shadow: inset "}
                  <span className="v">{"0"}</span> <span className="v">{"0"}</span> <span className="v">{"0"}</span> <span className="v">{"2px"}</span>
                  {" crimson; }\n.mtg-form[data-state="}
                  <span className="s">{'"submitting"'}</span>
                  {"] .mtg-submit { opacity: .6; cursor: wait; }"}
                </pre>
              </div>{" "}
              <h3 className="h3">Tailwind with theme none</h3>{" "}
              <p className="p">
                {"With the script, pass "}
                <span className="ic">classNames</span>
                {" through "}
                <span className="ic">mount</span>
                {" (see "}
                <a href="/forms-embed/javascript-api#mount" className="lk">
                  JavaScript API
                </a>
                {"); with React or Vue, use the "}
                <span className="ic">classNames</span>
                {" prop. Or target the classes from your CSS with "}
                <span className="ic">@apply</span>:
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">app.css</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"@layer"}</span>
                  {" metigan;            "}
                  <span className="c">{"/* first line, before Tailwind */"}</span>
                  {"\n"}
                  <span className="k">{"@import"}</span> <span className="s">{'"tailwindcss"'}</span>
                  {
                    ";\n\n.mtg-field  { @apply space-y-1.5 mb-5; }\n.mtg-label  { @apply text-sm font-medium text-slate-900; }\n.mtg-input  { @apply w-full rounded-md border border-slate-300 px-3 py-2 text-sm; }\n.mtg-error  { @apply text-xs text-red-600; }\n.mtg-submit { @apply rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white; }"
                  }
                </pre>
              </div>{" "}
              <h3 className="h3">Dark mode</h3>{" "}
              <p className="p">
                {"Or pick the "}
                <span className="ic">noite</span>
                {" theme in the builder for a dark card. To follow the visitor’s setting on a light look:"}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">style.css</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  <span className="k">{"@media"}</span>
                  {" (prefers-color-scheme: dark) {\n  .mtg-form {\n    "}
                  <span className="w">{"--mtg-text"}</span>
                  {": #f4f4f5;\n    "}
                  <span className="w">{"--mtg-muted"}</span>
                  {": #a1a1aa;\n    "}
                  <span className="w">{"--mtg-bg"}</span>
                  {": transparent;\n    "}
                  <span className="w">{"--mtg-placeholder"}</span>
                  {": #71717a;\n    "}
                  <span className="w">{"--mtg-field-bg"}</span>
                  {": #18181b;\n    "}
                  <span className="w">{"--mtg-border"}</span>
                  {": #3f3f46;\n    "}
                  <span className="w">{"--mtg-primary"}</span>
                  {": #f4f4f5;\n    "}
                  <span className="w">{"--mtg-primary-text"}</span>
                  {": #18181b;\n  }\n}\n\n"}
                  <span className="c">{"/* or follow your site's toggle */"}</span>
                  {"\n.dark .mtg-form {\n  "}
                  <span className="w">{"--mtg-text"}</span>
                  {": #f4f4f5; "}
                  <span className="w">{"--mtg-field-bg"}</span>
                  {": #18181b; "}
                  <span className="w">{"--mtg-border"}</span>
                  {": #3f3f46;\n  "}
                  <span className="w">{"--mtg-primary"}</span>
                  {": #f4f4f5; "}
                  <span className="w">{"--mtg-primary-text"}</span>
                  {": #18181b;\n}"}
                </pre>
              </div>{" "}
              <div className="pager">
                <a href="/forms-embed/server-side">← Server-side</a>
                <a href="/forms-embed/javascript-api">JavaScript API →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#themes" className="toc-a on">
              Themes
            </TocA>
            <TocA href="#specificity" className="toc-a">
              Your CSS always wins
            </TocA>
            <TocA href="#dom" className="toc-a">
              Markup
            </TocA>
            <TocA href="#variables" className="toc-a">
              CSS variables
            </TocA>
            <TocA href="#examples" className="toc-a">
              Examples
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
