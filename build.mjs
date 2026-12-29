import { copyFileSync, mkdirSync, readFileSync, writeFileSync, readdirSync } from "node:fs";
import { dirname } from "node:path";

// Publish only reviewed files. Never copy the PHP tree, logs or local config.
const files = [
  "index.html", "main.js", "robots.txt", "sitemap.xml", "googlec72239b080d91b6b.html",
  "experience/index.html",
  ...["market-data-service", "poker-ai", "smart-task-manager"].map(p => `projects/${p}/index.html`),
  "assets/site-cursor.js", "assets/site-cursor.css", "assets/career-orbit.js",
  "assets/career-orbit.css", "assets/case-study.js", "assets/case-study.css",
  "images/logo.png", "images/me.jpeg", "images/rocket.webp", "images/black-hole.png",
  "diagrams/selected_build01.png", "diagrams/selected_build02.png",
  "docs/resume.pdf", "docs/transcript-nyu.pdf", "docs/transcript-bits.pdf",
];
const bot = "assets/portfolio-bot.js";
const allowed = new Set([...files, bot]);
mkdirSync("dist", { recursive: true });
for (const path of readdirSync("dist", {recursive:true, withFileTypes:true})) {
  const file = (path.parentPath + "/" + path.name).replaceAll("\\", "/").slice(5);
  if (!path.isDirectory() && !allowed.has(file)) throw Error("Unexpected output: " + file);
}
for (const file of files) {
  mkdirSync(dirname("dist/" + file), { recursive: true });
  copyFileSync(file, "dist/" + file);
}
const notes = Object.fromEntries(["experience", "projects", "professional-profile", "skills", "courses"]
  .map(name => [`/data/${name}.md`, readFileSync(`data/${name}.md`, "utf8")]));
writeFileSync("dist/" + bot, `(() => { const portfolioNotes = ${JSON.stringify(notes)};\n${readFileSync(bot, "utf8")}\n})();`);
