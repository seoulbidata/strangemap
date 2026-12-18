// Run after an indexable Next.js production build.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { XMLParser } from "fast-xml-parser";

const read = file => readFileSync(`.next/server/app/${file}`, "utf8");
const entries = new XMLParser().parse(read("sitemap.xml.body")).urlset.url;
const paths = new Set(entries.map(entry => new URL(entry.loc).pathname));
assert.equal(paths.size, entries.length, "Duplicate URL");
const links = new Map();
const titles = new Set();
let images = 0;
for (const entry of entries) {
  const { pathname } = new URL(entry.loc);
  const html = read((pathname === "/" ? "index" : pathname.slice(1)) + ".html");
  assert.ok(html.includes('<meta name="robots" content="index, follow"'), pathname);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.equal(new URL(canonical).href, entry.loc);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert.ok(title && !titles.has(title), pathname);
  titles.add(title);
  assert.match(html, /<h1[ >]/, pathname);
  const banners = [...html.matchAll(/<ins\b[^>]*data-ad-slot="4148795157"[^>]*>/g)];
  assert.equal(banners.length, pathname === "/" ? 0 : 1, `Unexpected banner count: ${pathname}`);
  if (banners.length) {
    assert.match(banners[0][0], /data-ad-format="horizontal"/, pathname);
  }
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/gs)]
    .flatMap(match => JSON.parse(match[1]));
  assert.ok(schemas.length, pathname);
  if (pathname === "/spots/gyeongbokgung-palace") {
    assert.ok(!schemas.some(schema => schema.isAccessibleForFree === true));
  }
  links.set(pathname, [...html.matchAll(/<a [^>]*?href="(\/[^"#?]*)/g)].map(match => match[1]));
  for (const image of [entry["image:image"] ?? []].flat()) {
    const file = decodeURIComponent(new URL(image["image:loc"]).pathname);
    assert.ok(existsSync("public" + file), file);
    images++;
  }
}
// Search Console에서 노출이 확인된 명소에서 미색인 후보로 이어지는 링크 검증.
for (const [from, to] of [
  ["/spots/jamsu-bridge", "/spots/banpo-bridge-moonlight-rainbow-fountain"],
  ["/spots/mapo-bridge", "/spots/yeouido-hangang-park-water-light-square"],
  ["/spots/seoul-botanic-park", "/spots/seonyudo-park"],
  ["/congestion", "/spots/gyeongbokgung-palace"],
  ["/congestion", "/spots/seoul-forest"],
]) {
  assert.ok(links.get(from)?.includes(to), `${from} -> ${to}`);
}
for (const [from, targets] of links) {
  for (const target of targets) {
    if (/^\/(spots|courses)\//.test(target)) {
      assert.ok(paths.has(target), `Broken content link: ${from} -> ${target}`);
    }
  }
}
assert.doesNotMatch(read("privacy.html"), /<ins\b[^>]*data-ad-slot=/);
assert.doesNotMatch(read("_not-found.html"), /<ins\b[^>]*data-ad-slot=/);
assert.match(read("index.html"), /name="google-adsense-account" content="ca-pub-7327215771002130"/);
assert.match(readFileSync("public/ads.txt", "utf8"), /google\.com, pub-7327215771002130, DIRECT, f08c47fec0942fa0/);
const reached = new Set(["/"]);
for (const page of reached) {
  for (const target of links.get(page)) {
    if (paths.has(target)) reached.add(target);
  }
}
assert.deepEqual(reached, paths);
console.log(`Checked ${paths.size} pages and ${images} sitemap images`);
