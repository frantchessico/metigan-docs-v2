// Sidebar groups, the same list as the canvas Sidebar component.
export type Method = "POST" | "GET"
export type NavItem = { id: string; label: string; path: string; method?: Method }
export type NavGroup = { title: string; items: NavItem[] }

export const GROUPS: NavGroup[] = [
  {
    title: "Get started",
    items: [
      { id: "intro", label: "Introduction", path: "/" },
      { id: "quickstart", label: "Quickstart", path: "/quickstart" },
      { id: "auth", label: "Authentication", path: "/authentication" },
      { id: "domains", label: "Domains & senders", path: "/domains" },
      { id: "sdks", label: "SDKs", path: "/sdks" },
    ],
  },
  {
    title: "Sending",
    items: [
      { id: "send", label: "Send an email", path: "/sending/send-an-email" },
      { id: "txotp", label: "Transactional & OTP", path: "/sending/transactional-and-otp" },
      { id: "templates", label: "Templates & variables", path: "/sending/templates" },
      { id: "attachments", label: "Attachments", path: "/sending/attachments" },
      { id: "smtp", label: "SMTP relay", path: "/sending/smtp" },
    ],
  },
  {
    title: "Receiving",
    items: [{ id: "inbox", label: "Inbox", path: "/inbox" }],
  },
  {
    title: "AI",
    items: [{ id: "mcp", label: "MCP server", path: "/mcp" }],
  },
  {
    title: "Audiences",
    items: [
      { id: "contacts", label: "Contacts", path: "/audiences/contacts" },
      { id: "contact-profile", label: "Contact profile", path: "/audiences/contact-profile" },
      { id: "audiences", label: "Audiences", path: "/audiences/audiences" },
      { id: "list-health", label: "List health", path: "/audiences/list-health" },
      { id: "forms", label: "Forms & submissions", path: "/audiences/forms" },
      { id: "forms-actions", label: "After a submission", path: "/forms/actions" },
    ],
  },
  {
    title: "Forms embed",
    items: [
      { id: "embed", label: "Overview", path: "/forms-embed" },
      { id: "embed-html", label: "HTML, PHP & CMS", path: "/forms-embed/html" },
      { id: "embed-wp", label: "WordPress", path: "/forms-embed/wordpress" },
      { id: "embed-react", label: "React & Next.js", path: "/forms-embed/react" },
      { id: "embed-vue", label: "Vue & Nuxt", path: "/forms-embed/vue" },
      { id: "embed-angular", label: "Angular", path: "/forms-embed/angular" },
      { id: "embed-own", label: "Your own HTML", path: "/forms-embed/your-own-html" },
      { id: "embed-server", label: "Server-side", path: "/forms-embed/server-side" },
      { id: "embed-styling", label: "Styling", path: "/forms-embed/styling" },
      { id: "embed-js", label: "JavaScript API & events", path: "/forms-embed/javascript-api" },
      { id: "embed-security", label: "Security & spam", path: "/forms-embed/security" },
    ],
  },
  {
    title: "Events",
    items: [
      { id: "webhooks", label: "Webhooks", path: "/webhooks" },
      { id: "statuses", label: "Email statuses", path: "/email-statuses" },
    ],
  },
  {
    title: "API reference",
    items: [
      { id: "api", label: "Overview", path: "/api" },
      { id: "api-send", label: "Send an email", path: "/api/send-an-email", method: "POST" },
      { id: "api-tx", label: "Transactional", path: "/api/transactional", method: "POST" },
      { id: "api-otp", label: "OTP", path: "/api/otp", method: "POST" },
      { id: "api-get", label: "Get an email", path: "/api/get-an-email", method: "GET" },
      { id: "api-contacts", label: "Contacts", path: "/api/contacts" },
      { id: "api-audiences", label: "Audiences", path: "/api/audiences" },
      { id: "api-list-health", label: "List health", path: "/api/list-health" },
      { id: "api-templates", label: "Templates", path: "/api/templates" },
      { id: "api-forms", label: "Forms & submissions", path: "/api/forms" },
      { id: "api-forms-embed", label: "Forms embed (public)", path: "/api/forms-embed" },
    ],
  },
  {
    title: "SDKs",
    items: [
      { id: "sdk-node", label: "Node.js", path: "/sdks/node" },
      { id: "sdk-go", label: "Go", path: "/sdks/go" },
      { id: "sdk-python", label: "Python", path: "/sdks/python" },
      { id: "sdk-php", label: "PHP", path: "/sdks/php" },
      { id: "sdk-nest", label: "NestJS", path: "/sdks/nestjs" },
      { id: "sdk-angular", label: "Angular", path: "/sdks/angular" },
    ],
  },
]

export const ALL_ITEMS = GROUPS.flatMap((g) => g.items.map((it) => ({ ...it, group: g.title })))

export function itemForPath(path: string) {
  return ALL_ITEMS.find((it) => it.path === path)
}

export const METHOD_COLORS: Record<Method, [string, string]> = {
  POST: ["rgba(159,103,255,.2)", "#D2C0FF"],
  GET: ["rgba(52,211,153,.14)", "#7EE6BE"],
}
