/**
 * The thoughts corner: short markdown notes in src/thoughts. Each one needs a
 * title, a date and a one-line summary in its frontmatter. `draft: true` keeps
 * a note out of the build entirely (no page, no listing, no sitemap entry), so
 * nothing goes public until it is flipped off on purpose.
 */
import type { MarkdownInstance } from "astro";

export interface ThoughtMeta {
    title: string;
    date: string;
    summary: string;
    draft?: boolean;
    /** Slugs of notes this one points at, besides any link to /thoughts/slug in its text. */
    links?: string[];
}

export interface Thought {
    slug: string;
    meta: ThoughtMeta;
    /** The start of the note in plain text, for its tile on the list. */
    excerpt: string;
    /** Slugs this note links to (frontmatter, and markdown links to /thoughts/slug), as written. */
    links: string[];
    Content: MarkdownInstance<ThoughtMeta>["Content"];
}

/** Plain text from the first words of a note: markup dropped, cut at a word. */
function excerpt(raw: string, max = 170): string {
    const text = raw
        .replace(/^---[\s\S]*?---/, "")
        .replace(/```[\s\S]*?```/g, " ")
        .replace(/\[\[([^\]|]+?)\|([^\]]+?)\]\]/g, "$2")
        .replace(/\[\[([^\]]+?)\]\]/g, (_, w) => w.replace(/-/g, " "))
        .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/[#>*_`~-]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    if (text.length <= max) return text;
    return text.slice(0, max).replace(/\s+\S*$/, "") + "…";
}

const files = import.meta.glob<MarkdownInstance<ThoughtMeta>>("../thoughts/*.md", { eager: true });

export const thoughts: Thought[] = Object.entries(files)
    .map(([path, mod]) => ({
        slug: path.split("/").pop()!.replace(/\.md$/, ""),
        meta: mod.frontmatter,
        Content: mod.Content,
        excerpt: excerpt(mod.rawContent()),
        links: [
            ...(mod.frontmatter.links ?? []),
            ...[...mod.rawContent().matchAll(/\]\(\/thoughts\/([a-z0-9-]+)\)/g)].map((m) => m[1]),
        ],
    }))
    .filter((t) => !t.meta.draft || process.env.SHOW_DRAFTS === "1")
    .sort((a, b) => b.meta.date.localeCompare(a.meta.date));
