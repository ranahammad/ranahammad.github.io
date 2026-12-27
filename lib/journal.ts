/**
 * The Journal's content layer. Every entry is a Markdown file under /logs/<year>/:
 *
 *   logs/2027/2027-01.md               → /journal/2027/01/              (monthly log)
 *   logs/2026/2026-year-in-review.md   → /journal/2026/year-in-review/  (yearly review)
 *
 * Files are read once at build time (static export), validated, and rendered to
 * HTML. Mistakes in front matter, unknown categories or missing images stop the
 * build with a message that names the file, rather than publishing a broken page.
 * See logs/README.md for the publishing workflow.
 */
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { imageSize } from "image-size";
import { Lexer, Marked, type Tokens } from "marked";
import { getJournalCategory, type JournalCategorySlug } from "@/data/journal";

const LOGS_DIR = path.join(process.cwd(), "logs");
const PUBLIC_DIR = path.join(process.cwd(), "public");
/** Drafts are visible in `next dev` and left out of production builds. */
const SHOW_DRAFTS = process.env.NODE_ENV !== "production";

const MONTHLY_FILE = /^(\d{4})-(0[1-9]|1[0-2])\.md$/;
const YEARLY_FILE = /^(\d{4})-year-in-review\.md$/;

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export type JournalKind = "monthly" | "yearly";

export type JournalImage = { src: string; alt: string; width: number; height: number };

export type JournalHeading = { id: string; text: string };

export type JournalEntry = {
  /** URL segment after the year: "01"…"12" or "year-in-review". */
  slug: string;
  year: string;
  /** 1–12 for monthly logs. */
  month?: number;
  kind: JournalKind;
  href: string;
  title: string;
  subtitle?: string;
  summary: string;
  /** Publication date, ISO yyyy-mm-dd. */
  date: string;
  /** "January 2027" or "2026", for covers and archive labels. */
  periodLabel: string;
  categories: JournalCategorySlug[];
  cover?: JournalImage;
  draft: boolean;
  readingMinutes: number;
  headings: JournalHeading[];
  html: string;
  /** Source file, relative to the repository root, for error messages. */
  file: string;
};

export function monthName(month: number) {
  return MONTHS[month - 1];
}

function fail(file: string, message: string): never {
  throw new Error(`Journal entry ${file}: ${message}`);
}

function escapeAttr(value: string) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function stripTags(html: string) {
  return html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/[\s-]+/g, "-");
}

/** Reads an image under /public, checking it exists, so pages can reserve its space. */
function loadImage(file: string, src: string, alt: string): JournalImage {
  if (!src.startsWith("/")) fail(file, `image "${src}" must be a root-relative path such as /images/journal/2026/name.webp`);
  if (!alt.trim()) fail(file, `image "${src}" needs alt text`);
  const onDisk = path.join(PUBLIC_DIR, src);
  if (!onDisk.startsWith(PUBLIC_DIR) || !fs.existsSync(onDisk)) fail(file, `image "${src}" was not found in public/`);
  const { width, height } = imageSize(fs.readFileSync(onDisk));
  if (!width || !height) fail(file, `could not read the size of image "${src}"`);
  return { src, alt, width, height };
}

/** Markdown → HTML, with heading anchors, figures with captions and safe external links. */
function render(file: string, markdown: string) {
  const headings: JournalHeading[] = [];
  const used = new Set<string>();

  const imgTag = (image: JournalImage) =>
    `<img src="${escapeAttr(image.src)}" alt="${escapeAttr(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async">`;

  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth }: Tokens.Heading) {
        if (depth === 1) fail(file, "don't use a level-1 heading (#); the title comes from the front matter");
        const inner = this.parser.parseInline(tokens);
        const text = stripTags(inner).trim();
        let id = slugify(text) || "section";
        for (let n = 2; used.has(id); n++) id = `${slugify(text)}-${n}`;
        used.add(id);
        if (depth === 2) headings.push({ id, text });
        return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
      },
      // An image on its own line becomes a figure; its title ("…") becomes the caption.
      paragraph({ tokens }: Tokens.Paragraph) {
        const content = tokens.filter((t) => !(t.type === "text" && !t.raw.trim()));
        if (content.length === 1 && content[0].type === "image") {
          const token = content[0] as Tokens.Image;
          const image = loadImage(file, token.href, token.text);
          const caption = token.title ? `<figcaption>${this.parser.parseInline(Lexer.lexInline(token.title))}</figcaption>` : "";
          const shape = image.height > image.width ? ' class="portrait"' : "";
          return `<figure${shape}>${imgTag(image)}${caption}</figure>\n`;
        }
        return `<p>${this.parser.parseInline(tokens)}</p>\n`;
      },
      image({ href, text }: Tokens.Image) {
        return imgTag(loadImage(file, href, text));
      },
      link({ href, title, tokens }: Tokens.Link) {
        const inner = this.parser.parseInline(tokens);
        const external = /^https?:\/\//.test(href);
        const titleAttr = title ? ` title="${escapeAttr(title)}"` : "";
        return external
          ? `<a href="${escapeAttr(href)}"${titleAttr} target="_blank" rel="noopener noreferrer">${inner}</a>`
          : `<a href="${escapeAttr(href)}"${titleAttr}>${inner}</a>`;
      },
    },
  });

  const html = (marked.parse(markdown, { async: false }) as string)
    .replace(/<table>/g, '<div class="table-wrap"><table>')
    .replace(/<\/table>/g, "</table></div>");
  return { html, headings };
}

function toIsoDate(file: string, value: unknown) {
  const date = value instanceof Date ? value : typeof value === "string" ? new Date(value) : null;
  if (!date || Number.isNaN(date.getTime())) fail(file, "front matter needs a valid date, e.g. date: 2027-01-31");
  return date.toISOString().slice(0, 10);
}

function readEntry(year: string, name: string): JournalEntry | null {
  const file = `logs/${year}/${name}`;
  const monthly = MONTHLY_FILE.exec(name);
  const yearly = YEARLY_FILE.exec(name);
  if (!monthly && !yearly) fail(file, "file names must be YYYY-MM.md (monthly log) or YYYY-year-in-review.md (yearly review)");
  const fileYear = (monthly ?? yearly)![1];
  if (fileYear !== year) fail(file, `the file name says ${fileYear} but it is in the ${year} folder`);

  const { data, content } = matter(fs.readFileSync(path.join(LOGS_DIR, year, name), "utf8"));
  const draft = data.draft === true;
  if (draft && !SHOW_DRAFTS) return null;

  const title = typeof data.title === "string" ? data.title.trim() : "";
  const summary = typeof data.summary === "string" ? data.summary.trim() : "";
  if (!title) fail(file, "front matter needs a title");
  if (!summary) fail(file, "front matter needs a summary (one or two sentences for cards and link previews)");
  if (!draft && /\[.+?\]|YYYY/.test(title + summary)) fail(file, "the title or summary still has template placeholders; finish them or set draft: true");

  const rawCategories: unknown[] = Array.isArray(data.categories) ? data.categories : [];
  if (rawCategories.length === 0) fail(file, "front matter needs at least one category");
  const categories = rawCategories.map((c) => {
    const category = getJournalCategory(String(c));
    if (!category) fail(file, `unknown category "${String(c)}"; use one of the slugs in data/journal.ts`);
    return category.slug;
  });

  const month = monthly ? Number(monthly[2]) : undefined;
  const slug = monthly ? monthly[2] : "year-in-review";
  const cover =
    typeof data.cover === "string" ? loadImage(file, data.cover, typeof data.coverAlt === "string" ? data.coverAlt : "") : undefined;
  const { html, headings } = render(file, content);
  const words = content.split(/\s+/).filter(Boolean).length;

  return {
    slug,
    year,
    month,
    kind: monthly ? "monthly" : "yearly",
    href: `/journal/${year}/${slug}/`,
    title,
    subtitle: typeof data.subtitle === "string" ? data.subtitle.trim() : undefined,
    summary,
    date: toIsoDate(file, data.date),
    periodLabel: month ? `${monthName(month)} ${year}` : year,
    categories: [...new Set(categories)],
    cover,
    draft,
    readingMinutes: Math.max(1, Math.round(words / 220)),
    headings,
    html,
    file,
  };
}

let cache: JournalEntry[] | undefined;

/** Every published entry, newest first. */
export function getJournalEntries(): JournalEntry[] {
  if (cache && !SHOW_DRAFTS) return cache;
  const years = fs.existsSync(LOGS_DIR)
    ? fs.readdirSync(LOGS_DIR).filter((d) => /^\d{4}$/.test(d) && fs.statSync(path.join(LOGS_DIR, d)).isDirectory())
    : [];
  const entries = years
    .flatMap((year) =>
      fs
        .readdirSync(path.join(LOGS_DIR, year))
        .filter((name) => name.endsWith(".md"))
        .map((name) => readEntry(year, name)),
    )
    .filter((e): e is JournalEntry => e !== null)
    .sort((a, b) => b.date.localeCompare(a.date) || b.href.localeCompare(a.href));
  cache = entries;
  return entries;
}

export function getJournalEntry(year: string, slug: string) {
  return getJournalEntries().find((e) => e.year === year && e.slug === slug);
}

export type JournalYear = {
  year: string;
  review?: JournalEntry;
  /** Monthly logs, January first. */
  months: JournalEntry[];
  entries: JournalEntry[];
};

/** Entries grouped by year, newest year first. */
export function getJournalYears(): JournalYear[] {
  const byYear = new Map<string, JournalEntry[]>();
  for (const e of getJournalEntries()) byYear.set(e.year, [...(byYear.get(e.year) ?? []), e]);
  return [...byYear.entries()]
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([year, entries]) => ({
      year,
      entries,
      review: entries.find((e) => e.kind === "yearly"),
      months: entries.filter((e) => e.kind === "monthly").sort((a, b) => (a.month ?? 0) - (b.month ?? 0)),
    }));
}

export function getJournalEntriesByCategory(slug: JournalCategorySlug) {
  return getJournalEntries().filter((e) => e.categories.includes(slug));
}

/** The entries either side of one, in date order, for "previous / next" links. */
export function getAdjacentEntries(entry: JournalEntry) {
  const all = getJournalEntries();
  const i = all.findIndex((e) => e.href === entry.href);
  return { newer: i > 0 ? all[i - 1] : undefined, older: i >= 0 ? all[i + 1] : undefined };
}

export function formatJournalDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
