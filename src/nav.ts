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
      { id: "audiences", label: "Audiences", path: "/audiences/audiences" },
      { id: "forms", label: "Forms & submissions", path: "/audiences/forms" },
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
      { id: "api-templates", label: "Templates", path: "/api/templates" },
      { id: "api-forms", label: "Forms & submissions", path: "/api/forms" },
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
