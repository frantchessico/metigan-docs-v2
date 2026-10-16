# metigan-docs-v2

The Metigan documentation site (docs.metigan.io), built with React and Vite from the design canvas.

## How the pages are made

Every page under `src/pages/gen` is generated from a canvas board in `design/canvas`. The boards are copies of the
claude.ai design canvas, and `scripts/convert.py` turns each one into a TSX component plus its scoped CSS. The same
script also writes the route table (`src/routes.gen.ts`) and the search index (`src/search.gen.ts`).

To change a page:

1. Change the board in the canvas.
2. Copy the board into `design/canvas`.
3. Run `npm run gen`.

Don't edit the generated files by hand.

## What is written by hand

- `src/components`: the Header, Sidebar, MobileHeader and MobileMenu, plus code tabs, Copy, the "On this page"
  scroll-spy and the ⌘K search.
- `src/snippets.ts`: the code behind tabs that a board shows but doesn't spell out, such as the Go, Python and PHP
  versions of a Node example. Each snippet is checked against the real SDKs and the Go API.
- `src/nav.ts`: the sidebar groups.
- `vercel.json`: redirects from the old docs URLs (`/docs/...`) and the SPA rewrite.

## Commands

```sh
npm install
npm run dev      # local server
npm run gen      # regenerate pages from design/canvas
npm run build    # type-check and build to dist/
```

The site deploys to Vercel. It is never deployed to Easypanel.
