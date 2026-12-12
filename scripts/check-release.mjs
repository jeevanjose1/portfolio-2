import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const target = process.argv[2] || process.env.PORTFOLIO_URL;
assert(target, "Pass the production origin to pnpm smoke");
const { origin } = new URL(target);
const routes = [
  "/",
  "/about",
  "/work",
  "/work/flexicut",
  "/work/forumias",
  "/work/otaxi",
];

async function get(path, type, status = 200) {
  const response = await fetch(new URL(path, origin), {
    redirect: "error",
    signal: AbortSignal.timeout(15000),
  });
  assert.equal(response.status, status, path);
  assert(
    response.headers.get("content-type")?.startsWith(type),
    `Unexpected content type at ${path}`,
  );
  return response;
}

const sitemap = await (await get("/sitemap.xml", "application/xml")).text();
const robots = await (await get("/robots.txt", "text/plain")).text();
assert(
  robots.includes(`Sitemap: ${origin}/sitemap.xml`),
  "Check the production domain and indexing configuration",
);
assert(!robots.includes("Disallow: /"));
const pages = new Map();
const assets = new Set(["/icon.svg"]);
for (const path of routes) {
  const url = new URL(path, origin).href;
  assert(
    sitemap.includes(`<loc>${url}</loc>`),
    `Missing sitemap entry for ${url}`,
  );
  const html = await (await get(path, "text/html")).text();
  pages.set(path, html);
  assert.equal(
    html.match(/<h1\b/g)?.length,
    1,
    `Expected one primary heading on ${path}`,
  );
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert(
    canonical && new URL(canonical).href === url,
    `Incorrect canonical on ${path}`,
  );
  assert(
    html.includes(`property="og:image" content="${origin}/share-image"`),
    path,
  );
  assert(!/noindex|coming soon|personal photo placeholder/i.test(html), path);
  for (const [, src] of html.matchAll(/<img\b[^>]*? src="([^"]+)"/g)) {
    if (src.startsWith("/")) assets.add(src.replaceAll("&amp;", "&"));
  }
}

const resume = "/documents/Jeevan-Jose-Resume.pdf";
for (const [path, html] of pages) {
  for (const [, href] of html.matchAll(/<a\b[^>]*? href="([^"]+)"/g)) {
    const link = new URL(href, new URL(path, origin));
    if (link.origin !== origin || link.pathname === resume) continue;
    const destination = pages.get(link.pathname);
    assert(destination, `Unknown destination ${href} on ${path}`);
    if (link.hash)
      assert(destination.includes(`id="${link.hash.slice(1)}"`), href);
  }
}
for (const page of ["/", "/about"]) {
  assert(
    pages.get(page).includes(`href="${resume}"`),
    `Missing résumé on ${page}`,
  );
}
const pdf = await get(resume, "application/pdf");
assert.equal(pdf.headers.get("x-robots-tag"), "noindex");
assert.deepEqual(
  Buffer.from(await pdf.arrayBuffer()),
  await readFile(new URL(`../public${resume}`, import.meta.url)),
  "Résumé differs from the local copy",
);
await get("/share-image", "image/png");
for (const path of assets) await get(path, "image/");
await get("/work/not-a-project", "text/html", 404);
console.log(
  `Verified ${pages.size} pages, links, metadata, images, résumé and 404 handling at ${origin}.`,
);
