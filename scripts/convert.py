"""Convert the docs canvas boards (.dc.html) into React pages for metigan-docs-v2.

python3 scripts/convert.py design/canvas .   (or: npm run gen)

Writes src/pages/gen/<Board>.tsx + .css, src/routes.gen.ts and src/search.gen.ts.
"""
import html, json, re, sys
from html.parser import HTMLParser
from pathlib import Path

SRC, APP = Path(sys.argv[1]), Path(sys.argv[2])
OUT = APP / 'src/pages/gen'
OUT.mkdir(parents=True, exist_ok=True)

# board -> (path, group, title)
PAGES = [
    ('Main', '/', 'Get started', 'Introduction'),
    ('Quickstart', '/quickstart', 'Get started', 'Quickstart'),
    ('Auth', '/authentication', 'Get started', 'Authentication'),
    ('Domains', '/domains', 'Get started', 'Domains & senders'),
    ('Sdks', '/sdks', 'Get started', 'SDKs'),
    ('SendGuide', '/sending/send-an-email', 'Sending', 'Send an email'),
    ('TxOtp', '/sending/transactional-and-otp', 'Sending', 'Transactional & OTP'),
    ('Templates', '/sending/templates', 'Sending', 'Templates & variables'),
    ('Attachments', '/sending/attachments', 'Sending', 'Attachments'),
    ('Smtp', '/sending/smtp', 'Sending', 'SMTP relay'),
    ('Inbox', '/inbox', 'Receiving', 'Inbox'),
    ('Mcp', '/mcp', 'AI', 'MCP server'),
    ('Contacts', '/audiences/contacts', 'Audiences', 'Contacts'),
    ('ContactProfile', '/audiences/contact-profile', 'Audiences', 'Contact profile'),
    ('Audiences', '/audiences/audiences', 'Audiences', 'Audiences'),
    ('ListHealth', '/audiences/list-health', 'Audiences', 'List health'),
    ('Forms', '/audiences/forms', 'Audiences', 'Forms & submissions'),
    ('FormActions', '/forms/actions', 'Audiences', 'After a submission'),
    ('Clerk', '/audiences/clerk', 'Audiences', 'Import from Clerk'),
    ('Supabase', '/audiences/supabase', 'Audiences', 'Import from Supabase'),
    ('Appwrite', '/audiences/appwrite', 'Audiences', 'Import from Appwrite'),
    ('EmbedOverview', '/forms-embed', 'Forms embed', 'Forms embed'),
    ('EmbedHtml', '/forms-embed/html', 'Forms embed', 'HTML, PHP & CMS'),
    ('EmbedWordpress', '/forms-embed/wordpress', 'Forms embed', 'WordPress'),
    ('EmbedReact', '/forms-embed/react', 'Forms embed', 'React & Next.js'),
    ('EmbedVue', '/forms-embed/vue', 'Forms embed', 'Vue & Nuxt'),
    ('EmbedAngular', '/forms-embed/angular', 'Forms embed', 'Angular'),
    ('EmbedOwnHtml', '/forms-embed/your-own-html', 'Forms embed', 'Your own HTML'),
    ('EmbedServer', '/forms-embed/server-side', 'Forms embed', 'Server-side'),
    ('EmbedStyling', '/forms-embed/styling', 'Forms embed', 'Styling'),
    ('EmbedJsApi', '/forms-embed/javascript-api', 'Forms embed', 'JavaScript API & events'),
    ('EmbedSecurity', '/forms-embed/security', 'Forms embed', 'Security & spam'),
    ('Webhooks', '/webhooks', 'Events', 'Webhooks'),
    ('Statuses', '/email-statuses', 'Events', 'Email statuses'),
    ('ApiOverview', '/api', 'API reference', 'Overview'),
    ('ApiSend', '/api/send-an-email', 'API reference', 'Send an email'),
    ('ApiTransactional', '/api/transactional', 'API reference', 'Send a transactional email'),
    ('ApiOtp', '/api/otp', 'API reference', 'Send an OTP'),
    ('ApiGetEmail', '/api/get-an-email', 'API reference', 'Get an email'),
    ('ApiContacts', '/api/contacts', 'API reference', 'Contacts'),
    ('ApiAudiences', '/api/audiences', 'API reference', 'Audiences'),
    ('ApiListHealth', '/api/list-health', 'API reference', 'List health'),
    ('ApiTemplates', '/api/templates', 'API reference', 'Templates'),
    ('ApiForms', '/api/forms', 'API reference', 'Forms & submissions'),
    ('ApiFormsEmbed', '/api/forms-embed', 'API reference', 'Forms embed (public)'),
    ('SdkNode', '/sdks/node', 'SDKs', 'Node.js'),
    ('SdkGo', '/sdks/go', 'SDKs', 'Go'),
    ('SdkPython', '/sdks/python', 'SDKs', 'Python'),
    ('SdkPhp', '/sdks/php', 'SDKs', 'PHP'),
    ('SdkNest', '/sdks/nestjs', 'SDKs', 'NestJS'),
    ('SdkAngular', '/sdks/angular', 'SDKs', 'Angular'),
]
ROUTE = {b: p for b, p, _, _ in PAGES}
ROUTE.update({'Search': '#search', 'MobileMenu': '#menu', 'Mobile': '/quickstart'})

VOID = {'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'}
NO_WS = {'table', 'thead', 'tbody', 'tfoot', 'tr', 'colgroup', 'select', 'svg', 'g', 'defs', 'linearGradient', 'radialGradient'}
ATTR = {'class': 'className', 'for': 'htmlFor', 'tabindex': 'tabIndex', 'colspan': 'colSpan', 'rowspan': 'rowSpan',
        'readonly': 'readOnly', 'maxlength': 'maxLength', 'autocomplete': 'autoComplete', 'spellcheck': 'spellCheck',
        'viewbox': 'viewBox', 'crossorigin': 'crossOrigin', 'srcset': 'srcSet', 'value': 'defaultValue', 'checked': 'defaultChecked'}


class Node:
    def __init__(self, tag, attrs, parent=None):
        self.tag, self.attrs, self.parent, self.kids = tag, dict(attrs), parent, []

    def cls(self):
        return (self.attrs.get('class') or '').split()

    def text(self):
        return ''.join(k if isinstance(k, str) else k.text() for k in self.kids)

    def walk(self):
        yield self
        for k in self.kids:
            if isinstance(k, Node):
                yield from k.walk()


class P(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.root = Node('#root', {})
        self.cur = self.root

    def handle_starttag(self, tag, attrs):
        tag = {'lineargradient': 'linearGradient', 'radialgradient': 'radialGradient', 'clippath': 'clipPath'}.get(tag, tag)
        n = Node(tag, attrs, self.cur)
        self.cur.kids.append(n)
        if tag not in VOID:
            self.cur = n

    def handle_startendtag(self, tag, attrs):
        tag = {'lineargradient': 'linearGradient', 'radialgradient': 'radialGradient', 'clippath': 'clipPath'}.get(tag, tag)
        self.cur.kids.append(Node(tag, attrs, self.cur))

    def handle_endtag(self, tag):
        tag = {'lineargradient': 'linearGradient', 'radialgradient': 'radialGradient', 'clippath': 'clipPath'}.get(tag, tag)
        n = self.cur
        while n is not self.root and n.tag != tag:
            n = n.parent
        if n is not self.root:
            self.cur = n.parent

    def handle_data(self, d):
        self.cur.kids.append(d)


def parse(s):
    p = P()
    p.feed(s)
    return p.root


def camel(prop):
    prop = prop.strip()
    if prop.startswith('--'):
        return prop
    if prop.startswith('-'):
        prop = prop[1:]
        parts = prop.split('-')
        return parts[0].capitalize() + ''.join(x.capitalize() for x in parts[1:])
    parts = prop.split('-')
    return parts[0] + ''.join(x.capitalize() for x in parts[1:])


def style_obj(s):
    out, depth, buf = [], 0, ''
    for ch in s:
        if ch == '(':
            depth += 1
        elif ch == ')':
            depth -= 1
        if ch == ';' and depth == 0:
            out.append(buf)
            buf = ''
        else:
            buf += ch
    out.append(buf)
    d = {}
    for decl in out:
        if ':' not in decl:
            continue
        k, v = decl.split(':', 1)
        d[camel(k)] = v.strip()
    return '{' + ', '.join(f'{json.dumps(k) if k.startswith("--") else k}: {json.dumps(v)}' for k, v in d.items()) + '}'


def attr_name(a):
    if a.startswith(('aria-', 'data-')):
        return a
    if a in ATTR:
        return ATTR[a]
    if '-' in a:
        return camel(a)
    if ':' in a:  # xlink:href
        return a.split(':')[0] + a.split(':')[1].capitalize()
    return a


def href_of(v):
    m = re.match(r'^([A-Za-z]+)\.dc\.html(#.*)?$', v)
    if m:
        return ROUTE.get(m.group(1), '/') + (m.group(2) or '')
    return v


def js(s):
    return json.dumps(s, ensure_ascii=False)


class Emitter:
    def __init__(self, board):
        self.board = board
        self.tabcards = 0
        self.uses = set()
        self.tabinfo = []
        self.toc, self.toc_done = [], False

    def attrs(self, n, skip=()):
        parts = []
        for k, v in n.attrs.items():
            if k in skip:
                continue
            name = attr_name(k)
            if v is None:
                parts.append(name)
            elif k == 'style':
                parts.append(f'style={{{style_obj(v)}}}')
            elif k == 'href':
                parts.append(f'href={js(href_of(v))}')
            else:
                parts.append(f'{name}={js(v)}')
        return (' ' + ' '.join(parts)) if parts else ''

    def text(self, t, n, pre):
        if pre:
            return '{' + js(t) + '}' if t else ''
        if not t.strip():
            if n.tag in NO_WS or n.tag == '#root':
                return ''
            return '{" "}'
        t = re.sub(r'\s+', ' ', t)
        if t != t.strip() or re.search(r'[{}<>]', t):
            return '{' + js(t) + '}'
        return t.replace('&', '&amp;')

    def kids(self, n, pre=False):
        return ''.join(self.emit(k, n, pre) if isinstance(k, Node) else self.text(k, n, pre) for k in n.kids)

    def is_tabbar(self, n):
        tabs = [k for k in n.kids if isinstance(k, Node) and 'tab' in k.cls()]
        return len(tabs) >= 2

    def emit(self, n, parent, pre=False):
        t = n.tag
        if t in ('script', 'style', 'helmet', 'link', 'meta'):
            return ''
        if t == 'dc-import':
            name = n.attrs.get('name')
            if name == 'Header':
                self.uses.add('Header')
                return f'<Header section={js(n.attrs.get("section", "guides"))} />'
            if name == 'Sidebar':
                self.uses.add('Sidebar')
                return f'<Sidebar active={js(n.attrs.get("active", ""))} />'
            raise SystemExit(f'unknown import {name}')
        cls = n.cls()
        # A card whose tab bar has 2+ tabs becomes a TabCard.
        if t == 'div' and not getattr(n, '_tc', False):
            bar = next((d for d in n.walk() if d is not n and d.tag == 'div' and self.is_tabbar(d)), None)
            pres = [d for d in n.walk() if d.tag == 'pre']
            if bar is not None and len(pres) == 1 and not any(
                    d is not n and d.tag == 'div' and bar in list(d.walk()) and pres[0] in list(d.walk()) for d in n.walk()):
                key = f'{self.board}#{self.tabcards}'
                self.tabcards += 1
                labels = [re.sub(r'\s+', ' ', k.text()).strip() for k in bar.kids if isinstance(k, Node) and 'tab' in k.cls()]
                on = next((i for i, k in enumerate([k for k in bar.kids if isinstance(k, Node) and 'tab' in k.cls()]) if 'on' in k.cls()), 0)
                self.tabinfo.append({'key': key, 'labels': labels, 'on': on, 'code': html.unescape(pres[0].text())})
                n._tc = True
                bar._bar = True
                self.uses.add('TabCard')
                return f'<TabCard k={js(key)} labels={{{js(labels)}}} initial={{{on}}}>' + self.emit(n, parent, pre) + '</TabCard>'
        if 'tab' in cls and getattr(parent, '_bar', False):
            idx = [k for k in parent.kids if isinstance(k, Node) and 'tab' in k.cls()].index(n)
            self.uses.add('Tab')
            return f'<Tab i={{{idx}}}{self.attrs(n, skip=("class",))}>' + self.kids(n) + '</Tab>'
        if t == 'pre' and self.tabinfo and getattr(self, '_in_tc', None) is None:
            pass
        if t == 'pre':
            anc, tc = n.parent, False
            while anc is not None:
                if getattr(anc, '_tc', False):
                    tc = True
                    break
                anc = anc.parent
            if tc:
                self.uses.add('TabBody')
                return f'<pre{self.attrs(n)}><TabBody>{self.kids(n, True)}</TabBody></pre>'
            return f'<pre{self.attrs(n)}>{self.kids(n, True)}</pre>'
        if t == 'span' and n.text().strip() == 'Copy' and not [k for k in n.kids if isinstance(k, Node)]:
            self.uses.add('Copy')
            return f'<Copy{self.attrs(n)}>Copy</Copy>'
        if t == 'a' and 'toc-a' in cls:
            self.uses.add('TocA')
            return f'<TocA{self.attrs(n)}>' + self.kids(n) + '</TocA>'
        if t == 'p' and 'lead' in cls and self.toc and not self.toc_done:
            self.toc_done = True
            self.uses.add('MobileToc')
            return f'<p{self.attrs(n)}>{self.kids(n)}</p><MobileToc items={{{js(self.toc)}}} />'
        if t == 'header':
            n.attrs['class'] = ' '.join(cls + ['hdr-desk'])
            self.uses.add('MobileHeader')
            return f'<header{self.attrs(n)}>{self.kids(n)}</header><div className="hdr-mob-wrap"><MobileHeader /></div>'
        a = self.attrs(n)
        if t in VOID:
            return f'<{t}{a} />'
        inner = self.kids(n, pre or t == 'pre')
        if not inner and t in ('path', 'circle', 'rect', 'line', 'polyline', 'polygon', 'ellipse', 'stop', 'use'):
            return f'<{t}{a} />'
        return f'<{t}{a}>{inner}</{t}>'


def scope_css(css, sc):
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    out, i = [], 0
    while i < len(css):
        j = css.find('{', i)
        if j < 0:
            break
        sel = css[i:j].strip()
        if sel.startswith('@media') or sel.startswith('@supports'):
            depth, k = 1, j + 1
            while depth:
                depth += {'{': 1, '}': -1}.get(css[k], 0)
                k += 1
            out.append(sel + '{' + scope_css(css[j + 1:k - 1], sc) + '}')
            i = k
            continue
        k = css.find('}', j)
        body = css[j + 1:k]
        i = k + 1
        if sel.startswith('@'):
            out.append(sel + '{' + body + '}')
            continue
        sels = []
        for s in sel.split(','):
            s = s.strip()
            if s in ('body', 'html'):
                continue
            sels.append(f'{sc} {s}')
        if sels:
            out.append(','.join(sels) + '{' + body + '}')
    return '\n'.join(out)


routes, search, tabs_all = [], [], []
for board, path, group, title in PAGES:
    s = (SRC / f'{board}.dc.html').read_text()
    css = '\n'.join(re.findall(r'<style>(.*?)</style>', s, re.S))
    body = s[s.index('</helmet>') + len('</helmet>'):s.index('</x-dc>')]
    root = parse(body)
    em = Emitter(board)
    em.toc = [[n.attrs['href'][1:], re.sub(r'\s+', ' ', n.text()).strip()] for n in root.walk() if n.tag == 'a' and 'toc-a' in n.cls()]
    jsx = em.kids(root)
    sc = f'.pg-{board}'
    (OUT / f'{board}.css').write_text(scope_css(css, sc) + '\n')
    imp = sorted(em.uses)
    comp_imp = ''
    if imp:
        comp_imp = 'import { ' + ', '.join(imp) + ' } from "../../components"\n'
    (OUT / f'{board}.tsx').write_text(
        f'// Generated from the docs canvas board {board}.dc.html by convert.py. Edit the canvas, then regenerate.\n'
        f'{comp_imp}import "./{board}.css"\n\n'
        f'export default function {board}() {{\n  return (\n    <div className="pg-{board}">{jsx}</div>\n  )\n}}\n')
    routes.append({'board': board, 'path': path, 'group': group, 'title': title})
    tabs_all += em.tabinfo
    # search index: page + its h2/section headings
    lead = next((n for n in root.walk() if 'lead' in n.cls()), None) or next((n for n in root.walk() if n.tag == 'p' and len(n.text().strip()) > 60 and n.parent and n.parent.tag in ('main', 'div', 'section')), None)
    search.append({'title': title, 'path': path, 'group': group, 'kind': 'page',
                   'text': re.sub(r'\s+', ' ', lead.text()).strip() if lead else ''})
    for n in root.walk():
        if n.tag in ('h2',) and n.attrs.get('id') is not None or (n.tag == 'section' and n.attrs.get('id')):
            hid = n.attrs.get('id')
            h = n if n.tag == 'h2' else next((d for d in n.walk() if d.tag == 'h2'), None)
            if not h:
                continue
            ep = next((d for d in n.walk() if 'ep' in d.cls()), None) if n.tag == 'section' else None
            entry = {'title': re.sub(r'\s+', ' ', h.text()).strip(), 'path': f'{path}#{hid}', 'group': group, 'kind': 'section', 'page': title}
            if ep is not None:
                m = next((d for d in ep.walk() if 'm' in d.cls()), None)
                entry['method'] = m.text().strip() if m else ''
                entry['text'] = re.sub(r'https://api\.metigan\.io', '', ep.text().replace(entry['method'], '', 1)).strip()
            search.append(entry)

(APP / 'src/routes.gen.ts').write_text(
    '// Generated by convert.py.\n' + ''.join(f'import {r["board"]} from "./pages/gen/{r["board"]}"\n' for r in routes) +
    '\nexport const ROUTES = [\n' + ''.join(
        f'  {{ path: {js(r["path"])}, group: {js(r["group"])}, title: {js(r["title"])}, Page: {r["board"]} }},\n' for r in routes) + ']\n')
(APP / 'src/search.gen.ts').write_text('// Generated by convert.py.\nexport type Entry = { title: string; path: string; group: string; kind: "page" | "section"; page?: string; method?: string; text?: string }\n\nexport const INDEX: Entry[] = ' + json.dumps(search, ensure_ascii=False, indent=1) + '\n')
if len(sys.argv) > 3:
    Path(sys.argv[3]).write_text(json.dumps(tabs_all, indent=1, ensure_ascii=False))
print(len(routes), 'pages,', len(tabs_all), 'tab cards')
