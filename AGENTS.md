# Repository Agent Rules

## Always Sync Personal Website Links Before Pushing

Before committing or pushing changes to GitHub in this repository, **ALWAYS** load and follow the workspace skill at `.agents/skills/sync-personal-site/SKILL.md`:

1. Fetch the latest CV and profile links from `https://sniyaz.weebly.com/cv.html`.
2. Update `SITE.socials` in `src/site.config.ts` if any links changed (do **not** overwrite `src/pages/about.astro`).
3. Explicitly notify the user in your response that you grabbed the latest state from `https://sniyaz.weebly.com/cv.html` (and note whether anything changed or was already up to date).

## Writing Style

- **No em dashes (`—`)**: Never use em dashes in copy, posts, or UI text. Use colons (`:`) instead (or parentheses/commas where a colon doesn't fit).
