---
title: "Notes on fast, tactile interfaces"
description: "Small engineering habits (zero-layout-shift themes, crisp transitions, and keyboard-first shortcuts) that make web apps feel instantaneous."
pubDate: 2026-11-14
tags: ["design", "engineering", "css"]
featured: true
---

Speed is not only a benchmark number; it is a *feeling*. Two websites can load in the exact same 120 milliseconds and yet one feels brittle while the other feels calm and immediate.

Here are a few small techniques I keep returning to when building interfaces for the web.

## Eliminate theme flicker before first paint

If your site supports light and dark themes, never wait for a client-side framework to hydrate before reading `localStorage`. A tiny synchronous inline script in `<head>` prevents any white flash on reload:

```js
(function () {
  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  document.documentElement.setAttribute('data-theme', stored || (prefersDark ? 'dark' : 'light'));
})();
```

Because this executes before the browser paints the body, the very first frame uses the exact right palette, including dual-theme syntax-highlighted code blocks.

## Dual-theme syntax highlighting without JS

Rather than swapping stylesheets or re-highlighting code on the client when a reader toggles dark mode, let the build step emit CSS custom properties for both themes:

```css
.astro-code,
.astro-code span {
  color: var(--shiki-light) !important;
  background-color: transparent !important;
}

:root[data-theme='dark'] .astro-code,
:root[data-theme='dark'] .astro-code span {
  color: var(--shiki-dark) !important;
}
```

Switching themes becomes a single attribute flip on `<html>`. Zero re-renders, zero layout shift.

## Keyboard-first navigation

A good shortcut should feel obvious once you discover it and invisible until you need it. On this blog, try pressing `⌘K` (or `/` anywhere outside an input) to open the command palette.

### Keep transitions short and purposeful

| Interaction | Ideal duration | Notes |
| --- | --- | --- |
| Hover states & borders | `120–150ms` | Crisp response without lag |
| Modal entrance | `140–180ms` | Subtle `6px` vertical ease-out |
| Scroll progress hairline | `60ms linear` | Tracks thumb smoothly without rubber-banding |

When animations stay under 200ms and only touch cheap properties (`opacity`, `transform`, `color`), the interface feels grounded and reliable on every device.
