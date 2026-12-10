# Thoughts

Notes live as markdown in `src/thoughts/`, one file each. The file name is the URL: `src/thoughts/the-fence.md` is `/thoughts/the-fence`.

```
---
title: "The fence"
date: "2026-12-10"
summary: "One line, shown under the title on the list."
draft: false
---

Plain markdown. Link to another note with [text](/thoughts/other-slug).
```

- `draft: true` (or leaving it out of a pull) keeps a note out of the build: no page, no listing, no sitemap entry.
- With no published notes the page says "No thoughts" and the home page does not link to it. The link appears by itself once one is published.

## Pulling from a folder

Write wherever you like (a vault folder, say), then:

```
npm run thoughts -- <folder>        # or set THOUGHTS_SRC
```

This copies every `.md` in that folder that has a title, a date and a summary and is not `draft: true` into `src/thoughts/`, and drops notes from `src/thoughts/` that no longer exist there. It never publishes anything on its own; commit and push to deploy.
