---
title: "Building a quiet corner of the internet"
description: "Why owning a small, fast personal blog in plain Markdown still beats renting space on noisy feeds."
pubDate: 2026-12-20
tags: ["writing", "craft", "indie-web"]
featured: true
---

Most of the web today feels loud. Every article competes with pop-up modals, autoplay videos, newsletter gates, and algorithmic sidebars designed to pull your attention away from the sentence you were just reading.

A personal blog is an antidote to that noise. When you control the HTML, CSS, and the plain text files behind it, you get to decide what matters: **clarity, speed, and permanence**.

## Why plain Markdown files?

When your writing lives in a folder of `.md` files inside a Git repository, you gain a few quiet superpowers:

- **Zero lock-in.** Plain text from 1995 still opens cleanly today; plain text from 2026 will open cleanly in 2056.
- **Offline-first workflow.** Draft on a plane, edit in your favorite editor, or use the built-in [Draft Studio](/blog/studio) with live preview.
- **Instant builds.** Static HTML has no database cold starts and no runtime surprises.

## Designing for calm reading

Good minimalist typography is mostly about restraint. Pick a comfortable measure—roughly 60 to 70 characters per line—give paragraphs room to breathe, and let hierarchy come from subtle weight and contrast shifts rather than heavy decoration.

> The best reading interface disappears the moment you start the second paragraph.

### Small details that earn their keep

Even in a minimal blog, a few focused features genuinely improve the reading experience without cluttering the page:

1. **A subtle reading progress hairline** anchored beneath the header so you always have a gentle sense of length.
2. **An interactive table of contents** that tracks where you are in longer essays without blocking the text.
3. **Instant keyboard search (`⌘K`)** so returning readers can jump straight to a note in two keystrokes.

## Publishing your first post

To add your own writing here, create a new `.md` file inside `src/content/blog/` with a short frontmatter header:

```markdown
---
title: "My first note"
description: "A one-sentence summary of the post."
pubDate: 2026-12-27
tags: ["notes"]
---

Write your post in standard Markdown here.
```

Or open [/studio](/blog/studio) while running `npm run dev` to compose with a live side-by-side preview and save directly into `src/content/blog/`.
