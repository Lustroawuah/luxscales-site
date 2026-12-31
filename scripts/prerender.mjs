import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const distDir = path.join(root, "dist");
const serverDir = path.join(root, "dist-server");
const serverEntry = path.join(serverDir, "prerender.js");
const SITE_URL = "https://luxscalesmarketing.com";

// Netlify serves prerendered directory pages at the trailing-slash URL
// (e.g. /blog/post/ returns 200, /blog/post 301-redirects there), so all
// canonical/og/sitemap URLs must use the trailing-slash form to match.
function urlFor(p) {
  return `${SITE_URL}${p.endsWith("/") ? p : p + "/"}`;
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function setTitle(html, title) {
  const tag = `<title>${escapeAttr(title).replace(/&quot;/g, '"')}</title>`;
  if (/<title>.*?<\/title>/i.test(html)) {
    return html.replace(/<title>.*?<\/title>/i, tag);
  }
  return html.replace("</head>", `    ${tag}\n  </head>`);
}

function upsertMeta(html, attribute, key, content) {
  const tag = `<meta ${attribute}="${key}" content="${escapeAttr(content)}" />`;
  const pattern = new RegExp(`<meta\\s+[^>]*${attribute}="${key}"[^>]*>`, "i");
  if (pattern.test(html)) return html.replace(pattern, tag);
  return html.replace("</head>", `    ${tag}\n  </head>`);
}

function setCanonical(html, path) {
  const href = urlFor(path);
  const tag = `<link rel="canonical" href="${escapeAttr(href)}" />`;
  if (/<link\s+[^>]*rel="canonical"[^>]*>/i.test(html)) {
    return html.replace(/<link\s+[^>]*rel="canonical"[^>]*>/i, tag);
  }
  return html.replace("</head>", `    ${tag}\n  </head>`);
}

function applySeo(html, route) {
  const url = urlFor(route.path);
  html = setTitle(html, route.title);
  html = upsertMeta(html, "name", "description", route.description);
  html = upsertMeta(html, "name", "robots", "index, follow");
  html = setCanonical(html, route.path);
  html = upsertMeta(html, "property", "og:type", route.type);
  html = upsertMeta(html, "property", "og:url", url);
  html = upsertMeta(html, "property", "og:title", route.title);
  html = upsertMeta(html, "property", "og:description", route.description);
  html = upsertMeta(html, "property", "og:image", route.image);
  html = upsertMeta(html, "name", "twitter:title", route.title);
  html = upsertMeta(html, "name", "twitter:description", route.description);
  html = upsertMeta(html, "name", "twitter:image", route.image);
  if (route.type === "article") {
    html = upsertMeta(html, "property", "article:published_time", route.publishedTime ?? "");
    html = upsertMeta(html, "property", "article:modified_time", route.modifiedTime ?? "");
    html = upsertMeta(html, "property", "article:section", route.section ?? "");
  }
  return html;
}

const templatePath = path.join(distDir, "index.html");
const template = fs.readFileSync(templatePath, "utf8");
const { renderRoute, getPrerenderRoutes } = await import(pathToFileURL(serverEntry).href);

const routes = getPrerenderRoutes();
for (const route of routes) {
  const body = renderRoute(route.path);
  if (!body || body.trim().length < 200) {
    throw new Error(`Prerender produced suspiciously little HTML for ${route.path}`);
  }
  let html = applySeo(template, route);
  if (!html.includes('<div id="root"></div>')) {
    throw new Error("Template is missing the #root mount point");
  }
  html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);

  const outputPath =
    route.path === "/"
      ? path.join(distDir, "index.html")
      : path.join(distDir, route.path, "index.html");
  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, html);
  console.log(`prerendered ${route.path} -> ${path.relative(root, outputPath)}`);
}

fs.rmSync(serverDir, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} routes.`);
