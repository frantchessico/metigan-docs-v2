// Generated from the docs canvas board ContactProfile.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, TocA } from "../../components"
import "./ContactProfile.css"

export default function ContactProfile() {
  return (
    <div className="pg-ContactProfile">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="contact-profile" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Audiences "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>Contact profile</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">Contact profile</span>
              </h1>{" "}
              <p className="lead">
                Besides the email, a contact has standard fields that every part of Metigan knows, custom fields that you define with a type, and tags from a
                catalog with colours. They are filled by the API, CSV imports and forms, and used to personalise your emails.
              </p>
              <MobileToc
                items={[
                  ["standard", "Standard fields"],
                  ["custom", "Custom fields"],
                  ["tags", "Tags"],
                  ["activity", "Activity"],
                  ["import", "CSV import"],
                  ["export", "Export"],
                  ["forms", "From forms"],
                  ["variables", "Personalisation"],
                ]}
              />{" "}
              <h2 className="h2" id="standard">
                Standard fields
              </h2>{" "}
              <p className="p">These fields exist on every contact. Send them by name in the API; a field that is empty is left out of the contact’s JSON.</p>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "32%" }}>Field</th>
                      <th>Rule</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">email</span>
                      </td>
                      <td>Required. Stored in lower case. One contact per email in each audience.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">firstName</span>
                        {", "}
                        <span className="ic">lastName</span>
                      </td>
                      <td>Text, up to 200 characters.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">phone</span>
                      </td>
                      <td>
                        {"Digits, "}
                        <span className="ic">+</span>
                        {" and spaces, like "}
                        <span className="ic">+258 84 123 4567</span>; checked and normalised in the dashboard, imports and forms.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">company</span>
                        {", "}
                        <span className="ic">jobTitle</span>
                      </td>
                      <td>Text, up to 200 characters.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">website</span>
                      </td>
                      <td>
                        {"A URL. "}
                        <span className="ic">https://</span>
                        {" is added when missing: "}
                        <span className="ic">loja.co.mz</span>
                        {" becomes "}
                        <span className="ic">https://loja.co.mz</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">country</span>
                      </td>
                      <td>
                        {"Two-letter ISO code: "}
                        <span className="ic">MZ</span>
                        {", "}
                        <span className="ic">PT</span>
                        {", "}
                        <span className="ic">BR</span>. Lower case is accepted and stored in upper case.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">city</span>
                      </td>
                      <td>Text, up to 200 characters.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">timezone</span>
                      </td>
                      <td>
                        {"An IANA name, like "}
                        <span className="ic">Africa/Maputo</span>
                        {" or "}
                        <span className="ic">Europe/Lisbon</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">language</span>
                      </td>
                      <td>
                        {"A language code: "}
                        <span className="ic">pt</span>
                        {", "}
                        <span className="ic">en</span>
                        {", "}
                        <span className="ic">pt-BR</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">birthday</span>
                      </td>
                      <td>
                        <span className="ic">YYYY-MM-DD</span>
                        {". "}
                        <span className="ic">DD/MM/YYYY</span>
                        {" is accepted too. Without a year ("}
                        <span className="ic">20/05</span>
                        {") it is stored as "}
                        <span className="ic">--05-20</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">notes</span>
                      </td>
                      <td>Free text, up to 10,000 characters.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">source</span>
                      </td>
                      <td>
                        {"Where the contact came from: "}
                        <span className="ic">manual</span>
                        {", "}
                        <span className="ic">form</span>
                        {", "}
                        <span className="ic">import</span>
                        {", "}
                        <span className="ic">api</span>
                        {"… Set when the contact is created; contacts created with the API key get "}
                        <span className="ic">api</span>
                        {" unless you send another value."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">consentAt</span>
                        {", "}
                        <span className="ic">consentSource</span>
                      </td>
                      <td>
                        {"When and where the person gave consent. "}
                        <span className="ic">consentSource</span>
                        {" is text up to 200 characters."}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <p className="p">
                {"A value that breaks a rule is refused with "}
                <span className="ic">400</span>
                {" and a message naming the field. See "}
                <a href="/api/contacts#object" className="lk">
                  the contact object
                </a>
                {" in the API reference."}
              </p>{" "}
              <h2 className="h2" id="custom">
                Custom fields
              </h2>{" "}
              <p className="p">
                {
                  "For anything else (a tax number, a plan, a score) define a custom field in the dashboard, from Audiences → Fields in the dashboard (tags are managed in Audiences → Tags). Each account can define up to 100. A field has a "
                }
                <b>label</b>
                {", an optional description, a "}
                <b>type</b>
                {" and a "}
                <b>key</b>
                {": the key is made from the label when you don’t choose one, uses lower-case letters, digits and "}
                <span className="ic">_</span>
                {" ("}
                <span className="ic">{"^[a-z][a-z0-9_]{0,63}$"}</span>
                {") and can’t be the name of a standard field or a personalisation alias like "}
                <span className="ic">empresa</span>.
              </p>{" "}
              <p className="p">
                {"Values live in the contact’s "}
                <span className="ic">customFields</span>, under the field’s key, so existing integrations keep working. Each value is converted to the field’s
                type:
              </p>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "26%" }}>Type</th>
                      <th>Stored as</th>
                      <th>Also accepted</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">text</span>
                        {", "}
                        <span className="ic">longtext</span>
                      </td>
                      <td>Text</td>
                      <td></td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">url</span>
                        {", "}
                        <span className="ic">email</span>
                        {", "}
                        <span className="ic">phone</span>
                      </td>
                      <td>Text, checked and normalised</td>
                      <td></td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">number</span>
                      </td>
                      <td>
                        {"A number: "}
                        <span className="ic">8</span>
                      </td>
                      <td>
                        {"A number as text: "}
                        <span className="ic">"8"</span>
                        {", "}
                        <span className="ic">"12,5"</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">boolean</span>
                      </td>
                      <td>
                        <span className="ic">true</span>
                        {" or "}
                        <span className="ic">false</span>
                      </td>
                      <td>
                        <span className="ic">"sim"</span>/<span className="ic">"não"</span>
                        {", "}
                        <span className="ic">1</span>/<span className="ic">0</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">date</span>
                      </td>
                      <td>
                        <span className="ic">"YYYY-MM-DD"</span>
                      </td>
                      <td>
                        <span className="ic">DD/MM/YYYY</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">select</span>
                      </td>
                      <td>
                        {"The option’s value: "}
                        <span className="ic">"Pro"</span>
                      </td>
                      <td>The option’s value or label, in any case</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">multiselect</span>
                      </td>
                      <td>
                        {"A list of option values: "}
                        <span className="ic">["A", "B"]</span>
                      </td>
                      <td>
                        <span className="ic">"A; B"</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <ul className="p" style={{ paddingLeft: "20px", marginBottom: "0" }}>
                {" "}
                <li style={{ marginTop: "8px" }}>
                  <b>Options:</b> <span className="ic">select</span>
                  {" and "}
                  <span className="ic">multiselect</span>
                  {" fields have 1 to 100 options, each with a value, a label and a colour."}
                </li>{" "}
                <li style={{ marginTop: "8px" }}>
                  <b>Keys without a definition</b>
                  {" are still accepted and kept as they are. The dashboard shows them as not defined."}
                </li>{" "}
                <li style={{ marginTop: "8px" }}>
                  <b>Archived fields</b>
                  {" are hidden from the editors; their values stay on the contacts and are still checked."}
                </li>{" "}
                <li style={{ marginTop: "8px" }}>
                  <b>The type can’t change.</b>
                  {" Create another field instead. Deleting a field can also remove its values from every contact."}
                </li>{" "}
              </ul>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">customFields</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"{\n  "}
                  <span className="w">{'"nuit"'}</span>
                  {": "}
                  <span className="s">{'"400123456"'}</span>
                  {",\n  "}
                  <span className="w">{'"score"'}</span>
                  {": "}
                  <span className="v">{"8"}</span>
                  {",\n  "}
                  <span className="w">{'"plano"'}</span>
                  {": "}
                  <span className="s">{'"Pro"'}</span>
                  {",\n  "}
                  <span className="w">{'"temas"'}</span>
                  {": ["}
                  <span className="s">{'"Marketing"'}</span>
                  {", "}
                  <span className="s">{'"Vendas"'}</span>
                  {"],\n  "}
                  <span className="w">{'"ativo"'}</span>
                  {": "}
                  <span className="k">{"true"}</span>
                  {",\n  "}
                  <span className="w">{'"data_compra"'}</span>
                  {": "}
                  <span className="s">{'"2026-01-31"'}</span>
                  {"\n}"}
                </pre>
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
                  {"With the API key, only the keys you defined are converted and checked; a value that doesn’t fit is refused with "}
                  <span className="ic">400</span>
                  {" naming "}
                  <span className="ic">{"customFields.<key>"}</span>
                  {". Other keys pass through unchanged. See "}
                  <a href="/api/contacts#object" className="lk">
                    the API reference
                  </a>
                  .
                </span>
              </div>{" "}
              <h2 className="h2" id="tags">
                Tags
              </h2>{" "}
              <p className="p">
                {"Tags group contacts. A contact has up to 50 tags of up to 50 characters each; tags are compared without regard to case, so "}
                <span className="ic">VIP</span>
                {" and "}
                <span className="ic">vip</span>
                {" are the same tag."}
              </p>{" "}
              <ul className="p" style={{ paddingLeft: "20px", marginBottom: "0" }}>
                {" "}
                <li style={{ marginTop: "8px" }}>
                  <b>Catalog:</b>
                  {
                    " the dashboard lists every tag in use, most used first, with how many contacts have it. Give a tag a colour and a description; a tag without one gets a fixed colour from its name."
                  }
                </li>{" "}
                <li style={{ marginTop: "8px" }}>
                  <b>Rename and merge:</b>
                  {" renaming a tag changes it on every contact of the account. Renaming it to a tag that already exists merges the two, without duplicates."}
                </li>{" "}
                <li style={{ marginTop: "8px" }}>
                  <b>Delete:</b>
                  {" removes the tag from every contact."}
                </li>{" "}
                <li style={{ marginTop: "8px" }}>
                  <b>Bulk:</b>
                  {" add or remove up to 20 tags on the contacts you select, or on every contact that matches a search, status or tag."}
                </li>{" "}
                <li style={{ marginTop: "8px" }}>
                  <b>Filter:</b>
                  {" show only the contacts with a tag, in the dashboard or with "}
                  <span className="ic">GET /api/contacts?tag=</span>.
                </li>{" "}
              </ul>{" "}
              <p className="p">
                {"With the API key, "}
                <span className="ic">POST</span>
                {" and "}
                <span className="ic">{"DELETE /api/contacts/{id}/tags"}</span>
                {" add or remove tags on one contact; "}
                <span className="ic">tags</span>
                {" in an update replaces the list."}
              </p>{" "}
              <h2 className="h2" id="activity">
                Activity
              </h2>{" "}
              <p className="p">
                The contact’s page in the dashboard shows what happened with them: the last 50 emails sent to them, with status, opens and clicks, and the last
                20 forms they answered.
              </p>{" "}
              <h2 className="h2" id="import">
                CSV import
              </h2>{" "}
              <p className="p">Import a CSV file into an audience from the dashboard and choose, for each column, which contact field it fills:</p>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "32%" }}>Column goes to</th>
                      <th>What happens</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>Email</td>
                      <td>Required, exactly one column.</td>
                    </tr>
                    <tr>
                      <td>A standard field</td>
                      <td>
                        First name, last name, phone, company, job title, website, country, city, timezone, language, birthday, notes, source or consent source.
                      </td>
                    </tr>
                    <tr>
                      <td>Tags</td>
                      <td>
                        {"The cell is split at "}
                        <span className="ic">,</span>
                        {", "}
                        <span className="ic">;</span>
                        {" or "}
                        <span className="ic">|</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>A custom field</td>
                      <td>An existing field, or a new one created before the rows are read.</td>
                    </tr>
                    <tr>
                      <td>Ignore</td>
                      <td>The column is not imported.</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <p className="p">
                {"You can also give tags that are added to every row, like "}
                <span className="ic">feira-2026</span>.
              </p>{" "}
              <ul className="p" style={{ paddingLeft: "20px", marginBottom: "0" }}>
                {" "}
                <li style={{ marginTop: "8px" }}>
                  <b>New emails</b>
                  {" become contacts with status "}
                  <span className="ic">subscribed</span>.
                </li>{" "}
                <li style={{ marginTop: "8px" }}>
                  <b>Emails already in the audience:</b>
                  {
                    " filled cells update the fields and a blank cell keeps what the contact has. Tags are added to the ones the contact has, and custom fields are merged with the existing ones. "
                  }
                  <b>The status never changes</b>: an unsubscribed contact stays unsubscribed.
                </li>{" "}
                <li style={{ marginTop: "8px" }}>
                  <b>Invalid cells</b>
                  {" (a country that isn’t a code, a number field with text…) are skipped and counted; the rest of the row is still imported."}
                </li>{" "}
              </ul>{" "}
              <p className="p">
                {
                  "At the end the import says how many contacts were created and updated, how many rows were skipped and how many cells were invalid. To import from code, use "
                }
                <a href="/api/contacts#bulk" className="lk">
                  <span className="ic">POST /api/contacts/bulk</span>
                </a>
                .
              </p>{" "}
              <h2 className="h2" id="export">
                Export
              </h2>{" "}
              <p className="p">Exporting an audience from the dashboard gives a CSV file with these columns, in order:</p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">CSV header</span>
                  <span style={{ flex: "1" }}></span>
                </div>{" "}
                <pre className="code">
                  {
                    "Email, Status, First Name, Last Name, Phone, Company, Job Title, Website,\nCountry, City, Timezone, Language, Birthday, Tags, Source, Created At,\nUpdated At, Plano (plano), NUIT (nuit), …"
                  }
                </pre>
              </div>{" "}
              <p className="p">
                {"Tags are separated by "}
                <span className="ic">{"; "}</span>
                {". Each custom field gets one column named "}
                <span className="ic">Label (key)</span>.
              </p>{" "}
              <h2 className="h2" id="forms">
                From forms
              </h2>{" "}
              <p className="p">
                {
                  "When a form adds respondents to an audience, the form builder lets you choose, for each question, which contact field the answer fills: the email, a standard field, a custom field, tags, or nothing. Questions you don’t map follow the rules by integration name. Custom values are converted to the field’s type; an answer that doesn’t fit is dropped, never the contact. See "
                }
                <a href="/forms/actions#mapping" className="lk">
                  After a submission
                </a>
                .
              </p>{" "}
              <h2 className="h2" id="variables">
                Personalisation
              </h2>{" "}
              <p className="p">Campaigns, email sequences and A/B tests sent to an audience fill these variables with each contact’s values:</p>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "34%" }}>Variable</th>
                      <th>Also as</th>
                      <th>Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">{"{{email}}"}</span>
                      </td>
                      <td></td>
                      <td>The email.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"{{firstName}}"}</span>
                      </td>
                      <td>
                        <span className="ic">{"{{primeiro_nome}}"}</span>
                        {", "}
                        <span className="ic">{"{{nome}}"}</span>
                        {", "}
                        <span className="ic">{"{{first_name}}"}</span>
                      </td>
                      <td>The first name.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"{{lastName}}"}</span>
                      </td>
                      <td>
                        <span className="ic">{"{{sobrenome}}"}</span>
                        {", "}
                        <span className="ic">{"{{last_name}}"}</span>
                      </td>
                      <td>The last name.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"{{name}}"}</span>
                      </td>
                      <td>
                        <span className="ic">{"{{nome_completo}}"}</span>
                        {", "}
                        <span className="ic">{"{{full_name}}"}</span>
                      </td>
                      <td>First and last name.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"{{phone}}"}</span>
                      </td>
                      <td>
                        <span className="ic">{"{{telefone}}"}</span>
                      </td>
                      <td>The phone.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"{{company}}"}</span>
                      </td>
                      <td>
                        <span className="ic">{"{{empresa}}"}</span>
                      </td>
                      <td>The company.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"{{jobTitle}}"}</span>
                      </td>
                      <td>
                        <span className="ic">{"{{cargo}}"}</span>
                        {", "}
                        <span className="ic">{"{{job_title}}"}</span>
                      </td>
                      <td>The job title.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"{{website}}"}</span>
                      </td>
                      <td>
                        <span className="ic">{"{{site}}"}</span>
                      </td>
                      <td>The website.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"{{country}}"}</span>
                      </td>
                      <td>
                        <span className="ic">{"{{pais}}"}</span>
                      </td>
                      <td>
                        {"The country code, like "}
                        <span className="ic">MZ</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"{{city}}"}</span>
                      </td>
                      <td>
                        <span className="ic">{"{{cidade}}"}</span>
                      </td>
                      <td>The city.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"{{timezone}}"}</span>
                      </td>
                      <td></td>
                      <td>The timezone.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"{{language}}"}</span>
                      </td>
                      <td></td>
                      <td>The language code.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"{{birthday}}"}</span>
                      </td>
                      <td>
                        <span className="ic">{"{{aniversario}}"}</span>
                      </td>
                      <td>The birthday, as stored.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"{{tags}}"}</span>
                      </td>
                      <td></td>
                      <td>The tags, separated by commas.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">{"{{<key>}}"}</span>
                      </td>
                      <td></td>
                      <td>
                        {"A custom field by its key, like "}
                        <span className="ic">{"{{nuit}}"}</span>
                        {". A list (multiselect) is written as "}
                        <span className="ic">A, B</span>.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <div className="card" style={{ marginTop: "16px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">HTML</span>
                  <span style={{ flex: "1" }}></span>
                  <span className="lbl" style={{ marginRight: "6px" }}>
                    Campaign
                  </span>
                </div>{" "}
                <pre className="code">
                  {"<p>Olá "}
                  <span className="v">{"{{primeiro_nome}}"}</span>
                  {",</p>\n<p>A proposta para a "}
                  <span className="v">{"{{empresa}}"}</span>
                  {" em "}
                  <span className="v">{"{{cidade}}"}</span>
                  {" está pronta.</p>\n<p>Temas: "}
                  <span className="v">{"{{temas}}"}</span>
                  {"</p>"}
                </pre>
              </div>{" "}
              <p className="p">
                {"An empty field gives an empty value. For variables you pass yourself when sending with the API, see "}
                <a href="/sending/templates#syntax" className="lk">
                  Templates &amp; variables
                </a>
                .
              </p>{" "}
              <div className="pager">
                <a href="/audiences/contacts">← Contacts</a>
                <a href="/audiences/audiences">Audiences →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#standard" className="toc-a on">
              Standard fields
            </TocA>
            <TocA href="#custom" className="toc-a">
              Custom fields
            </TocA>
            <TocA href="#tags" className="toc-a">
              Tags
            </TocA>
            <TocA href="#activity" className="toc-a">
              Activity
            </TocA>
            <TocA href="#import" className="toc-a">
              CSV import
            </TocA>
            <TocA href="#export" className="toc-a">
              Export
            </TocA>
            <TocA href="#forms" className="toc-a">
              From forms
            </TocA>
            <TocA href="#variables" className="toc-a">
              Personalisation
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
