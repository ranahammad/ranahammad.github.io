// Generates link-preview images for the journal, so a new log needs no design work:
//   public/og/journal.png                     the journal landing page
//   public/og/journal/<year>-<slug>.png       one per entry in logs/<year>/
// Runs before `next build` and `next dev` (see package.json). The output is
// git-ignored and rebuilt every time. Drafts are skipped.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import matter from "gray-matter";
import { journal } from "../data/journal.ts";

const require = createRequire(import.meta.url);
const { ImageResponse } = require("next/og");
const { createElement: h } = require("react");

const ROOT = path.resolve(import.meta.dirname, "..");
const LOGS = path.join(ROOT, "logs");
const OUT = path.join(ROOT, "public", "og");
const font = (file) => fs.readFileSync(path.join(ROOT, "assets", "fonts", file));
const fonts = [
  { name: "Geist", data: font("Geist-Regular.ttf"), weight: 400, style: "normal" },
  { name: "Geist", data: font("Geist-SemiBold.ttf"), weight: 600, style: "normal" },
  { name: "Geist Mono", data: font("GeistMono-Medium.ttf"), weight: 500, style: "normal" },
];

// Keep in step with MONTH_TINTS in components/journal/journal-cover.tsx.
const MONTH_TINTS = [
  ["#38bdf8", "#a78bfa"], ["#fb7185", "#f59e0b"], ["#a3e635", "#5eead4"], ["#f472b6", "#a78bfa"],
  ["#5eead4", "#38bdf8"], ["#fbbf24", "#fb7185"], ["#34d399", "#a3e635"], ["#818cf8", "#f472b6"],
  ["#f59e0b", "#5eead4"], ["#fb923c", "#a78bfa"], ["#a78bfa", "#38bdf8"], ["#5eead4", "#a78bfa"],
];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function card({ eyebrow, title, subtitle, numeral, tint: [a, b] }) {
  const titleSize = title.length > 48 ? 60 : title.length > 28 ? 72 : 88;
  return h(
    "div",
    {
      style: {
        display: "flex", flexDirection: "column", justifyContent: "space-between",
        width: "100%", height: "100%", padding: "64px 72px", position: "relative",
        background: "#07090d", color: "#e6edf3", fontFamily: "Geist",
        backgroundImage: `radial-gradient(circle at 100% 0%, ${a}40, transparent 50%), radial-gradient(circle at 0% 100%, ${b}33, transparent 55%)`,
      },
    },
    h("div", {
      style: {
        position: "absolute", top: 0, left: 0, right: 0, bottom: 0, display: "flex", opacity: 0.35,
        backgroundImage: "linear-gradient(to right, #1e2733 1px, transparent 1px), linear-gradient(to bottom, #1e2733 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      },
    }),
    numeral
      ? h("div", {
          style: {
            position: "absolute", right: 56, bottom: 8, display: "flex", fontSize: 300, fontWeight: 600,
            letterSpacing: "-0.06em", lineHeight: 1, color: a, opacity: 0.16,
          },
        }, numeral)
      : null,
    h("div", { style: { display: "flex", alignItems: "center", gap: 20 } },
      h("div", {
        style: {
          display: "flex", alignItems: "center", justifyContent: "center", width: 56, height: 56,
          borderRadius: 12, border: "1px solid #1e2733", background: "#0d1117", color: "#5eead4",
          fontFamily: "Geist Mono", fontSize: 22,
        },
      }, "RH"),
      h("div", { style: { display: "flex", fontSize: 26, color: "#8b98a8" } }, "Rana Hammad Hussain · Journal"),
    ),
    h("div", { style: { display: "flex", flexDirection: "column", maxWidth: 980 } },
      h("div", { style: { display: "flex", fontFamily: "Geist Mono", fontSize: 22, letterSpacing: "0.2em", textTransform: "uppercase", color: a } }, eyebrow),
      h("div", { style: { display: "flex", marginTop: 20, fontSize: titleSize, fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1.04 } }, title),
      subtitle
        ? h("div", { style: { display: "flex", marginTop: 24, fontSize: 30, lineHeight: 1.35, color: "#8b98a8", maxWidth: 900 } }, subtitle)
        : null,
    ),
    h("div", { style: { display: "flex", fontFamily: "Geist Mono", fontSize: 20, color: "#8b98a8" } }, "ranahammad.me/journal"),
  );
}

async function write(file, element) {
  const res = new ImageResponse(element, { width: 1200, height: 630, fonts });
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
}

function formatDate(value) {
  const d = value instanceof Date ? value : new Date(value);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

fs.rmSync(path.join(OUT, "journal"), { recursive: true, force: true });
await write(path.join(OUT, "journal.png"), card({
  eyebrow: "Journal",
  title: journal.headline,
  subtitle: "Monthly logs and yearly reviews on engineering, AI, projects, learning and creative experiments.",
  tint: ["#5eead4", "#a78bfa"],
}));

let count = 0;
for (const year of fs.existsSync(LOGS) ? fs.readdirSync(LOGS).filter((d) => /^\d{4}$/.test(d)) : []) {
  for (const name of fs.readdirSync(path.join(LOGS, year)).filter((n) => n.endsWith(".md"))) {
    const { data } = matter(fs.readFileSync(path.join(LOGS, year, name), "utf8"));
    if (data.draft === true || typeof data.title !== "string") continue;
    const monthly = /^\d{4}-(\d{2})\.md$/.exec(name);
    const slug = monthly ? monthly[1] : "year-in-review";
    const month = monthly ? Number(monthly[1]) : 0;
    const kind = monthly ? `Monthly log · ${MONTHS[month - 1]} ${year}` : `Year in review · ${formatDate(data.date)}`;
    await write(path.join(OUT, "journal", `${year}-${slug}.png`), card({
      eyebrow: kind,
      title: data.title,
      subtitle: typeof data.subtitle === "string" ? data.subtitle : data.summary,
      numeral: monthly ? monthly[1] : year,
      tint: monthly ? MONTH_TINTS[month - 1] : ["#5eead4", "#a78bfa"],
    }));
    count++;
  }
}
console.log(`journal: ${count} link-preview image(s) in public/og/journal/`);
