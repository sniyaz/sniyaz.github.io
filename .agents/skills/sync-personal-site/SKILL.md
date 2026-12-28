---
name: sync-personal-site
description: >-
  ALWAYS use this skill before committing or pushing changes in this blog
  repository. Fetches the latest intro text and CV/profile links from Sherdil
  Niyaz's personal Weebly site (https://sniyaz.weebly.com/ and
  https://sniyaz.weebly.com/cv.html), updates src/pages/about.astro and
  src/site.config.ts if anything changed, and explicitly notifies the user that
  the latest state was grabbed from sniyaz.weebly.com.
---

# Sync Personal Site Before Pushing

Whenever you are about to push changes to this repository (or when the user asks to sync/update their About page or links), **always** pull the latest state from Sherdil's personal Weebly website first so the blog stays in sync.

## Steps

1. **Fetch the latest state** from `https://sniyaz.weebly.com/` and `https://sniyaz.weebly.com/cv.html` using the helper script:
   ```bash
   python3 .agents/skills/sync-personal-site/scripts/fetch_weebly_state.py
   ```
2. **Compare against local files**:
   - Check the extracted intro paragraphs against the block between `<!-- SYNC:ABOUT_INTRO_START -->` and `<!-- SYNC:ABOUT_INTRO_END -->` in `src/pages/about.astro`.
   - Check the extracted `cv_url`, `github_url`, and `linkedin_url` against `SITE.socials` in `src/site.config.ts` (keeping the labels `Personal Website`, `CV`, `GitHub`, and `LinkedIn`).
3. **Apply updates if anything changed**:
   - Update `src/pages/about.astro` (keeping each `<p>` with inline `<a>` links on a single line—or with explicit `{' '}` spaces—so Astro JSX never collapses whitespace around links, preserving `target="_blank" rel="noreferrer"`, and keeping the `SYNC:ABOUT_INTRO_*` markers) and/or `src/site.config.ts`.
   - Run `npx tsc --noEmit && npm run build` to verify the build succeeds before committing and pushing.
4. **Always notify the user**:
   - Explicitly tell the user that you grabbed the latest state from `https://sniyaz.weebly.com/` (and `/cv.html`), and briefly state whether anything changed (or confirm everything was already up to date).
   - If fetching `sniyaz.weebly.com` fails (e.g., offline or network error), warn the user clearly before pushing.
