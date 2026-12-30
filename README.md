# [zachwill.com](https://zachwill.com)

Custom static site generator built with Bun.

## Quick Start

Use Bun 1.4.5 (also pinned in CI) on macOS or Linux.

```bash
# Install dependencies
bun install

# Development with watch rebuilds and browser reload
bun run dev       # → http://localhost:8000

# Build for production
bun run build     # → outputs to dist/
```

## Web Awesome

Web Awesome Free loads from the public CDN pinned in `src/site.config.ts`.
No kit or local package is required. The layout loads the default theme, CSS
utilities, and native styles before the site's custom styles. Icons load from
the public Font Awesome CDN.

`src/templates/Layout.tsx` uses `webawesome.loader.js`: React generates static HTML,
not Lit declarative-shadow-root SSR. The loader discovers components and removes
`wa-cloak` (with its built-in two-second fallback). Initial post scrolling waits for
`wa-discovery-complete`, rather than assuming the components load within 200 ms.
System dark mode is applied before the components load and follows OS changes.

Only the Datastar demos load `src/assets/datastar.js`. Keep the version pinned
until their attributes and the custom action in `monkey.js` are migrated together.

Keep `wa-palette-zach` and `wa-theme-zach` in `src/assets/theme.css`; their palette,
typography, and spacing are intentional. The theme retains the beta-era heading
utility scale (one step larger than body text). Callout copy stays in normal inline
flow; 3.14's alignment utilities now create flex containers.
`src/assets/content.css` preserves the previous native blockquote, list-marker,
and code-block styling. Keep the custom
cascade-layer order aligned with Web Awesome's `styles/layers.css` when upgrading.

## Content Structure

```
content/
├── posts/        # Blog posts: YYYY-MM-DD-slug.md
├── drafts/       # Unpublished drafts
└── pages/        # Static pages: page-name.md or custom TSX pages
```

## Writing Posts

Create `content/posts/2025-01-01-my-post.md`:

```markdown
---
title: My Great Post
permalink: /custom-url/    # Optional; defaults to /my-post/
---

Your content here...
```

Bun renders Markdown, including raw HTML, but does not syntax-highlight code blocks. Web Awesome callouts work directly in posts:

```html
<wa-callout variant="brand" appearance="outlined">
  <wa-icon slot="icon" name="font"></wa-icon>
  No bells and whistles on this <strong>outlined</strong> callout
</wa-callout>
```

## Custom Pages

Use `.tsx` pages in `content/pages/` for bespoke layouts and Web Awesome components. Export `config` with a `title` and `permalink`, and a `Main` component. `Main` receives `posts` if it needs them; an optional `MainFooter` renders in the layout's footer slot.
