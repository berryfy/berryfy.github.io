// 블로그 글의 외부 링크(본문 [글자](https://...)와 <LinkCard url="...">)마다 OG 정보(제목·설명·사이트 이름·이미지)를 한 번 읽어 저장한다.
// 본문 링크의 미리보기 카드와 <LinkCard>가 이 정보를 쓴다. 읽지 못한 링크는 주소에서 만든 간단한 정보로 남기고 다음 실행 때 다시 시도한다.
// 결과는 src/content/link-cards.json, 이미지는 public/images/blog/link-cards/에 WebP로 둔다.
// 빌드는 저장된 결과만 읽으므로 외부 사이트가 막혀도 배포가 실패하지 않는다.
//
// 사용: node scripts/fetch-link-cards.mjs           새 링크만 가져온다.
//       node scripts/fetch-link-cards.mjs --refresh 저장된 링크도 다시 가져온다.
// 이미지 변환에 cwebp가 필요하다. 글에서 빠진 링크의 정보와 이미지는 지운다.
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const contentDir = join(root, "src/content/blog");
const dataPath = join(root, "src/content/link-cards.json");
const imageDir = join(root, "public/images/blog/link-cards");
const imagePublicPath = "/images/blog/link-cards";
const refresh = process.argv.includes("--refresh");
const userAgent =
  "Mozilla/5.0 (compatible; BerryfyLinkCard/1.0; +https://berryfy.github.io/)";

const urls = new Set();
for (const file of readdirSync(contentDir, { recursive: true })) {
  if (!String(file).endsWith(".mdx")) continue;
  const source = readFileSync(join(contentDir, String(file)), "utf8");
  // 우리 사이트 주소는 글·게임 정보를 바로 쓰므로 외부 주소만 모은다.
  for (const match of source.matchAll(/<LinkCard\b[^>]*?\burl="([^"]+)"/g)) {
    if (/^https?:\/\//.test(match[1])) urls.add(match[1]);
  }
  // 주소 안의 괄호 한 겹(예: Flow_(video_game))까지 읽는다.
  for (const match of source.matchAll(
    /\]\((https?:\/\/(?:[^()\s]|\([^()\s]*\))+)\)/g,
  )) {
    urls.add(match[1]);
  }
}

const data = existsSync(dataPath)
  ? JSON.parse(readFileSync(dataPath, "utf8"))
  : {};

const decode = (text) =>
  text
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) =>
      String.fromCodePoint(parseInt(hex, 16)),
    )
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number(dec)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

// <meta property|name="key" content="..."> (속성 순서는 상관없다)
const metaTags = (html) => {
  const tags = {};
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    const key = /\b(?:property|name)\s*=\s*["']([^"']+)["']/i.exec(tag)?.[1];
    const content = /\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)')/i.exec(tag);
    if (key && content && !(key.toLowerCase() in tags)) {
      tags[key.toLowerCase()] = decode(content[1] ?? content[2]);
    }
  }
  return tags;
};

// WebP 헤더에서 가로·세로를 읽는다(VP8·VP8L·VP8X).
const webpSize = (buffer) => {
  const chunk = buffer.toString("ascii", 12, 16);
  if (chunk === "VP8X") {
    return {
      width: 1 + buffer.readUIntLE(24, 3),
      height: 1 + buffer.readUIntLE(27, 3),
    };
  }
  if (chunk === "VP8L") {
    const bits = buffer.readUInt32LE(21);
    return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
  }
  return {
    width: buffer.readUInt16LE(26) & 0x3fff,
    height: buffer.readUInt16LE(28) & 0x3fff,
  };
};

const saveImage = async (imageUrl, key) => {
  const response = await fetch(imageUrl, {
    headers: { "user-agent": userAgent },
    signal: AbortSignal.timeout(20000),
  });
  const type = response.headers.get("content-type") ?? "";
  if (!response.ok || !/image\/(png|jpe?g|webp)/.test(type)) {
    throw new Error(`image ${response.status} ${type}`);
  }
  const temp = mkdtempSync(join(tmpdir(), "link-card-"));
  try {
    const input = join(temp, "source");
    writeFileSync(input, Buffer.from(await response.arrayBuffer()));
    mkdirSync(imageDir, { recursive: true });
    const name = `${key}.webp`;
    const output = join(imageDir, name);
    execFileSync("cwebp", [
      "-quiet",
      "-m",
      "6",
      "-q",
      "80",
      "-resize",
      "720",
      "0",
      input,
      "-o",
      output,
    ]);
    return {
      src: `${imagePublicPath}/${name}`,
      ...webpSize(readFileSync(output)),
    };
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
};

const fetchCard = async (url) => {
  const response = await fetch(url, {
    headers: { "user-agent": userAgent, accept: "text/html" },
    redirect: "follow",
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`page ${response.status}`);
  if (!(response.headers.get("content-type") ?? "").includes("html")) {
    throw new Error(`not html: ${response.headers.get("content-type")}`);
  }
  const html = await response.text();
  const meta = metaTags(html);
  const pageTitle = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1];
  const card = {
    title:
      meta["og:title"] ??
      meta["twitter:title"] ??
      (pageTitle && decode(pageTitle)) ??
      url,
    description:
      meta["og:description"] ??
      meta["twitter:description"] ??
      meta.description ??
      "",
    siteName:
      meta["og:site_name"] ?? new URL(url).hostname.replace(/^www\./, ""),
    image: null,
    fetchedAt: new Date().toISOString().slice(0, 10),
  };
  const imageUrl =
    meta["og:image"] ?? meta["og:image:url"] ?? meta["twitter:image"];
  if (imageUrl) {
    const key = createHash("sha1").update(url).digest("hex").slice(0, 12);
    try {
      card.image = await saveImage(new URL(imageUrl, response.url).href, key);
    } catch (error) {
      console.warn(`  image skipped: ${error.message}`);
    }
  }
  return card;
};

// 페이지를 읽지 못했을 때 주소만으로 만드는 정보. 파일이면 파일 이름, 아니면 도메인을 제목으로 쓴다.
const fallbackCard = (url) => {
  const { hostname, pathname } = new URL(url);
  const site = hostname.replace(/^www\./, "");
  const last = decodeURIComponent(
    pathname.split("/").filter(Boolean).pop() ?? "",
  );
  return {
    title: /\.[a-z0-9]{2,4}$/i.test(last) ? last : site,
    description: "",
    siteName: site,
    image: null,
    fetchedAt: new Date().toISOString().slice(0, 10),
    failed: true,
  };
};

for (const url of urls) {
  // manual: true인 항목은 손으로 채운 정보라 다시 가져오지 않는다(봇 차단·PDF 등).
  if (data[url]?.manual) continue;
  if (data[url] && !data[url].failed && !refresh) continue;
  process.stdout.write(`${url}\n`);
  try {
    data[url] = await fetchCard(url);
    console.log(`  ${data[url].title}${data[url].image ? " (image)" : ""}`);
  } catch (error) {
    console.warn(`  failed: ${error.message} (card shows the address only)`);
    data[url] = fallbackCard(url);
  }
}

// 글에서 빠진 링크와 쓰이지 않는 이미지를 지운다.
for (const url of Object.keys(data)) if (!urls.has(url)) delete data[url];
const usedImages = new Set(
  Object.values(data).map((card) => card.image?.src.split("/").pop()),
);
if (existsSync(imageDir)) {
  for (const file of readdirSync(imageDir)) {
    if (!usedImages.has(file)) rmSync(join(imageDir, file));
  }
}
const sorted = Object.fromEntries(
  Object.entries(data).sort(([a], [b]) => a.localeCompare(b)),
);
writeFileSync(dataPath, `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`${Object.keys(sorted).length} link cards saved`);
