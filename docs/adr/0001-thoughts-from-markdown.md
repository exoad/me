# 0001 Thoughts are markdown files pulled in at build time

Date: 2026-12-10. Decided by: Jack.

## Context
The thoughts corner needs a way to add notes without touching code. The site is static (Astro on Cloudflare Pages), and the notes are written elsewhere.

## Decision
Each note is a markdown file in `src/thoughts/` with title, date and summary frontmatter. `scripts/pull-thoughts.mjs` copies publishable notes from a source folder. Pages are generated at build time; nothing is fetched at runtime.

## Alternatives considered
- Fetch from a live source on each request: needs a server, and publishes whatever is there.
- A CMS: more moving parts than a handful of notes needs.
- A graph view built from note links: tried and dropped; a plain list matches the photos page.

## Consequences
Publishing is deliberate: pull, review the diff, commit, push. Drafts never reach the build. Raw notes (transcripts, personal material) are never pulled unless the file carries the frontmatter.
