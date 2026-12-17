import { copyFileSync } from "node:fs";

// Keep the Search Console URL byte-identical to the Next.js sitemap.
copyFileSync(
  new URL("../out/sitemap.xml", import.meta.url),
  new URL("../out/berryfy-sitemap.xml", import.meta.url),
);
