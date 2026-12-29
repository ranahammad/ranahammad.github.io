// Builds artifact/index.html, the shareable single-page edition of this library.
//   node build.mjs          write index.html
//   node build.mjs --check  exit 1 if index.html is out of date with the Markdown
// New chapters, templates and resources are picked up automatically.
// Output is deterministic: no build time or commit id is written into the page.
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { basename, dirname, join, posix, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { Marked } from "marked";

const here = dirname(fileURLToPath(import.meta.url));
const root = dirname(here);
const repoPath = "docs/ai-native-engineering-transformation";
const github = "https://github.com/ranahammad/ranahammad.github.io";
const out = join(here, "index.html");

const read = (p) => readFileSync(join(root, p), "utf8").replace(/\r\n/g, "\n");
const list = (dir) =>
  existsSync(join(root, dir))
    ? readdirSync(join(root, dir)).filter((f) => f.endsWith(".md")).sort().map((f) => `${dir}/${f}`)
    : [];
const esc = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const plain = (s) => s.replace(/\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[*`]/g, "").trim();
// Same rule as GitHub's heading anchors, so links written for GitHub keep working.
const slug = (s) =>
  plain(s).toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-");
const kebab = (f) => basename(f, ".md").toLowerCase().replace(/[^a-z0-9]+/g, "-");

// ---- Which files are published, and in what order ----
const front = ["README.md", "EXECUTIVE_OVERVIEW.md", "TRANSFORMATION_FRAMEWORK.md", "ROADMAP_30_60_90.md"];
const others = readdirSync(root).filter((f) => f.endsWith(".md") && !front.includes(f)).sort();
const docs = [];
const add = (path, group, id, parent) => {
  const src = read(path);
  const h1 = /^# (.+)$/m.exec(src);
  if (!h1) throw new Error(`${path}: no top-level heading`);
  docs.push({ path, group, id, parent, src, title: plain(h1[1]) });
};
for (const f of [...front, ...others]) add(f, "Start here", f === "README.md" ? "about" : kebab(f));
for (const b of readdirSync(join(root, "books")).sort()) {
  if (!statSync(join(root, "books", b)).isDirectory()) continue;
  const id = `book-${b.slice(0, 2)}`;
  add(`books/${b}/README.md`, "Books", id);
  for (const c of list(`books/${b}/chapters`)) add(c, "Books", `${id}-chapter-${basename(c).slice(0, 2)}`, id);
  for (const c of list(`books/${b}/examples`)) add(c, "Books", `${id}-${kebab(c)}`, id);
}
for (const f of list("templates")) add(f, "Templates", f.endsWith("/README.md") ? "templates" : `template-${kebab(f)}`);
for (const f of list("resources")) add(f, "Resources", kebab(f));
const byPath = new Map(docs.map((d) => [d.path, d]));

// ---- Markdown to HTML ----
const problems = [];
const pending = [];
const anchors = new Set(docs.map((d) => d.id));

function href(doc, raw) {
  if (/^(https?:|mailto:)/.test(raw)) return raw;
  const [file, hash] = raw.split("#");
  const target = file ? posix.normalize(posix.join(posix.dirname(doc.path), decodeURI(file))) : doc.path;
  const inside = byPath.get(target);
  if (inside) {
    const id = hash ? `${inside.id}--${hash}` : inside.id;
    pending.push([doc.path, raw, id]);
    return `#${id}`;
  }
  const disk = join(root, target);
  if (!existsSync(disk)) {
    problems.push(`${doc.path}: link to a missing file: ${raw}`);
    return "#";
  }
  // Tools, CSV files and review records stay in the repository.
  const kind = statSync(disk).isDirectory() ? "tree" : "blob";
  return `${github}/${kind}/main/${repoPath}/${target}${hash ? `#${hash}` : ""}`;
}

function render(doc) {
  const seen = new Map();
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth, text }) {
        const base = slug(text);
        const n = seen.get(base) ?? 0;
        seen.set(base, n + 1);
        const id = `${doc.id}--${n ? `${base}-${n}` : base}`;
        anchors.add(id);
        return `<h${depth} id="${esc(id)}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
      },
      link({ href: raw, tokens }) {
        return `<a href="${esc(href(doc, raw))}">${this.parser.parseInline(tokens)}</a>`;
      },
      code({ text, lang }) {
        if (lang === "mermaid") return `<div class="diagram"><pre class="mermaid">${esc(text)}</pre></div>\n`;
        return `<div class="code"><button type="button" class="copy">Copy</button><pre><code>${esc(text)}</code></pre></div>\n`;
      },
      table({ header, rows }) {
        const cells = rows.flat();
        const filled = cells.filter((c) => c.text.trim()).length;
        // On a phone, wide tables with content become labelled cards; blank forms scroll.
        const stack = header.length > 2 && filled > cells.length * 0.6;
        const inline = (c) => this.parser.parseInline(c.tokens);
        const head = header.map((c) => `<th scope="col">${inline(c)}</th>`).join("");
        const body = rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join("")}</tr>`).join("\n");
        return `<div class="scroll"><table class="${stack ? "stack" : ""}${header.length > 6 ? " wide" : ""}"><thead><tr>${head}</tr></thead><tbody>\n${body}\n</tbody></table></div>\n`;
      },
    },
  });
  return marked.parse(doc.src.replace(/<!--[\s\S]*?-->\n?/g, ""));
}
for (const d of docs) d.html = render(d);
for (const [from, raw, id] of pending) if (!anchors.has(id)) problems.push(`${from}: link to a missing heading: ${raw}`);

// ---- Cover data, read from the documents so it can't drift ----
const readme = byPath.get("README.md").src;
const updated = /^Version: ([\d.]+).*Last updated: (.+)$/m.exec(readme);
if (!updated) problems.push("README.md: no 'Version: … Last updated: …' line");
const levels = [...byPath.get("TRANSFORMATION_FRAMEWORK.md").src.matchAll(/^\| \*\*(L[1-5])\*\* \| ([^|]+) \|/gm)]
  .map((m) => ({ level: m[1], name: m[2].trim() }));
if (levels.length !== 5) problems.push("TRANSFORMATION_FRAMEWORK.md: expected five maturity levels in section 5");
const states = { "✅": "Written", "🟡": "Draft", "⬜": "Outline" };
const books = docs.filter((d) => /^book-\d\d$/.test(d.id)).map((d) => {
  const row = readme.split("\n").find((l) => l.startsWith("| [") && l.includes(`](${d.path})`) && /[✅🟡⬜]/u.test(l));
  const mark = row && Object.keys(states).find((s) => row.includes(s));
  if (!mark) problems.push(`README.md: no status row for ${d.path}`);
  const purpose = /^\*\*Purpose:\*\* (.+)$/m.exec(d.src);
  const text = plain(purpose?.[1] ?? "");
  return {
    ...d,
    state: states[mark] ?? "",
    purpose: text.charAt(0).toUpperCase() + text.slice(1),
    chapters: docs.filter((c) => c.parent === d.id && c.id.includes("-chapter-")).length,
  };
});

if (problems.length) {
  console.error(`Cannot build the artifact:\n- ${problems.join("\n- ")}`);
  process.exit(2);
}

// ---- Page ----
const short = (d) => d.title.replace(/^(Book \d+|Chapter \d+): /, "").replace(/ Template$/, "");
const link = (d, text = short(d)) => `<a href="#${d.id}">${esc(text)}</a>`;
const number = (d) => (/^Chapter (\d+)/.exec(d.title)?.[1] ?? "");
const nav = [...new Set(docs.map((d) => d.group))].map((g) => {
  const items = docs.filter((d) => d.group === g && !d.parent).map((d) => {
    const kids = docs.filter((c) => c.parent === d.id);
    const label = d.id === "about" ? "About this library" : g === "Books" ? `${d.id.slice(5)} ${short(d)}` : short(d);
    const sub = kids.map((c) => `<li>${link(c, `${number(c)} ${short(c)}`.trim())}</li>`).join("");
    return `<li>${link(d, label)}${sub ? `<ul>${sub}</ul>` : ""}</li>`;
  });
  return `<h2>${g}</h2><ul>${items.join("\n")}</ul>`;
}).join("\n");

const articles = docs.map((d, i) => {
  const prev = docs[i - 1], next = docs[i + 1];
  return `<article id="${d.id}" data-title="${esc(d.title)}" hidden>
${d.html}<footer>${prev ? `<a href="#${prev.id}">Previous: ${esc(short(prev))}</a>` : "<span></span>"}${next ? `<a href="#${next.id}">Next: ${esc(short(next))}</a>` : ""}</footer>
</article>`;
}).join("\n");

const fill = {
  VERSION: updated[1],
  UPDATED: updated[2].trim(),
  STEPS: levels.map((l) => `<li><b>${l.level}</b><span>${esc(l.name)}</span></li>`).join(""),
  BOOKS: books.map((b) =>
    `<li class="${b.state.toLowerCase()}"><a href="#${b.id}"><b>${b.id.slice(5)}</b><span><strong>${esc(short(b))}</strong>${esc(b.purpose)}</span><em>${b.state}${b.chapters ? `, ${b.chapters} chapters` : ""}</em></a></li>`).join("\n"),
  NAV: nav,
  ARTICLES: articles,
  SOURCE: `${github}/tree/main/${repoPath}`,
};
const html = readFileSync(join(here, "template.html"), "utf8").replace(/\{\{([A-Z]+)\}\}/g, (_, k) => {
  if (!(k in fill)) throw new Error(`template.html: unknown placeholder ${k}`);
  return fill[k];
});

const name = relative(process.cwd(), out);
if (process.argv.includes("--check")) {
  if (!existsSync(out) || readFileSync(out, "utf8") !== html) {
    console.error(`${name} is out of date. Run: npm run playbook:artifact`);
    process.exit(1);
  }
  console.log(`${name} is up to date (${docs.length} documents).`);
} else {
  writeFileSync(out, html);
  console.log(`Wrote ${name}: ${docs.length} documents, ${Math.round(Buffer.byteLength(html) / 1024)} KB.`);
}
