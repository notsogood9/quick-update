import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
const base = process.env.TEST_BASE_URL || 'http://127.0.0.1:3100';
const canonicalOrigin = process.env.NEXT_PUBLIC_SITE_URL;
assert.ok(canonicalOrigin, 'Set NEXT_PUBLIC_SITE_URL to the origin used for the build');
const redirects = JSON.parse(await readFile(new URL('../redirects.json', import.meta.url), 'utf8'));
const destinations = new Set(redirects.map(rule => rule.destination));
assert.equal(destinations.size, 4, 'Each old service has a distinct destination');
for (const rule of redirects) {
  assert.ok(!redirects.some(other => other.source === rule.destination), 'No redirect chains in mapping');
  for (const suffix of ['', '?utm_source=redirect-check&quote=toner']) {
    const response = await fetch(base + rule.source + suffix, { redirect: 'manual' });
    assert.equal(response.status, 308, `${rule.source}: permanent 308`);
    const target = new URL(response.headers.get('location'), base);
    assert.equal(target.pathname, rule.destination);
    assert.equal(target.search, suffix);
    const destination = await fetch(base + target.pathname + target.search, { redirect: 'manual' });
    assert.equal(destination.status, 200, `${rule.destination}: destination must not redirect`);
  }
  // Next's normal trailing-slash cleanup may precede the service redirect.
  const slash = await fetch(base + rule.source + '/');
  assert.equal(slash.status, 200); assert.equal(new URL(slash.url).pathname, rule.destination);
  console.log(`PASS 308 ${rule.source} -> ${rule.destination}; queries retained; slash resolves`);
}
const sitemapResponse = await fetch(base + '/sitemap.xml');
assert.equal(sitemapResponse.status, 200);
const sitemap = await sitemapResponse.text();
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.equal(urls.length, 18); assert.equal(new Set(urls).size, urls.length);
const pages = new Map();
for (const url of urls) {
  const parsed = new URL(url); assert.equal(parsed.origin, new URL(canonicalOrigin).origin);
  assert.ok(!redirects.some(rule => rule.source === parsed.pathname), 'Legacy URL excluded from sitemap');
  const response = await fetch(base + parsed.pathname, { redirect: 'manual' }); assert.equal(response.status, 200, parsed.pathname);
  const html = await response.text(); pages.set(parsed.pathname, html);
  const canonical = html.match(/<link[^>]*rel="canonical"[^>]*href="([^"]+)"/);
  assert.ok(canonical, `Missing canonical for ${parsed.pathname}`);
  assert.equal(new URL(canonical[1]).href, new URL(url).href, `Canonical for ${parsed.pathname}`);
  assert.ok(/<meta name="description" content="[^"]+"/.test(html), `Description ${parsed.pathname}`);
  assert.equal([...html.matchAll(/<h1(?:\s|>)/g)].length, 1, `One main heading ${parsed.pathname}`);
  assert.ok(!html.includes('ISO Certified') && !html.includes('ISO 9001:2015 Certified'));
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(match[1]);
}
const titles = [...pages.values()].map(html => html.match(/<title>(.*?)<\/title>/)?.[1]);
assert.equal(new Set(titles).size, urls.length, 'Unique titles');
assert.ok(pages.get('/').includes('Printer Rental, Cartridge Refilling &amp; IT Services in Vadodara'), 'Main heading is in initial HTML');
const robots = await (await fetch(base + '/robots.txt')).text();
assert.ok(robots.includes('Allow: /')); assert.ok(robots.includes(new URL('/sitemap.xml', canonicalOrigin).href));
const checked = new Set();
for (const [path, html] of pages) {
  for (const match of html.matchAll(/<a\b[^>]*href="([^"]*)"/g)) {
    const href = match[1].replaceAll('&amp;', '&');
    assert.notEqual(href, '#', `Inert link on ${path}`);
    if (!href.startsWith('/') || href.startsWith('//')) continue;
    const target = new URL(href, base); if (target.pathname.startsWith('/_next/')) continue;
    if (!checked.has(target.pathname)) {
      const response = await fetch(base + target.pathname, { redirect: 'manual' });
      assert.equal(response.status, 200, `Internal link ${path} -> ${href}`); checked.add(target.pathname);
    }
    if (target.hash && pages.has(target.pathname)) assert.ok(pages.get(target.pathname).includes(`id="${target.hash.slice(1)}"`), `Anchor ${href}`);
  }
}
for (const path of ['/does-not-exist', '/services/service5', '/blog/999', '/blog/__proto__']) {
  const response = await fetch(base + path); assert.equal(response.status, 404, `Unknown route ${path}`);
}
console.log(`PASS ${urls.length} sitemap pages, titles, canonical URLs, headings, JSON-LD, internal links, robots and 404s`);
