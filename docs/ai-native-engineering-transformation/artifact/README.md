# Shareable artifact

A single-page, searchable edition of this library, hosted on claude.ai.

- **Artifact:** <https://claude.ai/artifact/XSLVrJ4fGe1msNaregMHrJ>
- **Slug:** `f67bc50e-c7d4-4cf9-bc81-8dda3dd9bbdb`

| File | Purpose |
| --- | --- |
| `index.html` | The published page. **Generated; do not edit.** |
| `template.html` | Layout, styles and page script |
| `build.mjs` | Turns the library's Markdown into `index.html` |

It includes every Markdown file at the library root and in `books/`, `templates/` and `resources/`. New chapters are picked up automatically. `reviews/` and `tools/` are left out; links to them go to GitHub.

## Updating it

Do this whenever the library's Markdown changes:

1. From the repository root, run `npm run playbook:artifact`. It stops if an internal link is broken.
2. Commit `index.html` with the Markdown change.
3. Once the change is on `main`, republish. This needs a Claude session with the claude.ai artifacts connector; GitHub Actions cannot do it. In Claude Code, ask: *"Republish the playbook artifact."*

Steps for Claude when republishing:

1. On an up-to-date `main`, run `npm run playbook:artifact:check`.
2. Call `get_artifact` with the slug above for the live `version` and `read` values.
3. Call `publish_files` with that slug, `base_version` set to the live version, and this folder's `index.html` as `index.html`. If `read` is not `owner`, also pass it as `shared_live`; if it is `public`, pass `artifact_title` too.
4. Never omit the slug: that would create a second artifact with a different link.

The *Playbook artifact is current* job in `.github/workflows/deploy.yml` fails if step 1 was skipped. It does not block the website deployment, and it cannot tell whether step 3 was done.
