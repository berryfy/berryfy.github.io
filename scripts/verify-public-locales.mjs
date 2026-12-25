import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..", "out");
const read = (path) => readFileSync(resolve(root, path), "utf8");
const sitemap = read("sitemap.xml");
for (const alias of ["berryfy-sitemap.xml", "sitemap.txt"]) {
  assert(!existsSync(resolve(root, alias)), "Unexpected sitemap: " + alias);
}
const gameDetails = readdirSync(resolve(root, "games"), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => "games/" + entry.name + "/");
const pages = ["", "more-apps/", "games/", ...gameDetails];
const origin = "https://berryfy.github.io/";
const codes = new Set(["en", "ko", "ja", "zh-TW", "id"]);
for (const [, code] of sitemap.matchAll(/hreflang="([^"]+)"/g)) {
  if (code !== "x-default") codes.add(code);
}
const pathFor = (code, page) =>
  (code === "en" ? "" : code.toLowerCase() + "/") + page;
const appCount = (read("more-apps/index.html").match(/<h2\b/g) ?? []).length;
assert(appCount > 0);
for (const page of pages) {
  for (const code of codes) {
    const path = pathFor(code, page);
    const html = read(path + "index.html").split("</html>")[0];
    assert(html.includes('<html lang="' + code + '"'), path + " lang");
    assert(
      html.includes('rel="canonical" href="' + origin + path + '"'),
      path + " canonical",
    );
    const rows = sitemap
      .split("<url>")
      .filter((row) => row.includes("<loc>" + origin + path + "</loc>"));
    assert.equal(rows.length, 1, path + " sitemap");
    for (const other of codes) {
      const target = pathFor(other, page);
      assert(
        rows[0].includes(
          'hreflang="' + other + '" href="' + origin + target + '"',
        ),
        path + " sitemap " + other,
      );
      assert(
        html.includes(
          'hrefLang="' + other + '" href="' + origin + target + '"',
        ),
        path + " alternate " + other,
      );
      assert(html.includes('href="/' + target + '"'), path + " menu " + other);
    }
    for (const [, image] of html.matchAll(/<img [^>]*src="\/([^"]+)"/g)) {
      assert(existsSync(resolve(root, image)), path + " image " + image);
    }
    if (page === "") {
      const play = html
        .split('aria-labelledby="products-game-title"')[1]
        ?.split("</section>")[0];
      assert(play, path + " Play section");
      const links = Array.from(play.matchAll(/href="([^"]+)"/g), (match) =>
        match[1].replaceAll("&amp;", "&"),
      );
      assert.equal(links.length, new Set(links).size, path + " unique games");
      for (const detail of gameDetails) {
        assert(
          links.includes("/" + pathFor(code, detail)),
          path + " Play " + detail,
        );
      }
      const data = JSON.parse(
        html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1],
      );
      const games = data["@graph"].find(
        (item) => item["@type"] === "ItemList",
      ).itemListElement;
      assert.deepEqual(
        games.map((item) => item.url),
        links.map((href) => new URL(href, origin).href),
        path + " game metadata",
      );
      for (const game of games) {
        const icon = new URL(game.image).pathname;
        assert(
          play.includes(icon) &&
            html.split("animate-marquee")[1]?.split("</ul>")[0].includes(icon),
          path + " game icon " + icon,
        );
      }
    }
    if (page === "more-apps/") {
      assert.equal(
        (html.match(/<h2\b/g) ?? []).length,
        appCount,
        path + " app count",
      );
      assert(html.includes("&amp;hl=" + code + '"'), path + " Google Play");
    }
  }
}
console.log(
  "PASS",
  pages.length * codes.size,
  "localized pages,",
  appCount,
  "apps per locale",
);

// The HTML verification token is not a page. Every other document outside
// the sitemap must explicitly opt out of indexing.
const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
assert.equal(urls.length, new Set(urls).size, "Duplicate sitemap URL");
const indexable = new Set(
  urls.map((url) => new URL(url).pathname.slice(1) + "index.html"),
);
assert.equal(indexable.size, pages.length * codes.size);
const titles = new Set();
let excluded = 0;
for (const path of readdirSync(root, { recursive: true })) {
  if (!path.endsWith(".html") || /^google[a-f0-9]+\.html$/.test(path)) continue;
  const head = read(path).split("</head>")[0];
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(head);
  assert.equal(noindex, !indexable.has(path), path + " indexing");
  if (noindex) {
    excluded++;
    continue;
  }
  const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
  assert(title && !titles.has(title), path + " unique title");
  titles.add(title);
  assert.match(head, /<meta name="description" content="[^"]+"/, path);
  if (gameDetails.some((detail) => path.endsWith(detail + "index.html"))) {
    const json = read(path).match(
      /<script type="application\/ld\+json">([^<]+)<\/script>/,
    );
    assert(json, path + " JSON-LD");
    const graph = JSON.parse(json[1])["@graph"];
    assert.equal(
      graph.find((x) => x["@type"] === "VideoGame").url,
      origin + path.slice(0, -10),
    );
    assert.equal(
      graph.find((x) => x["@type"] === "BreadcrumbList").itemListElement.length,
      2,
    );
  }
}
assert.equal(titles.size, indexable.size);
console.log("PASS", titles.size, "unique titles,", excluded, "noindex pages");
