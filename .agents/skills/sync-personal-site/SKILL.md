---
name: sync-personal-site
description: >-
  ALWAYS use this skill before committing or pushing changes in this blog
  repository. Fetches the latest CV and profile links from Sherdil Niyaz's
  personal Weebly site (https://sniyaz.weebly.com/cv.html), updates
  src/site.config.ts if anything changed, and explicitly notifies the user that
  the latest state was grabbed from sniyaz.weebly.com. Does NOT modify
  src/pages/about.astro.
---

# Sync Personal Site Links Before Pushing

Whenever you are about to push changes to this repository (or when the user asks to sync their links), **always** pull the latest CV and profile links from Sherdil's personal Weebly website first so the blog footer and Elsewhere links stay in sync.

## Steps

1. **Fetch the latest links** from `https://sniyaz.weebly.com/cv.html` using the helper script:
   ```bash
   python3 .agents/skills/sync-personal-site/scripts/fetch_weebly_state.py
   ```
2. **Compare against local config**:
   - Check the extracted `cv_url`, `github_url`, and `linkedin_url` against `SITE.socials` in `src/site.config.ts` (keeping the labels `Personal Website`, `CV`, `GitHub`, and `LinkedIn`).
   - Do **not** pull or overwrite bio text in `src/pages/about.astro`.
3. **Apply updates if anything changed**:
   - Update `SITE.socials` in `src/site.config.ts`.
   - Run `npx tsc --noEmit && npm run build` to verify the build succeeds before committing and pushing.
4. **Always notify the user**:
   - Explicitly tell the user that you grabbed the latest state from `https://sniyaz.weebly.com/cv.html`, and briefly state whether any links changed (or confirm everything was already up to date).
   - If fetching fails (e.g., offline or network error), warn the user clearly before pushing.
