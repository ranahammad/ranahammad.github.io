# ranahammad.github.io

Source for **[ranahammad.me](https://ranahammad.me)**, the professional portfolio of Rana Hammad Hussain. It covers engineering leadership, software architecture, AI engineering and product development.

> **Status:** foundation only. The site currently serves a temporary setup page. The portfolio itself will be built in the next phase.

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
- Live site: <https://ranahammad.me> (once the custom domain is configured)

```
ranahammad.github.io/
├── app/                    # App Router: routes, layouts, global styles
│   ├── layout.tsx          # Root layout + site-wide metadata (canonical domain)
│   ├── page.tsx            # Home page (temporary setup page for now)
│   └── globals.css         # Tailwind entry point and theme tokens
├── components/             # Reusable React components
├── data/                   # Typed portfolio content (experience, projects, …)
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

## Organising future content and assets

- **`data/`**: portfolio content as typed TypeScript modules (for example `data/experience.ts`, `data/projects.ts`, `data/skills.ts`, `data/site.ts`) exporting plain objects or arrays with explicit types. Pages and components read from here, so content changes don't touch layout code.
- **`components/`**: reusable presentational components, grouped by purpose (for example `components/layout/`, `components/sections/`, `components/ui/`). Add a component only when it is used.
- **`app/`**: routes only. Each new page gets its own folder (for example `app/projects/page.tsx`) and its own `metadata` export.
- **`public/images/`**: photos, project screenshots and Open Graph images. Use web-optimised formats (WebP/AVIF/JPEG) at their display size, because images are served unoptimised.
- **`public/icons/`**: SVG icons and logos.
- Reference public assets with root-relative paths, for example `/images/profile.webp`.

### Privacy

Only commit content meant to be public. Do not commit source documents such as CV/LinkedIn PDF exports or private retrospectives, nor credentials, tokens or `.env` files (`.env*` is git-ignored). Extract only the information intended for the public site into `data/`.

## Search-engine indexing

Indexing is controlled by `indexable` in `data/site.ts`, which drives both the robots meta tags and `robots.txt`.

## CV and link-preview images

- **CV:** `cv/cv.html` is the source for `public/rana-hammad-hussain-cv.pdf`. To update it, edit the HTML, open it in Chrome, choose **Print → Save as PDF** (A4, margins "Default", background graphics on), and replace the PDF in `public/`.
- **Link previews:** `public/og/default.png` (home page) and `public/og/<case-study-slug>.png` (one per case study) are 1200×630 images referenced from page metadata. Regenerate them whenever titles or summaries change.
