import { journal } from "@/data/journal";
import { site } from "@/data/site";
import { getJournalEntries } from "@/lib/journal";

// Rendered once at build time into out/journal/feed.xml (static export).
export const dynamic = "force-static";

const xml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export function GET() {
  const entries = getJournalEntries().filter((e) => !e.draft);
  const items = entries
    .map((e) => {
      const url = `${site.url}${e.href}`;
      return `    <item>
      <title>${xml(e.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(`${e.date}T09:00:00Z`).toUTCString()}</pubDate>
      <description>${xml(e.summary)}</description>
    </item>`;
    })
    .join("\n");

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${xml(`${site.name} · ${journal.title}`)}</title>
    <link>${site.url}/journal/</link>
    <atom:link href="${site.url}/journal/feed.xml" rel="self" type="application/rss+xml" />
    <description>${xml(journal.description)}</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
  return new Response(body, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
