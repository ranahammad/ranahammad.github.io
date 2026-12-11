/**
 * Writes public/rana-hammad-hussain-profile.md from the data/ modules, so the
 * downloadable profile always matches the site. Runs before every build
 * (see "prebuild" in package.json). Node strips the TypeScript types.
 */
import { writeFileSync } from "node:fs";

const { site, keyMetrics, contact, principles } = await import("../data/site.ts");
const { experience, education } = await import("../data/experience.ts");
const { expertise } = await import("../data/expertise.ts");
const { caseStudies } = await import("../data/case-studies.ts");
const { featuredRecommendations } = await import("../data/recommendations.ts");
const { visibleCredentialGroups, developmentAreas } = await import("../data/certifications.ts");
const { publishedProjects } = await import("../data/projects.ts");

const out = [];
const add = (...lines) => out.push(...lines);
const list = (items) => items.map((i) => `- ${i}`);
const abs = (path) => new URL(path, site.url).href;

add(`# ${site.name}`, "", `**${site.positioning.join(" · ")}**`, "", `> ${site.headline}`, "");
add(...site.intro.flatMap((p) => [p, ""]));
add(`**${site.availability.label}.** ${site.availability.detail}`, "");
add(
  `[Website](${site.url}) · [Email](mailto:${contact.email}) · [LinkedIn](${contact.linkedin}) · [GitHub](${contact.github})`,
  "",
);

add("## At a glance", "", ...list(keyMetrics.map((m) => `**${m.value}** ${m.label}`)), "");

add("## Experience", "");
for (const p of experience) {
  add(`### ${p.company}${p.via ? ` (via ${p.via})` : ""}`, "", `*${p.location} · ${p.period}*`, "");
  add(...list(p.roles.map((r) => `${r.title} · ${r.period}`)), "");
  add(p.summary, "", ...list(p.highlights), "");
}

add("## Selected work", "");
for (const c of caseStudies) {
  add(`### ${c.title}`, "", `*${c.company}${c.via ? ` (via ${c.via})` : ""} · ${c.role} · ${c.period}*`, "");
  add(c.summary, "");
  if (c.outcomes.length) add("**Outcomes**", "", ...list(c.outcomes), "");
  add(`Full case study: ${abs(`/work/${c.slug}/`)}`, "");
}

if (publishedProjects.length) {
  add("## Projects", "");
  for (const p of publishedProjects) {
    add(`### ${p.name}`, "", p.tagline, "", p.description, "", ...list(p.highlights), "");
    if (p.repoUrl) add(`Repository: ${p.repoUrl}`, "");
  }
}

add("## How I work", "");
for (const p of principles) add(`- **${p.title}.** ${p.body}`);
add("");

add("## Expertise", "");
for (const g of expertise) add(`- **${g.title}:** ${g.skills.join(", ")}`);
add("");

add("## What colleagues say", "");
for (const r of featuredRecommendations) {
  add(`> ${r.text}`, ">", `> — **${r.name}**, ${r.designation}${r.company ? `, ${r.company}` : ""}`, "");
}
add(`More recommendations: ${abs("/recommendations/")}`, "");

add("## Certifications and training", "");
for (const g of visibleCredentialGroups) {
  add(`### ${g.title}`, "");
  for (const c of g.items) {
    const meta = [c.issuer, c.date, c.status].filter(Boolean).join(" · ");
    add(`- ${c.title}${meta ? ` (${meta})` : ""}`);
  }
  add("");
}

add("### Practical professional development", "");
for (const d of developmentAreas) add(`- **${d.title}:** ${d.body}`);
add("");

add("## Education", "");
for (const e of education) add(`**${e.degree}**, ${e.school} · ${e.period}  `, e.notes, "");

add("---", "", `Generated from ${site.url}. CV (PDF): ${abs(contact.cv ?? "/")}`, "");

writeFileSync(new URL("../public/rana-hammad-hussain-profile.md", import.meta.url), out.join("\n").replace(/\n{3,}/g, "\n\n"));
console.log("wrote public/rana-hammad-hussain-profile.md");
