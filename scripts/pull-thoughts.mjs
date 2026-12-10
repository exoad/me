// Copies publishable notes from a source folder into src/thoughts/.
// Usage: npm run thoughts -- <folder>   (or THOUGHTS_SRC=<folder>)
import { readdirSync, readFileSync, writeFileSync, rmSync, mkdirSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";

const src = resolve(process.argv[2] ?? process.env.THOUGHTS_SRC ?? "");
const dest = resolve("src/thoughts");
if (!process.argv[2] && !process.env.THOUGHTS_SRC) { console.error("Give a source folder: npm run thoughts -- <folder>"); process.exit(1); }
if (!existsSync(src)) { console.error(`No such folder: ${src}`); process.exit(1); }
mkdirSync(dest, { recursive: true });

function front(text) {
    const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!m) return null;
    const out = {};
    for (const line of m[1].split(/\r?\n/)) {
        const k = line.match(/^(\w+):\s*(.*)$/);
        if (k) out[k[1]] = k[2].replace(/^["']|["']$/g, "");
    }
    return out;
}

const keep = new Set();
for (const f of readdirSync(src).filter((n) => n.endsWith(".md"))) {
    const text = readFileSync(join(src, f), "utf8");
    const fm = front(text);
    if (!fm || !fm.title || !fm.date || !fm.summary) { console.log(`skip ${f}: needs title, date and summary`); continue; }
    if (fm.draft === "true") { console.log(`skip ${f}: draft`); continue; }
    writeFileSync(join(dest, f), text);
    keep.add(f);
    console.log(`pull ${f}`);
}
for (const f of readdirSync(dest).filter((n) => n.endsWith(".md"))) {
    if (!keep.has(f)) { rmSync(join(dest, f)); console.log(`drop ${f}`); }
}
