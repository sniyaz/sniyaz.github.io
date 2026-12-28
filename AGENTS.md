# Repository Agent Rules

## Always Sync Personal Website Before Pushing

Before committing or pushing changes to GitHub in this repository, **ALWAYS** load and follow the workspace skill at `.agents/skills/sync-personal-site/SKILL.md`:

1. Fetch the latest intro and CV/profile links from `https://sniyaz.weebly.com/` and `https://sniyaz.weebly.com/cv.html`.
2. Update `src/pages/about.astro` and `src/site.config.ts` if the live site has changed.
3. Explicitly notify the user in your response that you grabbed the latest state from `https://sniyaz.weebly.com/` (and note whether anything changed or was already up to date).
