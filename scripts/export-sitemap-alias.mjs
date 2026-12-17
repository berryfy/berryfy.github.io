import { copyFileSync, readFileSync, writeFileSync } from "node:fs";

// Keep the Search Console URL byte-identical to the Next.js sitemap.
copyFileSync(
  new URL("../out/sitemap.xml", import.meta.url),
  new URL("../out/berryfy-sitemap.xml", import.meta.url),
);

// A plain URL list isolates retrieval problems from XML parsing.
const xml = readFileSync(
  new URL("../out/sitemap.xml", import.meta.url),
  "utf8",
);
const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) =>
  m[1].replaceAll("&amp;", "&"),
);
writeFileSync(
  new URL("../out/sitemap.txt", import.meta.url),
  urls.join("\n") + "\n",
);
