// Code for the tabs a canvas board shows but does not spell out. The tab that is
// open on the board renders the board's own markup; every other tab comes from
// here, keyed by "<Board>#<card index>" and the tab label. Each snippet was
// written against the real SDKs (metigan-lib, github.com/metigan/go, metigan
// python/php) and the Go API (metigan-go internal/sdkapi).

import { EMBED_SNIPPETS } from "./snippets.embed"

export type Lang = "js" | "go" | "py" | "php" | "sh" | "json" | "http" | "html" | "css"
export type Snippet = { lang: Lang; code: string }

const KEY = "$METIGAN_API_KEY"

const goClient = `client, err := metigan.NewClient(metigan.Config{APIKey: os.Getenv("METIGAN_API_KEY")})
if err != nil {
	log.Fatal(err)
}
`
const pyClient = `import os
from metigan import MetiganClient

client = MetiganClient(api_key=os.environ["METIGAN_API_KEY"])
`
const phpClient = `use Metigan\\MetiganClient;

$client = new MetiganClient(getenv('METIGAN_API_KEY'));
`

function curl(path: string, body?: object, method = "POST"): Snippet {
  const lines = [`curl ${method === "GET" ? "" : `-X ${method} `}https://api.metigan.io${path}`, `  -H "X-API-Key: ${KEY}"`]
  if (body) {
    lines.push(`  -H "Content-Type: application/json"`)
    const json = JSON.stringify(body, null, 2).split("\n").map((l, i) => (i ? "    " + l : l)).join("\n")
    lines.push(`  -d '${json.replace(/\n {4}\}$/, "\n  }")}'`)
  }
  return { lang: "sh", code: lines.join(" \\\n") }
}

const js = (code: string): Snippet => ({ lang: "js", code })
const go = (code: string): Snippet => ({ lang: "go", code })
const py = (code: string): Snippet => ({ lang: "py", code })
const php = (code: string): Snippet => ({ lang: "php", code })
const json = (o: object): Snippet => ({ lang: "json", code: JSON.stringify(o, null, 2) })

// One send, written for every SDK.
function send(o: { from: string; to: string[]; subject: string; html: string; replyTo?: string }, intro = true) {
  const goTo = o.to.map((t) => `"${t}"`).join(", ")
  const pyTo = o.to.map((t) => `"${t}"`).join(", ")
  const phpTo = o.to.map((t) => `'${t}'`).join(", ")
  return {
    Go: go(`${intro ? goClient + "\n" : ""}res, err := client.Email().SendEmail(ctx, metigan.EmailOptions{
	From:       "${o.from}",
	Recipients: []string{${goTo}},
	Subject:    "${o.subject}",
	Content:    "${o.html}",${o.replyTo ? `\n	ReplyTo:    "${o.replyTo}",` : ""}
})`),
    Python: py(`${intro ? pyClient + "\n" : ""}res = client.email.send_email(
    from_address="${o.from}",
    recipients=[${pyTo}],
    subject="${o.subject}",
    content="${o.html}",${o.replyTo ? `\n    reply_to="${o.replyTo}",` : ""}
)`),
    PHP: php(`${intro ? phpClient + "\n" : ""}$res = $client->email()->sendEmail(
    fromAddress: '${o.from}',
    recipients: [${phpTo}],
    subject: '${o.subject}',
    content: '${o.html}',${o.replyTo ? `\n    replyTo: '${o.replyTo}',` : ""}
);`),
    cURL: curl("/api/email/send", { from: o.from, recipients: o.to, subject: o.subject, content: o.html, ...(o.replyTo ? { replyTo: o.replyTo } : {}) }),
  }
}

const nodeClient = `import Metigan from 'metigan';

const metigan = new Metigan({ apiKey: process.env.METIGAN_API_KEY });
`

function verify(): Record<string, Snippet> {
  return {
    Go: go(`import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"math"
	"strconv"
	"strings"
	"time"
)

func VerifyMetigan(rawBody []byte, header, secret string) bool {
	var t, v1 string
	for _, part := range strings.Split(header, ",") {
		k, v, _ := strings.Cut(part, "=")
		switch k {
		case "t":
			t = v
		case "v1":
			v1 = v
		}
	}
	// Reject old deliveries to stop replays.
	ts, err := strconv.ParseInt(t, 10, 64)
	if err != nil || math.Abs(float64(time.Now().Unix()-ts)) > 300 {
		return false
	}
	mac := hmac.New(sha256.New, []byte(secret))
	mac.Write([]byte(t + "." + string(rawBody)))
	expected := hex.EncodeToString(mac.Sum(nil))
	return hmac.Equal([]byte(v1), []byte(expected))
}`),
    Python: py(`import hashlib
import hmac
import time


def verify_metigan(raw_body: bytes, header: str, secret: str) -> bool:
    parts = dict(p.split("=", 1) for p in header.split(",") if "=" in p)
    t, v1 = parts.get("t", ""), parts.get("v1", "")
    # Reject old deliveries to stop replays.
    if not t.isdigit() or abs(time.time() - int(t)) > 300:
        return False
    signed = t.encode() + b"." + raw_body
    expected = hmac.new(secret.encode(), signed, hashlib.sha256).hexdigest()
    return hmac.compare_digest(v1, expected)`),
    PHP: php(`function verifyMetigan(string $rawBody, string $header, string $secret): bool
{
    parse_str(str_replace(',', '&', $header), $parts);
    $t = $parts['t'] ?? '';
    $v1 = $parts['v1'] ?? '';
    // Reject old deliveries to stop replays.
    if (!ctype_digit($t) || abs(time() - (int) $t) > 300) {
        return false;
    }
    $expected = hash_hmac('sha256', $t . '.' . $rawBody, $secret);
    return hash_equals($expected, $v1);
}`),
  }
}

function hookEvent(event: string, data: object): Snippet {
  return {
    lang: "http",
    code: `POST https://yourapp.com/webhooks/metigan
X-Webhook-Signature: t=1760522320,v1=5257a869…
X-Webhook-Id: <your endpoint id>
X-Webhook-Timestamp: 1760522320

${JSON.stringify({ event, messageId: "d7a3746e-e79f-4caf-a911-3957a33541d0", data, timestamp: 1760522320000 }, null, 2)}`,
  }
}

export const SNIPPETS: Record<string, Record<string, Snippet>> = {
  "Main#0": send({ from: "orders@yourbrand.com", to: ["ana@client.com"], subject: "Your receipt", html: "<strong>Thanks for your order!</strong>" }),

  "Quickstart#0": {
    Go: { lang: "sh", code: "$ go get github.com/metigan/go@latest" },
    Python: { lang: "sh", code: "$ pip install metigan" },
    PHP: { lang: "sh", code: "$ composer require metigan/metigan-php" },
  },
  "Quickstart#1": send({ from: "Acme <onboarding@metigan.io>", to: ["you@example.com"], subject: "Hello from Metigan", html: "<p>It works!</p>" }),

  "Auth#0": {
    "Node.js": js(`${nodeClient}
const { audiences } = await metigan.audiences.list();`),
    Go: go(`${goClient}
list, err := client.Audiences().List(ctx, metigan.PaginationOptions{})`),
    Python: py(`${pyClient}
audiences = client.audiences.list()`),
  },

  "SendGuide#0": send({ from: "Acme <news@acme.com>", to: ["ana@client.com", "joao@store.co"], subject: "What is new this month", html: "<h1>Hello</h1><p>…</p>", replyTo: "team@acme.com" }, false),

  "TxOtp#0": {
    "Node.js": js(`await metigan.email.sendTransactional({
  to: 'ana@client.com',
  from: 'Acme <orders@acme.com>',
  subject: 'Order #1048 confirmed',
  templateId: '<template id>',
  variables: { firstName: 'Ana', order: '1048' },
});`),
    Go: go(`res, err := client.Email().SendTransactional(ctx, metigan.TransactionalOptions{
	To:         "ana@client.com",
	From:       "Acme <orders@acme.com>",
	Subject:    "Order #1048 confirmed",
	TemplateID: "<template id>",
	Variables:  map[string]any{"firstName": "Ana", "order": "1048"},
})`),
  },
  "TxOtp#1": {
    "Node.js": js(`await metigan.email.sendOtp({
  to: 'ana@client.com',
  from: 'Acme <security@acme.com>',
  code: '482913',
  appName: 'Acme',
  expiresInMinutes: 10,
  locale: 'en',
});`),
    Go: go(`res, err := client.Email().SendOTP(ctx, metigan.OTPOptions{
	To:               "ana@client.com",
	From:             "Acme <security@acme.com>",
	Code:             "482913",
	AppName:          "Acme",
	ExpiresInMinutes: 10,
	Locale:           "en",
})`),
  },

  "Templates#0": {
    Go: go(`res, err := client.Email().SendEmailWithTemplate(ctx, "<template id>",
	map[string]any{"firstName": "Ana", "coupon": "OCT10"},
	metigan.EmailOptions{
		From:       "Acme <news@acme.com>",
		Recipients: []string{"ana@client.com"},
		Subject:    "Your October picks, {{firstName}}",
	})`),
    Python: py(`# The subject comes from the template.
res = client.email.send_email_with_template(
    template_id="<template id>",
    variables={"firstName": "Ana", "coupon": "OCT10"},
    from_address="Acme <news@acme.com>",
    recipients=["ana@client.com"],
)`),
    PHP: php(`// The subject comes from the template.
$res = $client->email()->sendEmailWithTemplate(
    templateId: '<template id>',
    variables: ['firstName' => 'Ana', 'coupon' => 'OCT10'],
    fromAddress: 'Acme <news@acme.com>',
    recipients: ['ana@client.com'],
);`),
    cURL: curl("/api/email/send", { from: "Acme <news@acme.com>", recipients: ["ana@client.com"], subject: "Your October picks, {{firstName}}", templateId: "<template id>", variables: { firstName: "Ana", coupon: "OCT10" } }),
  },

  "Attachments#0": {
    Go: go(`pdf, err := os.ReadFile("invoice-1048.pdf")
if err != nil {
	log.Fatal(err)
}

// Content is raw bytes; the SDK sends it as base64.
res, err := client.Email().SendEmail(ctx, metigan.EmailOptions{
	From:       "Acme <billing@acme.com>",
	Recipients: []string{"ana@client.com"},
	Subject:    "Your invoice",
	Content:    "<p>Your invoice is attached.</p>",
	Attachments: []metigan.Attachment{{
		Filename:    "invoice-1048.pdf",
		Content:     pdf,
		ContentType: "application/pdf",
	}},
})`),
    Python: py(`with open("invoice-1048.pdf", "rb") as f:
    pdf = f.read()

# Pass raw bytes; the SDK sends them as base64.
res = client.email.send_email(
    from_address="Acme <billing@acme.com>",
    recipients=["ana@client.com"],
    subject="Your invoice",
    content="<p>Your invoice is attached.</p>",
    attachments=[{
        "filename": "invoice-1048.pdf",
        "content": pdf,
        "content_type": "application/pdf",
    }],
)`),
    PHP: php(`$res = $client->email()->sendEmail(
    fromAddress: 'Acme <billing@acme.com>',
    recipients: ['ana@client.com'],
    subject: 'Your invoice',
    content: '<p>Your invoice is attached.</p>',
    attachments: [[
        'filename' => 'invoice-1048.pdf',
        'content' => base64_encode(file_get_contents('invoice-1048.pdf')),
        'contentType' => 'application/pdf',
    ]],
);`),
    cURL: {
      lang: "sh",
      code: `curl -X POST https://api.metigan.io/api/email/send \\
  -H "X-API-Key: ${KEY}" \\
  -H "Content-Type: application/json" \\
  -d '{
    "from": "Acme <billing@acme.com>",
    "recipients": ["ana@client.com"],
    "subject": "Your invoice",
    "content": "<p>Your invoice is attached.</p>",
    "attachments": [{
      "filename": "invoice-1048.pdf",
      "content": "'"$(base64 < invoice-1048.pdf | tr -d '\\n')"'",
      "contentType": "application/pdf"
    }]
  }'`,
    },
  },

  "Smtp#0": {
    Python: py(`import os
import smtplib
from email.message import EmailMessage

msg = EmailMessage()
msg["From"] = "Acme <hello@acme.com>"
msg["To"] = "ana@client.com"
msg["Subject"] = "Welcome to Acme"
msg.add_alternative("<p>Glad you are here.</p>", subtype="html")

with smtplib.SMTP("smtp.metigan.io", 587) as smtp:
    smtp.starttls()
    smtp.login("metigan", os.environ["METIGAN_API_KEY"])
    smtp.send_message(msg)`),
    PHPMailer: php(`use PHPMailer\\PHPMailer\\PHPMailer;

$mail = new PHPMailer(true);
$mail->isSMTP();
$mail->Host = 'smtp.metigan.io';
$mail->Port = 587;
$mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
$mail->SMTPAuth = true;
$mail->Username = 'metigan';
$mail->Password = getenv('METIGAN_API_KEY');

$mail->setFrom('hello@acme.com', 'Acme');
$mail->addAddress('ana@client.com');
$mail->isHTML(true);
$mail->Subject = 'Welcome to Acme';
$mail->Body = '<p>Glad you are here.</p>';
$mail->send();`),
    swaks: {
      lang: "sh",
      code: `swaks --server smtp.metigan.io:587 --tls \\
  --auth-user metigan --auth-password "${KEY}" \\
  --from hello@acme.com --to ana@client.com \\
  --header "Subject: Welcome to Acme" \\
  --body "Glad you are here."`,
    },
  },

  "Contacts#0": {
    Go: go(`contact, err := client.Contacts().Create(ctx, metigan.CreateContactOptions{
	Email:        "ana@client.com",
	AudienceID:   "<audience id>",
	FirstName:    "Ana",
	Tags:         []string{"trial"},
	CustomFields: map[string]any{"plan": "pro", "city": "Maputo"},
})`),
    Python: py(`contact = client.contacts.create(
    email="ana@client.com",
    audience_id="<audience id>",
    first_name="Ana",
    tags=["trial"],
    custom_fields={"plan": "pro", "city": "Maputo"},
)`),
    PHP: php(`$contact = $client->contacts()->create(
    email: 'ana@client.com',
    audienceId: '<audience id>',
    firstName: 'Ana',
    tags: ['trial'],
    customFields: ['plan' => 'pro', 'city' => 'Maputo'],
);`),
    cURL: curl("/api/contacts", { email: "ana@client.com", audienceId: "<audience id>", firstName: "Ana", tags: ["trial"], customFields: { plan: "pro", city: "Maputo" } }),
  },
  "Contacts#1": {
    Response: json({ success: true, totalProcessed: 2, inserted: 1, updated: 1, failed: 0, imported: 2 }),
  },

  "Audiences#0": {
    Go: go(`audience, err := client.Audiences().Create(ctx, metigan.CreateAudienceOptions{
	Name:        "Newsletter",
	Description: "Monthly product news",
})

// audience.ID → use it as AudienceID when adding contacts`),
    Python: py(`audience = client.audiences.create(
    name="Newsletter",
    description="Monthly product news",
)

# audience["_id"] → use it as audience_id when adding contacts`),
    PHP: php(`$audience = $client->audiences()->create(
    name: 'Newsletter',
    description: 'Monthly product news',
);

// $audience['_id'] → use it as audienceId when adding contacts`),
    cURL: curl("/api/audiences", { name: "Newsletter", description: "Monthly product news" }),
  },

  "Forms#0": {
    "Node.js": js(`const form = await metigan.forms.createForm({
  title: 'Join the beta',
  fields: [
    { id: 'name', type: 'text', label: 'Your name', required: true },
    { id: 'email', type: 'email', label: 'Work email', required: true },
    { id: 'team', type: 'select', label: 'Team size', options: ['1–5', '6–20', '21+'] },
  ],
  settings: { successMessage: 'Thanks! We will be in touch.' },
});`),
    Go: go(`// The Go SDK reads forms (Forms().Get, List, ListSubmissions).
// Create them with a plain request:
body := strings.NewReader(\`{
  "title": "Join the beta",
  "fields": [
    { "id": "name", "type": "text", "label": "Your name", "required": true },
    { "id": "email", "type": "email", "label": "Work email", "required": true }
  ]
}\`)
req, _ := http.NewRequestWithContext(ctx, "POST", "https://api.metigan.io/api/forms", body)
req.Header.Set("X-API-Key", os.Getenv("METIGAN_API_KEY"))
req.Header.Set("Content-Type", "application/json")
res, err := http.DefaultClient.Do(req)`),
  },

  "Webhooks#0": {
    "email.bounced": hookEvent("email.bounced", {
      recipient: "ana@client.com",
      subject: "Your receipt",
      status: "bounced",
      timestamp: "2026-10-15T09:58:40.000Z",
      metadata: { bounceReason: "550 5.1.1 user unknown" },
    }),
    "email.clicked": hookEvent("email.clicked", {
      recipient: "ana@client.com",
      subject: "Your receipt",
      status: "clicked",
      timestamp: "2026-10-15T09:58:40.000Z",
      metadata: { url: "https://acme.com/pricing" },
    }),
  },
  "Webhooks#1": verify(),

  "ApiSend#0": {
    "Node.js": js(`await metigan.email.sendEmail({
  from: 'Acme <orders@acme.com>',
  recipients: ['ana@client.com'],
  subject: 'Your receipt',
  content: '<p>Thanks for your order!</p>',
  type: 'transactional',
});`),
    Go: go(`res, err := client.Email().SendEmail(ctx, metigan.EmailOptions{
	From:       "Acme <orders@acme.com>",
	Recipients: []string{"ana@client.com"},
	Subject:    "Your receipt",
	Content:    "<p>Thanks for your order!</p>",
	Type:       metigan.EmailTypeTransactional,
})`),
    Python: py(`res = client.email.send_email(
    from_address="Acme <orders@acme.com>",
    recipients=["ana@client.com"],
    subject="Your receipt",
    content="<p>Thanks for your order!</p>",
)`),
    PHP: php(`$res = $client->email()->sendEmail(
    fromAddress: 'Acme <orders@acme.com>',
    recipients: ['ana@client.com'],
    subject: 'Your receipt',
    content: '<p>Thanks for your order!</p>',
);`),
  },
  "ApiSend#1": {
    "400": json({ error: "Missing required fields", message: "Fields (recipients, from, subject) are required" }),
    "403": json({
      success: false,
      error: "Domain not verified",
      code: "domain_not_verified",
      message: "The domain acme.com is not verified in this account. Verify it (Domains) or send from onboarding@metigan.io.",
    }),
    "429": json({ success: false, code: "rate_limited", error: "Too many requests" }),
  },

  "ApiTransactional#0": {
    "Node.js": js(`await metigan.email.sendTransactional({
  to: 'ana@client.com',
  from: 'Acme <orders@acme.com>',
  subject: 'Order #1048 confirmed',
  content: '<p>Thanks, {{name}}!</p>',
  variables: { name: 'Ana' },
});`),
    Go: go(`res, err := client.Email().SendTransactional(ctx, metigan.TransactionalOptions{
	To:        "ana@client.com",
	From:      "Acme <orders@acme.com>",
	Subject:   "Order #1048 confirmed",
	HTML:      "<p>Thanks, {{name}}!</p>",
	Variables: map[string]any{"name": "Ana"},
})`),
  },
  "ApiTransactional#1": {
    "429": json({
      error: "Too many transactional requests",
      code: "recipient_rate_limited",
      message: "Limit of 5 emails per recipient per 5 minutes exceeded.",
      retryAfterSeconds: 300,
    }),
  },

  "ApiOtp#0": {
    "Node.js": js(`await metigan.email.sendOtp({
  to: 'ana@client.com',
  from: 'Acme <security@acme.com>',
  code: '482913',
  appName: 'Acme',
  locale: 'en',
});`),
    Go: go(`res, err := client.Email().SendOTP(ctx, metigan.OTPOptions{
	To:      "ana@client.com",
	From:    "Acme <security@acme.com>",
	Code:    "482913",
	AppName: "Acme",
	Locale:  "en",
})`),
  },

  "ApiGetEmail#0": {
    "Node.js": js(`const email = await metigan.email.getEmailStatus('<emailId>');

console.log(email.status); // 'delivered', 'opened', …`),
    Go: go(`status, err := client.Email().Get(ctx, "<emailId>")
if err != nil {
	log.Fatal(err)
}
fmt.Println(status.Status)`),
  },
  "ApiGetEmail#1": {
    "404": json({ success: false, error: "Email not found", message: "No email with this id. One accepted a moment ago may still be queued: retry in a few seconds." }),
  },

  "Mcp#0": {
    Codex: {
      lang: "sh",
      code: `# ~/.codex/config.toml
[mcp_servers.metigan]
url = "https://mcp.metigan.io/mcp"
bearer_token_env_var = "METIGAN_API_KEY"`,
    },
    "VS Code · Copilot": json({ servers: { metigan: { type: "http", url: "https://mcp.metigan.io/mcp", headers: { Authorization: "Bearer ${input:metigan-key}" } } }, inputs: [{ type: "promptString", id: "metigan-key", description: "Metigan API key", password: true }] }),
    Cursor: json({ mcpServers: { metigan: { url: "https://mcp.metigan.io/mcp", headers: { Authorization: "Bearer <your API key>" } } } }),
    "Gemini CLI": json({ mcpServers: { metigan: { httpUrl: "https://mcp.metigan.io/mcp", headers: { Authorization: "Bearer <your API key>" } } } }),
  },

  ...EMBED_SNIPPETS,
}
