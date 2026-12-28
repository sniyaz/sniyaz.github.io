# Sherdil Niyaz: Personal Blog

A clean, fast personal blog built with **Astro** and local **Markdown** files.

## Features

- **Crisp minimalist typography**: self-hosted variable Inter & JetBrains Mono, calm reading width (`~65ch`), hairline dividers.
- **Dark & light mode**: instant, flicker-free theme toggle synced with `localStorage` and `prefers-color-scheme`.
- **Reading progress bar**: subtle hairline indicator on article pages.
- **Interactive Table of Contents**: sticky desktop sidebar with active-section tracking + collapsible mobile ToC.
- **Syntax highlighting + Copy button**: build-time Shiki dual-theme highlighting (`github-light` / `github-dark-dimmed`) with language labels and copy buttons.
- **Search, tag filtering & RSS**: global `⌘K` / `/` command palette search, URL-synced tag filters on the homepage, and `/rss.xml`.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:4321/`.

## Deployment

Pushing to `main` automatically builds and deploys the site to GitHub Pages at **https://sniyaz.github.io/** via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

## Personalizing

1. Edit [`src/site.config.ts`](src/site.config.ts) to set your name, title, bio, and links.
2. Update `site` in [`astro.config.mjs`](astro.config.mjs) if your domain changes.
3. Add or edit Markdown posts in `src/content/blog/`.

## Commands

| Command | Action |
| --- | --- |
| `npm run dev` | Start local dev server |
| `npm run build` | Build production static site to `dist/` |
| `npm run preview` | Preview the built site locally |
