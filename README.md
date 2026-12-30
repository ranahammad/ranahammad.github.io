# ranahammad.github.io

Source for **[ranahammad.me](https://ranahammad.me)**, the professional portfolio of Rana Hammad Hussain. It covers engineering leadership, software architecture, AI engineering and product development.

> **Status:** live at [ranahammad.me](https://ranahammad.me). Pages: Home, Work (case studies), Experience, Recommendations, AI Engineering and Certifications.

## Technology stack

| Area        | Choice                                                      |
| ----------- | ----------------------------------------------------------- |
| Framework   | [Next.js](https://nextjs.org) 16 (App Router)               |
| Language    | TypeScript 5                                                |
| UI          | React 19                                                    |
| Styling     | Tailwind CSS 4                                              |
| Linting     | ESLint 10 with `eslint-config-next`                         |
| Rendering   | Static site generation (`output: "export"`), no Node server |
| Hosting     | GitHub Pages                                                |
| CI/CD       | GitHub Actions (official Pages actions)                     |
| DNS         | Cloudflare                                                  |
| Node.js     | 24 LTS in CI (see `.nvmrc`). Requires Node.js 20.9 or later |

## Repository

- Repository: <https://github.com/ranahammad/ranahammad.github.io>
- Default branch: `main`
- Live site: <https://ranahammad.me>

```
ranahammad.github.io/
├── app/                    # App Router: routes, layouts, global styles
│   ├── layout.tsx          # Root layout + site-wide metadata (canonical domain)
│   ├── page.tsx            # Home page
│   ├── work/               # Case study index and /work/[slug]/ pages
│   ├── experience/         # Career history, expertise and principles
│   ├── recommendations/    # LinkedIn recommendations
│   ├── ai-engineering/     # AI engineering work and projects
│   ├── certifications/     # Certifications, training and awards
│   ├── journal/            # Journal: landing, /[year]/, /[year]/[slug]/, /category/[category]/, feed.xml
│   └── globals.css         # Tailwind entry point and theme tokens
├── components/             # Reusable React components
├── data/                   # Typed portfolio content (experience, projects, …)
├── lib/journal.ts          # Reads, validates and renders the Markdown in logs/
├── logs/                   # Journal entries as Markdown, plus templates (see logs/README.md)
├── assets/fonts/           # Geist TTFs (OFL) for generated link-preview images
├── public/                 # Static files copied as-is to the site root
│   ├── images/
│   ├── icons/
│   └── .nojekyll
├── .github/workflows/
│   └── deploy.yml          # Lint → type-check → build → deploy to Pages
├── CNAME                   # Custom domain (copied into the build output)
├── .nvmrc                  # Node.js version used by CI
├── next.config.ts          # Static export configuration
├── eslint.config.mjs
├── tsconfig.json
└── package.json
```

## Local development

Prerequisites: Node.js 20.9 or later (24 recommended, e.g. `nvm use`) and npm.

```bash
npm ci          # install exact locked dependencies
npm run dev     # start dev server at http://localhost:3000
```

### Scripts

| Command             | What it does                                                  |
| ------------------- | ------------------------------------------------------------- |
| `npm run dev`       | Development server with hot reload                            |
| `npm run lint`      | ESLint                                                        |
| `npm run typecheck` | Generates Next.js route types, then runs `tsc --noEmit`       |
| `npm run check`     | Lint + type-check                                             |
| `npm run build`     | Static export to `out/`, then copies `CNAME` into `out/`      |
| `npm run playbook:artifact` | Regenerates the shareable edition of the AI-native engineering playbook |
| `npm run preview`   | Serves `out/` locally (uses `npx serve`, not a project dependency) |

## Building

```bash
npm run build
```

The build writes a fully static site to `out/` (`index.html`, `404.html`, `_next/` assets, `CNAME`, and everything from `public/`). `next start` does not apply to a static export. Use `npm run preview` to view the build locally.

### Static-export constraints

The site runs on GitHub Pages, which has no Node.js runtime, so the following are **not** available: Route Handlers that read the request, cookies and headers, server actions, rewrites and redirects, middleware/proxy, ISR, Cache Components, and default `next/image` optimisation (images are served unoptimised). Dynamic routes must use `generateStaticParams()`. `trailingSlash: true` makes every route a folder with `index.html`, which GitHub Pages serves natively.

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` runs on every push to `main`, on pull requests to `main` (build and checks only, no deploy), and on manual dispatch:

1. Checks out the repository (`actions/checkout`).
2. Sets up Node.js from `.nvmrc` with npm caching (`actions/setup-node`).
3. Runs `npm ci`.
4. Runs ESLint and TypeScript checks.
5. Builds the static export and checks that `index.html`, `404.html` and `CNAME` exist.
6. Uploads `out/` as a Pages artifact (`actions/configure-pages`, `actions/upload-pages-artifact`).
7. Deploys it with `actions/deploy-pages` into the `github-pages` environment, using `pages: write` and `id-token: write` permissions.

### One-time repository setup

1. **Settings → Pages → Build and deployment → Source:** choose **GitHub Actions**.
2. Push to `main`, or run the workflow from the **Actions** tab. Until a custom domain is configured, the site is served at `https://ranahammad.github.io/`.

## Custom domain: ranahammad.me

The custom domain is prepared in two places:

- `CNAME` (repository root, copied into `out/` at build time) contains `ranahammad.me`.
- `app/layout.tsx` sets `metadataBase` to `https://ranahammad.me`, so canonical URLs and Open Graph URLs resolve to that domain.

> With Actions-based Pages deployments, GitHub takes the custom domain from the repository settings, not from the `CNAME` file. The file is kept for clarity and for portability.

### Recommended order (avoids downtime and certificate problems)

1. **Verify the domain** (protects against domain takeover). On GitHub, go to **your profile → Settings → Pages → Add a domain**, enter `ranahammad.me`, and add the TXT record GitHub shows (see the table below) in Cloudflare. Then click **Verify**.
2. **Add the DNS records** below in Cloudflare, with the proxy **off** (grey cloud, "DNS only").
3. **Repository → Settings → Pages → Custom domain:** enter `ranahammad.me` and save. Wait for the DNS check to pass.
4. Once GitHub has issued the certificate (this can take up to about 24 hours), tick **Enforce HTTPS**.
5. Optional: turn the Cloudflare proxy on afterwards (see HTTPS notes).

### Cloudflare DNS records

Cloudflare dashboard → `ranahammad.me` → **DNS → Records**:

| Type  | Name                                   | Content / Target                  | Proxy status | TTL  |
| ----- | -------------------------------------- | --------------------------------- | ------------ | ---- |
| A     | `@`                                    | `185.199.108.153`                 | DNS only     | Auto |
| A     | `@`                                    | `185.199.109.153`                 | DNS only     | Auto |
| A     | `@`                                    | `185.199.110.153`                 | DNS only     | Auto |
| A     | `@`                                    | `185.199.111.153`                 | DNS only     | Auto |
| AAAA  | `@`                                    | `2606:50c0:8000::153`             | DNS only     | Auto |
| AAAA  | `@`                                    | `2606:50c0:8001::153`             | DNS only     | Auto |
| AAAA  | `@`                                    | `2606:50c0:8002::153`             | DNS only     | Auto |
| AAAA  | `@`                                    | `2606:50c0:8003::153`             | DNS only     | Auto |
| CNAME | `www`                                  | `ranahammad.github.io`            | DNS only     | Auto |
| TXT   | `_github-pages-challenge-ranahammad`   | *(value shown by GitHub in step 1)* | n/a        | Auto |

Notes:

- Remove any other `A`, `AAAA` or `CNAME` records on `@` or `www` that point elsewhere (for example parking pages or old hosts).
- Do **not** use wildcard records (`*.ranahammad.me`) pointing at GitHub Pages.
- With `www` configured, GitHub Pages redirects `www.ranahammad.me` to `ranahammad.me`.
- Check propagation with `dig ranahammad.me +short` and `dig www.ranahammad.me +short`.
- Confirm these IPs against GitHub's current docs before applying them: <https://docs.github.com/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site>.

### HTTPS

- **GitHub Pages** issues a free Let's Encrypt certificate once DNS points at it. Then turn on **Enforce HTTPS** in **Settings → Pages**.
- **Keep the Cloudflare proxy off (grey cloud) until the GitHub certificate is issued.** With the proxy on, GitHub cannot see the records and the certificate request fails.
- **If you enable the Cloudflare proxy (orange cloud) later:**
  - Set **SSL/TLS → Overview → encryption mode** to **Full (strict)**. Never use **Flexible**, because it causes redirect loops with Enforce HTTPS.
  - Optionally enable **Always Use HTTPS** in **SSL/TLS → Edge Certificates**.
  - Certificate renewal on GitHub's side can fail while proxied. If GitHub reports a certificate problem, switch the records back to DNS only until it renews.
- Leaving the proxy off is the simplest and most reliable setup, since GitHub Pages already provides a CDN and HTTPS.

## Content

All content lives in typed modules in `data/`; pages and components only read from them.

| File | What it holds |
| ---- | ------------- |
| `data/site.ts` | Name, headline, intro, availability, contact links, home-page metrics, principles |
| `data/experience.ts` | Career history, education and the certifications list on the Experience page |
| `data/case-studies.ts` | Case studies. Each follows the same nine-part structure (`caseStudySections`); `featuredSlugs` picks the home-page four |
| `data/recommendations.ts` | LinkedIn recommendations imported from the LinkedIn export (`Recommendations_Received.csv`), visible ones only, text unchanged |
| `data/projects.ts` | Personal projects for the AI Engineering and home pages. Only `published: true` projects appear (with their GitHub link); keep `false` while a repo is private |
| `data/certifications.ts` | Credentials grouped by type; empty groups and groups marked `hidden` (such as "In progress") are left off the site |
| `data/expertise.ts` | Expertise groups on the Experience page |
| `data/navigation.ts` | Header links (`mainNav`) and the left-edge Explore drawer (`exploreNav`); Contact, Share and CV are drawers on the right edge (`components/side-rails.tsx`) |
| `data/looks.ts` | The site styles offered by the Style switcher (see "Styles" below) |
| `data/chat.ts` | The AI assistant's switch, endpoint, greeting and suggested questions |
| `data/journal.ts` | Journal title, intro and the five categories |
| `logs/<year>/*.md` | Journal entries: one Markdown file per monthly log or yearly review |

### Styles

The **eye** button at the top right switches the whole site to a random other design, and the small arrow beside it opens a list to pick one: Original, Futuristic, Matrix, Shōnen, Gaming, Old West, Sunset, Space, Hero comic or Noir comic. The new design spreads out from the button while the old one dissolves (View Transitions API; browsers without it, and visitors who prefer reduced motion, switch instantly). Each one changes the colours, fonts and background, and masks the portrait (and any `<img class="photo">`) to match.

- The choice is saved in the browser and applied before the first paint (`lookScript` in `components/look.tsx`), so pages don't flash the default.
- The **RH** logo always goes back to the top of the home page and switches the design back to Original.
- Links from the Share drawer carry the style as `?look=<id>`, so the person you send it to sees the same design. Opening such a link also saves that style for them.
- Fonts used by a style are not preloaded. A browser downloads them only when that style is switched on.
- Animated backgrounds (code rain, speed lines, ocean, black hole, rain) are switched off for visitors who prefer reduced motion.
- In Matrix the portrait is redrawn as an animated face of code glyphs, sampled from the real photo in the browser. In Old West an original hat and sheriff's star sit on the poster frame; in Gaming the photo becomes an 8-bit player with a HUD; in Shōnen an energy burst flares behind it (`components/portrait-overlay.tsx`).

To add a style:
1. Add an entry to `looks` in `data/looks.ts`: id, label, description and three swatch colours.
2. Add an `html[data-look="<id>"]` block to `app/globals.css`. Override the colour tokens (`--background`, `--surface`, `--surface-2`, `--border`, `--foreground`, `--muted`, `--accent`, `--accent-2`), the fonts (`--font-geist-sans` / `--font-geist-mono`, or `font-family` on headings), and `img:is(.portrait, .photo)` for the photo mask.
3. For a new font, load it in `app/layout.tsx` with `preload: false` and add its variable to `lookFonts`.
4. For an animated background, add a component to `components/look-effects.tsx`.

Shōnen, Gaming, Hero comic and Noir comic are original designs. Don't use any series', game's or publisher's names, logos, characters or signature styling.

### Ask about Rana (AI assistant)

A chat panel at the bottom left answers visitors' questions from the public site content and suggests emailing Rana for more. It is switched off in `data/chat.ts` until its Cloudflare Worker is deployed. For what it knows, how it works and how to go live, see [chatbot/README.md](chatbot/README.md).

### Journal

The journal at `/journal/` is generated from Markdown: adding `logs/2027/2027-01.md` publishes `/journal/2027/01/` with no page code. The landing page, year archives, category pages, sitemap, RSS feed (`/journal/feed.xml`) and link-preview image all pick it up automatically.

1. Copy `logs/templates/monthly-log.md` (or `yearly-review.md`) to `logs/<year>/<year>-<month>.md` (or `<year>-year-in-review.md`).
2. Fill in the front matter and write the entry. Leave `draft: true` while writing; drafts show only in `npm run dev`.
3. Put screenshots in `public/images/journal/<year>/` and embed them on their own line as `![alt text](/images/journal/<year>/file.webp "Caption")`.
4. Set `draft: false`, then run `npm run check` and `npm run build` and push.

`logs/README.md` has the full front-matter reference. The build fails with a message naming the file if front matter is missing, a category is unknown, template placeholders remain, or an image is missing or has no alt text. Categories live in `data/journal.ts`; adding one there gives it a page.

**Refreshing recommendations:** export your data from LinkedIn (Settings → Data privacy → Get a copy of your data → Recommendations), then regenerate `data/recommendations.ts` from the new CSV. Keep `categories`, `featured` and `relationship` edits by hand, and leave out the 2008 recommendation from Rana Omer Hussain (hidden on purpose).

### Assets

- **`public/images/`**: photos and certificate scans (`public/images/certificates/`). Use web-optimised JPEGs at display size, because images are served unoptimised.
- **`public/og/`**: 1200×630 link-preview images, one per page type and case study.
- **`public/images/journal/<year>/`**: journal screenshots, as WebP about 1,600 px wide at most. Genuine captures only, cropped and captioned.
- Reference public assets with root-relative paths, for example `/images/profile.webp`.

### Privacy

Only commit content meant to be public. Do not commit source documents such as CV/LinkedIn PDF exports or private retrospectives, nor credentials, tokens or `.env` files (`.env*` is git-ignored). Extract only the information intended for the public site into `data/`.

## Search-engine indexing

Indexing is controlled by `indexable` in `data/site.ts`, which drives both the robots meta tags and `robots.txt`.

## CV and link-preview images

- **CV:** `cv/cv.html` is the source for `public/rana-hammad-hussain-cv.pdf`. To update it, edit the HTML, open it in Chrome, choose **Print → Save as PDF** (A4, margins "Default", background graphics on), and replace the PDF in `public/`.
- **CV (Markdown):** after changing `cv/cv.html`, run `python3 scripts/cv-to-markdown.py` (needs [pandoc](https://pandoc.org)) to regenerate `public/rana-hammad-hussain-cv.md`, and commit it.
- **Profile (Markdown):** `public/rana-hammad-hussain-profile.md` is generated from `data/` by `scripts/generate-profile.mjs`, which runs before every build (`npm run profile` runs it on its own). Commit the regenerated file with any content change so the copy on GitHub stays current. Unpublished projects are left out.
- **Download menu:** the files offered by the Download buttons are listed in `downloads` in `data/site.ts`.
- **Journal link previews:** `scripts/generate-journal-og.mjs` draws `public/og/journal.png` and one `public/og/journal/<year>-<slug>.png` per entry before every build and dev server start. They are git-ignored, so there is nothing to regenerate by hand.
- **Link previews:** `public/og/default.png` (home and pages without their own), `public/og/<case-study-slug>.png` (one per case study) and `public/og/{recommendations,ai-engineering,certifications}.png` are 1200×630 images referenced from page metadata. Regenerate them whenever titles or summaries change.
