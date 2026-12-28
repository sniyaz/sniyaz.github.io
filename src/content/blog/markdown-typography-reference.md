---
title: "Markdown & typography reference"
description: "A living test page showcasing headings, syntax highlighting, tables, blockquotes, and interactive table of contents behavior."
pubDate: 2026-10-02
tags: ["engineering", "markdown", "guide"]
---

This reference post demonstrates every typographic element styled in the blog. Use it as a visual sanity check whenever you tweak tokens in `src/styles/global.css`.

## Inline formatting and links

Standard prose supports **strong emphasis**, *italic nuance*, `inline code snippets`, and clean [underlined links](/blog/writing) with subtle accent underlines that brighten on hover.

### Blockquotes

> Good software is quiet. It does its job cleanly, respects your attention, and gets out of the way.

## Syntax highlighting

Every fenced code block is highlighted at build time with Shiki and enhanced with a language header and one-click copy button.

### TypeScript example

```ts
interface ReadingStats {
  words: number;
  minutes: number;
}

export function estimateReadingTime(markdown: string, wpm = 220): ReadingStats {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return {
    words,
    minutes: Math.max(1, Math.round(words / wpm)),
  };
}
```

### Python example

```python
from pathlib import Path

def list_posts(blog_dir: Path) -> list[str]:
    return sorted(p.stem for p in blog_dir.glob("*.md"))
```

### Shell commands

```bash
npm run dev     # Start local server + Studio file saving
npm run build   # Generate static site into dist/
npm run preview # Preview the production build locally
```

## Structured tables

| Feature | Where it lives | How it works |
| --- | --- | --- |
| Site config | `src/site.config.ts` | Name, bio, nav, and social links |
| Blog posts | `src/content/blog/*.md` | Astro Content Collections with Zod schema |
| Command search | `/search.json` | Static build-time JSON index for `⌘K` |
| RSS feed | `/rss.xml` | Auto-generated via `@astrojs/rss` |
| Draft Studio | `/studio` | Split-pane Markdown editor with live preview |

## Lists and nesting

- Keep dependencies small and understandable.
- Prefer semantic HTML before reaching for client JavaScript:
  - Native `<details>` for mobile table of contents.
  - Native `<time>` elements with ISO `datetime` attributes.
  - Accessible focus outlines and keyboard shortcuts.
