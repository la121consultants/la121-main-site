// Runs after the build. Gives each public page its own HTML file with its own title,
// description and (for the new pages) content, so Google and link previews see the right thing.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import path from "node:path";

const dist = path.resolve("dist");
const server = path.resolve("dist-prerender");
const { pages, render, SITE } = await import(pathToFileURL(path.join(server, "prerender.js")).href);
const template = await readFile(path.join(dist, "index.html"), "utf8");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const swap = (html, find, value) => {
  if (!find.test(html)) throw new Error(`index.html is missing ${find}`);
  return html.replace(find, () => value);
};

// Any other address (admin, dashboard, mistyped links) gets the empty app.
await writeFile(path.join(dist, "app.html"), swap(template, /<\/head>/, `<meta name="robots" content="noindex" />\n  </head>`));

for (const page of pages) {
  const url = SITE + page.path;
  let html = template;
  html = swap(html, /<title>.*?<\/title>/s, `<title>${esc(page.title)}</title>`);
  html = swap(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${esc(page.description)}" />`);
  html = swap(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(page.title)}" />`);
  html = swap(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(page.description)}" />`);
  html = swap(html, /<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  html = swap(html, /<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  if (page.prerender) {
    const body = render(page.path);
    if (!body.includes("<h1")) throw new Error(`${page.path} rendered without a heading`);
    html = swap(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
  }
  const dir = path.join(dist, page.path);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "index.html"), html);
}

await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${SITE}${p.path}</loc></url>`)
    .join("\n")}\n</urlset>\n`,
);
await rm(server, { recursive: true });
console.log(`Wrote ${pages.length} pages`);
