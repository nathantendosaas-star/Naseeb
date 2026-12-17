import { readFile, access } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const publicDir = path.join(root, "public");
const siteUrl = "https://masembe.vercel.app";
const manifestPath = path.join(publicDir, "knowledge", "manifest.json");
const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const errors = [];
const titles = new Set();
const routes = new Set(manifest.map((entry) => entry.path));

function fail(route, message) {
  errors.push(`${route}: ${message}`);
}

for (const entry of manifest) {
  if (!entry.path.startsWith("/knowledge/")) {
    fail(entry.path, "manifest route must be inside /knowledge/");
    continue;
  }
  if (!entry.path.endsWith("/")) fail(entry.path, "route must use a trailing slash");
  if (titles.has(entry.title)) fail(entry.path, `duplicate manifest title: ${entry.title}`);
  titles.add(entry.title);

  const filePath = path.join(publicDir, entry.path.slice(1), "index.html");
  let html;
  try {
    html = await readFile(filePath, "utf8");
  } catch {
    fail(entry.path, "standalone HTML file is missing");
    continue;
  }

  const title = html.match(/<title>([^<]+)<\\/title>/i)?.[1]?.trim();
  const description = html.match(/<meta\\s+name=["']description["']\\s+content=["']([^"']+)["']/i)?.[1]?.trim();
  const canonical = html.match(/<link\\s+rel=["']canonical["']\\s+href=["']([^"']+)["']/i)?.[1]?.trim();
  const robots = html.match(/<meta\\s+name=["']robots["']\\s+content=["']([^"']+)["']/i)?.[1]?.toLowerCase();
  const h1Count = (html.match(/<h1(?:\\s|>)/gi) || []).length;

  if (!title) fail(entry.path, "missing unique title tag");
  if (!description || description.length < 50) fail(entry.path, "missing or very short meta description");
  if (canonical !== siteUrl + entry.path) fail(entry.path, `canonical must equal ${siteUrl + entry.path}`);
  if (!robots || !robots.includes("index") || !robots.includes("follow") || robots.includes("noindex")) {
    fail(entry.path, "robots directive must allow index,follow");
  }
  if (h1Count !== 1) fail(entry.path, `expected exactly one H1, found ${h1Count}`);
  if (!/<meta\\s+property=["']og:title["']/i.test(html)) fail(entry.path, "missing Open Graph title");
  if (!/<meta\\s+property=["']og:description["']/i.test(html)) fail(entry.path, "missing Open Graph description");

  const jsonLdBlocks = [...html.matchAll(/<script\\s+type=["']application\\/ld\\+json["']>([\\s\\S]*?)<\\/script>/gi)];
  if (jsonLdBlocks.length === 0) fail(entry.path, "missing structured data");
  for (const [, block] of jsonLdBlocks) {
    try { JSON.parse(block); } catch { fail(entry.path, "invalid JSON-LD structured data"); }
  }

  for (const [, href] of html.matchAll(/href=["'](\\/knowledge\\/[^"'?#]*)(?:[?#][^"']*)?["']/gi)) {
    const linkedRoute = href.endsWith("/") ? href : href + "/";
    if (!routes.has(linkedRoute)) fail(entry.path, `internal Knowledge Hub link is not in manifest: ${href}`);
  }
}

const sitemap = await readFile(path.join(publicDir, "sitemap.xml"), "utf8");
for (const route of routes) {
  if (!sitemap.includes(siteUrl + route)) fail(route, "missing from source sitemap.xml");
}
const robotsTxt = await readFile(path.join(publicDir, "robots.txt"), "utf8");
if (!/Allow:\\s*\\/knowledge\\//i.test(robotsTxt)) fail("robots.txt", "missing explicit Allow: /knowledge/ rule");
if (!new RegExp(`Sitemap:\\s*${siteUrl.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&")}\\/sitemap\\.xml`, "i").test(robotsTxt)) {
  fail("robots.txt", "sitemap directive does not point to the published sitemap");
}

if (errors.length) {
  console.error("Knowledge Hub validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log(`Knowledge Hub validation passed: ${manifest.length} standalone pages, metadata, JSON-LD, internal links, robots policy and sitemap coverage.`);
}
