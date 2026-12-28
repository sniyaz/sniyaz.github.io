# Fieldnotes — Crisp Minimalist Astro Blog

A clean, fast personal blog built with **Astro** and local **Markdown** files.

## Features

- **Crisp minimalist typography** — self-hosted variable Inter & JetBrains Mono, calm reading width (`~65ch`), hairline dividers.
- **Dark & light mode** — instant, flicker-free theme toggle synced with `localStorage` and `prefers-color-scheme`.
- **Reading progress bar** — subtle hairline indicator on article pages.
- **Interactive Table of Contents** — sticky desktop sidebar with active-section tracking + collapsible mobile ToC.
- **Syntax highlighting + Copy button** — build-time Shiki dual-theme highlighting (`github-light` / `github-dark-dimmed`) with language labels and copy buttons.
- **Search, tag filtering & RSS** — global `⌘K` / `/` command palette search, URL-synced tag filters on `/writing`, and `/rss.xml`.
- **Local Draft Studio (`/studio`)** — split-pane Markdown writer with live preview, frontmatter builder, `.md` export, and direct save to `src/content/blog/` during `npm run dev`.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:4321/blog/`.

## Deployment

Pushing to `main` automatically builds and deploys the site to GitHub Pages at **https://sniyaz.github.io/blog/** via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

## Personalizing

1. Edit [`src/site.config.ts`](src/site.config.ts) to set your name, title, bio, email, and social links.
2. Update `site` in [`astro.config.mjs`](astro.config.mjs) with your production domain (used for RSS links).
3. Add or edit Markdown posts in `src/content/blog/`, or write directly inside `/studio`.

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Start local dev server (enables direct saving in `/studio`) |
| `npm run build` | Build production static site to `dist/` |
| `npm run preview` | Preview the built site locally |
