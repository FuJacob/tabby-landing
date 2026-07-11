#!/usr/bin/env node
// Post-build help-center audit. Verifies that every registry entry rendered,
// carries its own metadata/version signal, appears in the sitemap, and does not
// link to a missing static route.

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const serverApp = join(root, ".next", "server", "app");

if (!existsSync(serverApp)) {
  console.error("Missing .next build output. Run `npm run build` before `npm run lint:help`.");
  process.exit(1);
}

const { HELP_ARTICLES, HELP_RELEASE_LABEL } = await import(
  new URL("../app/lib/help.ts", import.meta.url)
);

function walk(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}

function routeForHtml(file) {
  const local = relative(serverApp, file).split(sep).join("/");
  if (local === "index.html") return "/";
  return `/${local.replace(/\.html$/, "")}`;
}

const htmlFiles = walk(serverApp).filter((file) => file.endsWith(".html"));
const staticRoutes = new Set(htmlFiles.map(routeForHtml));
const sitemap = readFileSync(join(serverApp, "sitemap.xml.body"), "utf8");
const failures = [];

const helpHub = readFileSync(join(serverApp, "help.html"), "utf8");
for (const article of HELP_ARTICLES) {
  if (!helpHub.includes(`href="${article.path}"`)) {
    failures.push(`/help: missing article link ${article.path}`);
  }
}
if (!helpHub.includes('<link rel="canonical" href="https://cotabby.app/help"')) {
  failures.push("/help: missing canonical");
}

for (const article of HELP_ARTICLES) {
  const htmlPath = join(serverApp, `${article.path.slice(1)}.html`);
  if (!existsSync(htmlPath)) {
    failures.push(`${article.path}: no prerendered HTML`);
    continue;
  }

  const html = readFileSync(htmlPath, "utf8");
  const required = [
    `<link rel="canonical" href="https://cotabby.app${article.path}"`,
    `<meta property="og:type" content="article"`,
    `<meta name="twitter:title" content="${article.title}"`,
    "Applies to",
    HELP_RELEASE_LABEL,
    `<time dateTime="${article.updatedAt}"`,
  ];
  for (const marker of required) {
    if (!html.includes(marker)) failures.push(`${article.path}: missing ${marker}`);
  }

  if (!sitemap.includes(`<loc>https://cotabby.app${article.path}</loc>`)) {
    failures.push(`${article.path}: missing from sitemap`);
  }

  for (const match of html.matchAll(/href="(\/[^"]*)"/g)) {
    const href = match[1];
    const path = href.split(/[?#]/, 1)[0].replace(/\/$/, "") || "/";
    if (
      path.startsWith("/_next/") ||
      path.startsWith("/api/") ||
      path.startsWith("/release-notes/") ||
      /\.[a-z0-9]+$/i.test(path)
    ) {
      continue;
    }
    if (!staticRoutes.has(path)) failures.push(`${article.path}: broken internal link ${href}`);
  }
}

if (!sitemap.includes("<loc>https://cotabby.app/help</loc>")) {
  failures.push("/help: missing from sitemap");
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`help build ok (${HELP_ARTICLES.length} articles)`);
