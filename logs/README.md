# Journal logs

Monthly logs and yearly reviews, published at [ranahammad.me/journal](https://ranahammad.me/journal/). Each Markdown file here becomes a page; there is no page code to write.

```text
logs/
├── README.md                       ← this file
├── 2026/
│   └── 2026-year-in-review.md      → /journal/2026/year-in-review/
├── 2027/
│   └── 2027-01.md                  → /journal/2027/01/
└── templates/                      ← not published
    ├── monthly-log.md
    └── yearly-review.md
```

## Publishing a monthly log

1. Copy `templates/monthly-log.md` to `logs/<year>/<year>-<month>.md`, for example `logs/2027/2027-01.md`. Create the year folder if it doesn't exist.
2. Fill in the front matter (the block between the `---` lines) and write the entry. While `draft: true`, the entry shows only in `npm run dev`, marked as a draft.
3. Add screenshots under `public/images/journal/<year>/` and reference them on their own line:

   ```md
   ![What the image shows](/images/journal/2027/radarclip-batch.webp "Caption: what it demonstrates.")
   ```

4. Set `draft: false`, run `npm run check` and `npm run build`, then commit and push. The site rebuilds and the entry appears on the journal page, its year and category pages, the sitemap and the RSS feed (`/journal/feed.xml`).

A yearly review works the same way, from `templates/yearly-review.md` to `logs/<year>/<year>-year-in-review.md`.

## Front matter

| Field | Required | Notes |
| --- | --- | --- |
| `title` | yes | The page title. Keep it short. |
| `subtitle` | no | One line under the title. |
| `date` | yes | Publication date, `YYYY-MM-DD`. Entries are sorted by it. |
| `summary` | yes | One or two sentences for cards, search results and link previews. |
| `categories` | yes | One or more of `engineering`, `ai`, `projects`, `learning`, `creative-experiments` (defined in `data/journal.ts`). |
| `cover` / `coverAlt` | no | A cover image under `public/`. Without one the page gets a typographic cover. |
| `draft` | no | `true` keeps the entry out of the production build. |

Start the body with text, not a `#` heading: the title comes from the front matter. Use `##` for sections (they form the "In this entry" contents list) and `###` below that.

The build stops with a message naming the file if the front matter is incomplete, a category is unknown, a placeholder is left in the title or summary, an image is missing from `public/`, or an image has no alt text.

## What belongs here

- Keep entries factual: separate what shipped, what was tested, what is still an idea and what was deliberately stopped.
- Use genuine screenshots only. Prefer WebP, about 1,600 px wide at most. Crop away private tabs, account details, tokens, email addresses and unrelated browser content, and caption what each image actually shows.
- Keep confidential work, private information, internal metrics and other people's personal details out. Everything here is public.
