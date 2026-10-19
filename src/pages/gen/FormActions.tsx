// Generated from the docs canvas board FormActions.dc.html by convert.py. Edit the canvas, then regenerate.
import { Copy, Header, MobileToc, Sidebar, TocA } from "../../components"
import "./FormActions.css"

export default function FormActions() {
  return (
    <div className="pg-FormActions">
      <div className="page">
        {" "}
        <Header section="guides" />{" "}
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch", maxWidth: "1440px", margin: "0 auto" }}>
          {" "}
          <div className="side" style={{ flex: "none" }}>
            <Sidebar active="forms-actions" />
          </div>{" "}
          <main style={{ flex: "999 1 560px", minWidth: "0", padding: "40px 56px 96px", boxSizing: "border-box" }}>
            {" "}
            <div style={{ maxWidth: "760px" }}>
              {" "}
              <nav aria-label="Breadcrumb" className="crumb">
                {"Audiences "}
                <span style={{ margin: "0 6px" }}>/</span>
                {" Forms "}
                <span style={{ margin: "0 6px" }}>/</span> <span style={{ color: "#D6D3E0" }}>After a submission</span>
              </nav>{" "}
              <h1 className="h1">
                <span className="silver">After a submission</span>
              </h1>{" "}
              <p className="lead">
                When Metigan accepts an answer to one of your forms, it can add the person to an audience, start your welcome emails, call your webhooks, fire
                your workflows and email you. Nothing to code: you set it up on the form.
              </p>
              <MobileToc
                items={[
                  ["order", "The four actions"],
                  ["contact", "Add to an audience"],
                  ["welcome", "Send a welcome email"],
                  ["notify", "Notification email"],
                  ["workflows", "Workflows"],
                  ["webhook", "Webhook"],
                  ["channels", "Every channel"],
                  ["timing", "When they run"],
                  ["outcome", "See what ran"],
                  ["settings", "Form settings"],
                ]}
              />{" "}
              <h2 className="h2" id="order">
                The four actions, in order
              </h2>{" "}
              <p className="p">
                Each accepted submission runs these four steps, one after the other. A step that has nothing to do is skipped; the others still run.
              </p>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Action</th>
                      <th>Runs when</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>1</td>
                      <td>
                        <b>Add to the audience</b>
                      </td>
                      <td>
                        {"The form is linked to an audience, "}
                        <b>Add respondents to the audience</b>
                        {" is on (it is by default) and an email field was answered."}
                      </td>
                    </tr>
                    <tr>
                      <td>2</td>
                      <td>
                        <b>Webhook</b> <span className="ic">form.submitted</span>
                      </td>
                      <td>
                        {"You have a webhook endpoint subscribed to "}
                        <span className="ic">form.submitted</span>.
                      </td>
                    </tr>
                    <tr>
                      <td>3</td>
                      <td>
                        <b>Workflows</b>
                      </td>
                      <td>
                        {"You have an active workflow with the trigger "}
                        <b>Form submitted</b>
                        {" ("}
                        <span className="ic">form_submitted</span>) for this form.
                      </td>
                    </tr>
                    <tr>
                      <td>4</td>
                      <td>
                        <b>Notification email</b>
                      </td>
                      <td>
                        The form has a notification address (<span className="ic">settings.notifyEmail</span>).
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <h2 className="h2" id="contact">
                Add respondents to an audience
              </h2>{" "}
              <p className="p">
                {"Link the form to an audience in the form builder settings. Each answer then becomes a contact of that audience, with "}
                <span className="ic">source: "form"</span>
                {". Metigan reads the answers by each field’s integration name (the name you give the field in the builder, also the key in "}
                <span className="ic">data</span>):
              </p>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Contact field</th>
                      <th>Taken from</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <b>Email</b>
                      </td>
                      <td>
                        {"The email field named "}
                        <span className="ic">email</span>; otherwise the first email field that was answered. No email answered: no contact.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>First name</b>
                      </td>
                      <td>
                        <span className="ic">first_name</span>
                        {", "}
                        <span className="ic">firstname</span>
                        {", "}
                        <span className="ic">given_name</span>
                        {", "}
                        <span className="ic">primeiro_nome</span>
                        {", "}
                        <span className="ic">nome_proprio</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Last name</b>
                      </td>
                      <td>
                        <span className="ic">last_name</span>
                        {", "}
                        <span className="ic">lastname</span>
                        {", "}
                        <span className="ic">family_name</span>
                        {", "}
                        <span className="ic">surname</span>
                        {", "}
                        <span className="ic">apelido</span>
                        {", "}
                        <span className="ic">sobrenome</span>
                        {", "}
                        <span className="ic">ultimo_nome</span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Full name</b>
                      </td>
                      <td>
                        <span className="ic">name</span>
                        {", "}
                        <span className="ic">full_name</span>
                        {", "}
                        <span className="ic">fullname</span>
                        {", "}
                        <span className="ic">your_name</span>
                        {", "}
                        <span className="ic">nome</span>
                        {", "}
                        <span className="ic">nome_completo</span>
                        {", "}
                        <span className="ic">seu_nome</span>
                        {", "}
                        <span className="ic">o_seu_nome</span>. Split at the first space: “Jane van Doe” is first name “Jane”, last name “van Doe”. If a
                        first-name field was answered too, the full name is kept as a custom field instead.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Phone</b>
                      </td>
                      <td>
                        {"The first "}
                        <span className="ic">phone</span>
                        {" field."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Custom fields</b>
                      </td>
                      <td>
                        {"Every other answer, as "}
                        <span className="ic">{"customFields.<integration name>"}</span>. Password and file fields are never copied.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Tags</b>
                      </td>
                      <td>The tags you set on the form (up to 10, each up to 50 characters), added to the contact.</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <h3 className="h3" id="mapping">
                Choose the field for each question
              </h3>{" "}
              <p className="p">
                In the form builder, each question can say which contact field its answer fills. A mapped question wins over the rules above; questions you
                leave unmapped still follow them.
              </p>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th style={{ width: "30%" }}>Map to</th>
                      <th>What happens</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <b>Email</b>
                      </td>
                      <td>This answer is the contact’s email, instead of the email field found by name.</td>
                    </tr>
                    <tr>
                      <td>
                        <b>A standard field</b>
                      </td>
                      <td>
                        First name, last name, phone, company, job title, website, country, city, timezone, language, birthday, notes… An answer that breaks the
                        field’s rule (a country that isn’t a two-letter code, say) is dropped; the contact is still added.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>A custom field</b>
                      </td>
                      <td>The answer is converted to the field’s type (number, date, select…). An answer that doesn’t fit is dropped.</td>
                    </tr>
                    <tr>
                      <td>
                        <b>Tags</b>
                      </td>
                      <td>
                        {"The answer is added as tags; a comma separates several. A checkbox question with options "}
                        <i>Marketing</i>
                        {" and "}
                        <i>Sales</i>
                        {" gives both tags."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <b>Ignore</b>
                      </td>
                      <td>The answer is kept in the submission but not copied to the contact.</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <p className="p">
                {"More on the fields in "}
                <a href="/audiences/contact-profile" className="lk">
                  Contact profile
                </a>
                .
              </p>{" "}
              <h3 className="h3">New and existing contacts</h3>{" "}
              <ul className="p" style={{ paddingLeft: "20px", marginBottom: "0" }}>
                <li style={{ marginTop: "8px" }}>
                  <b>New email in that audience:</b>
                  {" Metigan creates the contact. It counts toward your plan’s contact limit; when the plan is full the contact is not created (reason "}
                  <span className="ic">contact_limit</span>
                  {") and the other actions still run. A new contact is like any other: it starts the audience’s "}
                  <a href="#welcome" className="lk">
                    welcome sequences
                  </a>
                  {", sends the "}
                  <span className="ic">contact.created</span>
                  {" webhook and fires the audience’s "}
                  <b>Subscriber joins</b>
                  {" workflows."}
                </li>
                <li style={{ marginTop: "8px" }}>
                  <b>Email already in that audience:</b>
                  {
                    " Metigan updates the name, phone, the mapped fields and the custom fields, and adds the tags. The contact’s status never changes: someone who unsubscribed stays unsubscribed (reason "
                  }
                  <span className="ic">unsubscribed</span>), and an existing contact does not start the welcome emails again.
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
                  {"To keep the answers without adding contacts (a feedback survey, say), turn "}
                  <b>Add respondents to the audience</b>
                  {" off or leave the form without an audience."}
                </span>
              </div>{" "}
              <h2 className="h2" id="welcome">
                Send a welcome email
              </h2>{" "}
              <p className="p">
                Welcome emails are an email sequence that starts when someone joins the audience. The form puts them in the audience; the sequence does the
                sending.
              </p>{" "}
              <ol className="p" style={{ paddingLeft: "20px", marginBottom: "0" }}>
                <li style={{ marginTop: "8px" }}>In the form builder settings, link the form to an audience.</li>
                <li style={{ marginTop: "8px" }}>
                  {"Keep "}
                  <b>Add respondents to the audience</b>
                  {" on."}
                </li>
                <li style={{ marginTop: "8px" }}>
                  {"Create an email sequence for that audience with the trigger "}
                  <b>Subscriber joins</b>, write the first email and set the sequence active.
                </li>
                <li style={{ marginTop: "8px" }}>
                  Answer the form with a new email address. The contact appears in the audience and the first email of the sequence goes out on its schedule.
                </li>
              </ol>{" "}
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
                  The sequence starts only for new contacts. Someone already in the audience who answers again is updated, not welcomed twice. Workflows do not
                  send emails themselves: use a sequence for the emails after a sign-up.
                </span>
              </div>{" "}
              <h2 className="h2" id="notify">
                Notification email
              </h2>{" "}
              <p className="p">
                Put up to five addresses, comma separated, in the form’s notification setting (<span className="ic">settings.notifyEmail</span>). Each one gets
                an email with the answers when someone submits the form.
              </p>{" "}
              <ul className="p" style={{ paddingLeft: "20px", marginBottom: "0" }}>
                <li style={{ marginTop: "8px" }}>
                  <b>Who receives it:</b>
                  {
                    " people of your account (the account owner’s email and your workspace members’ emails) receive it right away. Any other address first gets one email asking it to confirm; until it does, it receives nothing and is listed in "
                  }
                  <span className="ic">notifySkipped</span>. Once confirmed it receives the notifications of every form of your account, and each notification
                  has a link to stop. The form editor shows each address’s status and can resend the confirmation. The confirmation is sent when you save the
                  form or when a response arrives, at most once a day per address. This stops a public form from being used to send email to strangers through
                  Metigan.
                </li>
                <li style={{ marginTop: "8px" }}>
                  <b>From and Reply-To:</b>
                  {" it comes from "}
                  <span className="ic">{"Metigan <no-reply@metigan.io>"}</span>
                  {" with Reply-To set to the respondent’s email, so you can answer them with one click."}
                </li>
                <li style={{ marginTop: "8px" }}>
                  <b>Content:</b>
                  {
                    " the subject is “New response: <form title>”, in the language of the respondent’s browser (English or Portuguese). It lists up to 25 answers and links to the form’s submissions in the dashboard."
                  }
                </li>
                <li style={{ marginTop: "8px" }}>
                  <b>Limit:</b>
                  {" at most 100 notifications per form per hour. Past that, answers are still saved and the other actions run, but no email is sent ("}
                  <span className="ic">notifyError: "rate_limited"</span>).
                </li>
              </ul>{" "}
              <p className="p">
                An address that is not an email, or more than five, is refused when you save the form (<span className="ic">400 settings.notifyEmail: …</span>).
              </p>{" "}
              <h2 className="h2" id="workflows">
                Workflows
              </h2>{" "}
              <p className="p">
                {"Create a workflow with the trigger "}
                <b>Form submitted</b>
                {" and pick the form. While the workflow is active, every submission of that form counts as a run in the workflow’s stats and sends the "}
                <a href="/webhooks#automation-triggered" className="lk">
                  <span className="ic">automation.triggered</span>
                </a>
                {" webhook, with the workflow and the submission. Use it to start your own process on your server."}
              </p>{" "}
              <h2 className="h2" id="webhook">
                Webhook
              </h2>{" "}
              <p className="p">
                {"Subscribe an endpoint to "}
                <a href="/webhooks#form-submitted" className="lk">
                  <span className="ic">form.submitted</span>
                </a>
                {" in "}
                <b>Developers → Webhooks</b>. Each submission is delivered once, signed and retried like every other webhook, with the form, the channel, the
                origin, the UTM parameters, the answers and the contact (when one was added). Password answers are never included.
              </p>{" "}
              <h2 className="h2" id="channels">
                Every channel, every form
              </h2>{" "}
              <ul className="p" style={{ paddingLeft: "20px", marginBottom: "0" }}>
                <li style={{ marginTop: "8px" }}>
                  {
                    "The actions run for every accepted submission, however it came in: the hosted page, the embed script or components, a plain HTML post, and "
                  }
                  <span className="ic">POST /api/submissions</span>
                  {" from your server with the API key."}
                </li>
                <li style={{ marginTop: "8px" }}>
                  Forms that keep no responses (<span className="ic">settings.storeResponses: false</span>
                  {") still run them. The answer is not saved, so the webhook has an empty "}
                  <span className="ic">submissionId</span>.
                </li>
                <li style={{ marginTop: "8px" }}>
                  Suspected bots (the honeypot was filled, or the form was sent too fast) run nothing: no contact, no webhook, no workflow, no email.
                </li>
              </ul>{" "}
              <h2 className="h2" id="timing">
                When they run
              </h2>{" "}
              <p className="p">
                The submission is saved and answered first; the actions run a few seconds later, in the background, so the person filling the form never waits
                for them. If a step fails (your webhook endpoint is down, say) Metigan retries it, and steps that already finished are not repeated: one
                submission gives one contact, one webhook delivery and one notification.
              </p>{" "}
              <h2 className="h2" id="outcome">
                See what ran
              </h2>{" "}
              <p className="p">
                Once the actions have run, the submission shows the outcome. In the dashboard it is on the submission; in the form’s submissions as the API
                returns them to the dashboard (<span className="ic">GET /api/v2/submissions?formId=…</span>
                {") it is the "}
                <span className="ic">actions</span>
                {" object. It is absent while the actions are pending, and for submissions made before this feature."}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">submission.actions</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"{\n  "}
                  <span className="w">{'"actions"'}</span>
                  {": {\n    "}
                  <span className="w">{'"contact"'}</span>
                  {": { "}
                  <span className="w">{'"status"'}</span>
                  {": "}
                  <span className="s">{'"created"'}</span>
                  {", "}
                  <span className="w">{'"contactId"'}</span>
                  {": "}
                  <span className="s">{'"6ac11b951ad575b2f7fb9b42"'}</span>
                  {" },\n    "}
                  <span className="w">{'"notified"'}</span>
                  {": ["}
                  <span className="s">{'"owner@acme.com"'}</span>
                  {"],\n    "}
                  <span className="w">{'"notifySkipped"'}</span>
                  {": ["}
                  <span className="s">{'"someone@gmail.com"'}</span>
                  {"],\n    "}
                  <span className="w">{'"workflows"'}</span>
                  {": "}
                  <span className="v">{"1"}</span>
                  {",\n    "}
                  <span className="w">{'"webhook"'}</span>
                  {": "}
                  <span className="k">{"true"}</span>
                  {",\n    "}
                  <span className="w">{'"at"'}</span>
                  {": "}
                  <span className="s">{'"2026-10-18T12:00:00Z"'}</span>
                  {"\n  }\n}"}
                </pre>
              </div>{" "}
              <div className="card scroll" style={{ marginTop: "18px", overflow: "hidden" }}>
                <table className="tbl">
                  <thead>
                    <tr>
                      <th>Key</th>
                      <th>Value</th>
                      <th>Meaning</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="ic">contact.status</span>
                      </td>
                      <td>
                        <span className="chip ok">created</span>
                      </td>
                      <td>A new contact was added to the audience.</td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>
                        <span className="chip vi">updated</span>
                      </td>
                      <td>The email was already in the audience; its details and tags were updated.</td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>
                        <span className="chip gr">skipped</span>
                      </td>
                      <td>
                        {"No contact was added; "}
                        <span className="ic">reason</span>
                        {" says why."}
                      </td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>
                        <span className="chip bad">failed</span>
                      </td>
                      <td>
                        Adding the contact failed (<span className="ic">reason: "error"</span>); it is retried.
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">contact.reason</span>
                      </td>
                      <td>
                        <span className="ic">no_audience</span>
                      </td>
                      <td>The form is not linked to an audience.</td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>
                        <span className="ic">disabled</span>
                      </td>
                      <td>
                        <b>Add respondents to the audience</b>
                        {" is off."}
                      </td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>
                        <span className="ic">no_email</span>
                      </td>
                      <td>No email field was answered.</td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>
                        <span className="ic">audience_missing</span>
                      </td>
                      <td>The linked audience was deleted.</td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>
                        <span className="ic">contact_limit</span>
                      </td>
                      <td>Your plan’s contact limit is reached.</td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>
                        <span className="ic">unsubscribed</span>
                      </td>
                      <td>
                        {"The contact had unsubscribed; it stays unsubscribed (status "}
                        <span className="ic">updated</span>).
                      </td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>
                        <span className="ic">error</span>
                      </td>
                      <td>Something went wrong on our side.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">contact.contactId</span>
                      </td>
                      <td>string</td>
                      <td>The contact that was created or updated.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">notified</span>
                      </td>
                      <td>string[]</td>
                      <td>Addresses the notification email was sent to.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">notifySkipped</span>
                      </td>
                      <td>string[]</td>
                      <td>Addresses that have not confirmed yet (a confirmation email was sent to them).</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">notifyError</span>
                      </td>
                      <td>
                        <span className="ic">invalid_address</span>
                      </td>
                      <td>The notification address is not a valid email.</td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>
                        <span className="ic">rate_limited</span>
                      </td>
                      <td>More than 100 notifications for this form in the last hour.</td>
                    </tr>
                    <tr>
                      <td></td>
                      <td>
                        <span className="ic">send_failed</span>
                      </td>
                      <td>The email could not be sent.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">workflows</span>
                      </td>
                      <td>number</td>
                      <td>How many workflows fired.</td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">webhook</span>
                      </td>
                      <td>boolean</td>
                      <td>
                        {"Whether the "}
                        <span className="ic">form.submitted</span>
                        {" webhook was dispatched."}
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="ic">at</span>
                      </td>
                      <td>string</td>
                      <td>When the actions finished.</td>
                    </tr>
                  </tbody>
                </table>
              </div>{" "}
              <h2 className="h2" id="settings">
                Form settings
              </h2>{" "}
              <p className="p">
                {"The builder sets these for you. In the form’s JSON they are "}
                <span className="ic">audienceId</span>
                {", "}
                <span className="ic">settings.notifyEmail</span>
                {" and an "}
                <span className="ic">actions</span>
                {" object, always returned with its defaults:"}
              </p>{" "}
              <div className="card" style={{ marginTop: "18px", overflow: "hidden" }}>
                <div className="bar">
                  <span className="tab on">form</span>
                  <span style={{ flex: "1" }}></span>
                  <Copy className="lbl" style={{ marginRight: "6px" }}>
                    Copy
                  </Copy>
                </div>{" "}
                <pre className="code">
                  {"{\n  "}
                  <span className="w">{'"audienceId"'}</span>
                  {": "}
                  <span className="s">{'"6ac11b811ad575b2f7fb9b41"'}</span>
                  {",\n  "}
                  <span className="w">{'"settings"'}</span>
                  {": { "}
                  <span className="w">{'"notifyEmail"'}</span>
                  {": "}
                  <span className="s">{'"owner@acme.com, sales@acme.com"'}</span>
                  {" },\n  "}
                  <span className="w">{'"actions"'}</span>
                  {": {\n    "}
                  <span className="w">{'"addContact"'}</span>
                  {": "}
                  <span className="k">{"true"}</span>
                  {",\n    "}
                  <span className="w">{'"contactTags"'}</span>
                  {": ["}
                  <span className="s">{'"site"'}</span>
                  {", "}
                  <span className="s">{'"lead"'}</span>
                  {"],\n    "}
                  <span className="w">{'"mapping"'}</span>
                  {": {\n      "}
                  <span className="w">{'"q_company"'}</span>
                  {": "}
                  <span className="s">{'"company"'}</span>
                  {",\n      "}
                  <span className="w">{'"q_nuit"'}</span>
                  {": "}
                  <span className="s">{'"custom:nuit"'}</span>
                  {",\n      "}
                  <span className="w">{'"q_topics"'}</span>
                  {": "}
                  <span className="s">{'"tags"'}</span>
                  {",\n      "}
                  <span className="w">{'"q_comment"'}</span>
                  {": "}
                  <span className="s">{'"ignore"'}</span>
                  {"\n    }\n  }\n}"}
                </pre>
              </div>{" "}
              <p className="p">
                <span className="ic">mapping</span>
                {" is always an object (empty when nothing is mapped). Each key is a question’s id and each value is "}
                <span className="ic">email</span>
                {", a standard field name, "}
                <span className="ic">{"custom:<key>"}</span>
                {", "}
                <span className="ic">tags</span>
                {" or "}
                <span className="ic">ignore</span>.
              </p>{" "}
              <p className="p">
                {"Tags are trimmed and deduplicated; more than 10, or one longer than 50 characters, is refused with "}
                <span className="ic">400 actions.contactTags: …</span>.
              </p>{" "}
              <div className="pager">
                <a href="/audiences/forms">← Forms</a>
                <a href="/audiences/clerk">Import from Clerk →</a>
              </div>{" "}
            </div>{" "}
          </main>{" "}
          <aside className="toc" style={{ width: "232px", flex: "none", padding: "40px 28px 40px 0", boxSizing: "border-box" }}>
            {" "}
            <p className="lbl" style={{ margin: "0 0 10px", fontWeight: "500", letterSpacing: ".1em", textTransform: "uppercase" }}>
              On this page
            </p>{" "}
            <TocA href="#order" className="toc-a on">
              The four actions
            </TocA>
            <TocA href="#contact" className="toc-a">
              Add to an audience
            </TocA>
            <TocA href="#welcome" className="toc-a">
              Send a welcome email
            </TocA>
            <TocA href="#notify" className="toc-a">
              Notification email
            </TocA>
            <TocA href="#workflows" className="toc-a">
              Workflows
            </TocA>
            <TocA href="#webhook" className="toc-a">
              Webhook
            </TocA>
            <TocA href="#channels" className="toc-a">
              Every channel
            </TocA>
            <TocA href="#timing" className="toc-a">
              When they run
            </TocA>
            <TocA href="#outcome" className="toc-a">
              See what ran
            </TocA>
            <TocA href="#settings" className="toc-a">
              Form settings
            </TocA>{" "}
          </aside>{" "}
        </div>{" "}
      </div>
    </div>
  )
}
