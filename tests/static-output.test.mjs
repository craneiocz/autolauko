import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import test from 'node:test';

const output = resolve('dist');
const html = readFileSync(resolve(output, 'index.html'), 'utf8');
const towHtml = readFileSync(resolve(output, 'odtah-vozidel-brno/index.html'), 'utf8');
const contactHtml = readFileSync(resolve(output, 'kontakt/index.html'), 'utf8');
const tirePath = '/pneuservis-brno-cernovice/';
const tireHtml = readFileSync(resolve(output, 'pneuservis-brno-cernovice/index.html'), 'utf8');
const cookieHtml = readFileSync(resolve(output, 'cookies/index.html'), 'utf8');
const sitemapContent = readFileSync(resolve(output, 'sitemap.xml'), 'utf8') + readFileSync(resolve(output, 'sitemap-0.xml'), 'utf8');

test('discovery plugins generate linked sitemap and LLM files without the 404 page', () => {
  assert.equal(readFileSync(resolve(output, 'sitemap.xml'), 'utf8'), readFileSync(resolve(output, 'sitemap-index.xml'), 'utf8'));
  const llms = readFileSync(resolve(output, 'llms.txt'), 'utf8');
  assert.match(llms.trimStart(), /^# AUTO LAUKÓ/);
  for (const path of ['/', '/pneuservis-brno-cernovice/', '/odtah-vozidel-brno/', '/kontakt/', '/cookies/']) {
    assert.ok(sitemapContent.includes(`<loc>https://www.autolauko.cz${path}</loc>`));
    assert.ok(llms.includes(`https://www.autolauko.cz${path}`));
  }
  assert.doesNotMatch(sitemapContent + llms, /https:\/\/www\.autolauko\.cz\/404/);
  assert.ok(existsSync(resolve(output, 'llms-full.txt')));
});

test('every page offers analytics controls and Google maps load without consent', () => {
  for (const page of [html, tireHtml, towHtml, contactHtml, cookieHtml]) {
    assert.match(page, /data-cc="show-preferencesModal"/);
    assert.doesNotMatch(page, /<script[^>]+\ssrc="https:\/\/www\.googletagmanager\.com/);
    for (const [frame] of page.matchAll(/<iframe[^>]+>/g)) {
      assert.match(frame, /\ssrc="https:\/\/www\.google\.com\/maps/);
      assert.doesNotMatch(frame, /\shidden(?:\s|>)/);
      assert.match(frame, /loading="lazy"/);
    }
    assert.doesNotMatch(page, /data-map-src|data-map-placeholder|data-enable-map/);
    assert.doesNotMatch(page, /<a\b[^>]+href="\/?#o-nas"/);
  }
});

test('homepage contains the complete content before JavaScript runs', () => {
  assert.match(html, /<html[^>]+lang="cs"/);
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  for (const text of [
    'Autoservis a pneuservis v Brně-Černovicích', 'Servis a opravy vozidel', 'Příprava na STK',
    'Diagnostika', 'Klimatizace', 'Tažná zařízení', 'Přezutí pneumatik',
    'Často kladené otázky', 'Domluvme si termín', 'Mírová 795/40',
  ]) assert.ok(html.includes(text), `Missing static content: ${text}`);
  assert.match(html, /href="tel:\+420777801118"/);
  assert.match(html, /href="mailto:servis@autolauko.cz"/);
  assert.equal((html.match(/<details(?:\s|>)/g) ?? []).length, 3);
  assert.doesNotMatch(html, /<astro-island|id="root"|\/src\/main\.tsx|react-dom/);
});

test('metadata and discovery files use the www domain', () => {
  assert.match(html, /<link[^>]+rel="canonical"[^>]+href="https:\/\/www\.autolauko\.cz\/"/);
  const match = html.match(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/);
  assert.ok(match, 'Missing structured data');
  const business = JSON.parse(match[1]);
  assert.equal(business['@type'], 'AutoRepair');
  assert.equal(business.url, 'https://www.autolauko.cz/');
  assert.equal(readFileSync(resolve(output, 'CNAME'), 'utf8').trim(), 'www.autolauko.cz');
  assert.match(readFileSync(resolve(output, 'robots.txt'), 'utf8'), /Sitemap: https:\/\/www\.autolauko\.cz\/sitemap\.xml/i);
  assert.match(sitemapContent, /<loc>https:\/\/www\.autolauko\.cz\/<\/loc>/);
});

test('local assets and in-page links resolve in the static build', () => {
  for (const [, href] of html.matchAll(/href="#([^"\s]+)"/g)) {
    assert.ok(html.includes(`id="${href}"`), `Missing anchor target: ${href}`);
  }
  const assets = [...html.matchAll(/(?:src|href)="(\/(?!\/)[^"?#]+)(?:[^" ]*)"/g)];
  assert.ok(assets.length > 0);
  for (const [, asset] of assets) {
    const path = resolve(output, `.${decodeURIComponent(asset)}`);
    assert.ok(path.startsWith(output + sep));
    assert.ok(existsSync(path), `Missing asset: ${asset}`);
  }
  for (const image of html.matchAll(/<img\b[^>]*>/g)) {
    assert.match(image[0], /\balt="[^"]*"/);
    assert.match(image[0], /\bwidth="\d+"/);
    assert.match(image[0], /\bheight="\d+"/);
  }
  for (const [page, expectedPhotos] of [[html, 1], [tireHtml, 1], [towHtml, 3]]) {
    const photos = [...page.matchAll(/<img\b[^>]+src="(\/_astro\/(?:hero-garage-modern|vyvazeni-kol|odtah-hero-v3|prevoz-vozu|odtahovka-zepredu)\.[^"]+)"[^>]*>/g)];
    assert.equal(photos.length, expectedPhotos);
    for (const [tag, src] of photos) {
      assert.ok(existsSync(resolve(output, '.' + src)));
      assert.match(tag, /\bsizes="[^"]+"/);
      const candidates = tag.match(/\bsrcset="([^"]+)"/)?.[1].split(',');
      assert.ok(candidates?.length >= 3, 'Photos must offer multiple responsive sizes');
      for (const candidate of candidates) {
        const [path, width] = candidate.trim().split(/\s+/);
        assert.match(path, /^\/_astro\/[^/]+\.webp$/);
        assert.match(width, /^\d+w$/);
        assert.ok(existsSync(resolve(output, '.' + path)), `Missing responsive image: ${path}`);
      }
    }
  }
});

test('GitHub Pages has a standalone Czech 404 with noindex', () => {
  const notFound = readFileSync(resolve(output, '404.html'), 'utf8');
  assert.match(notFound, /lang="cs"/);
  assert.match(notFound, /name="robots" content="noindex"/);
  assert.match(notFound, /Tuhle stránku jsme nenašli/);
  assert.match(notFound, /href="\/"/);
});

test('pneuservis has its own static content, metadata and structured data', () => {
  assert.equal((tireHtml.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  assert.match(tireHtml, /<title>Pneuservis Brno – přezutí pneumatik v Černovicích/);
  assert.match(tireHtml, /rel="canonical" href="https:\/\/www\.autolauko\.cz\/pneuservis-brno-cernovice\/"/);
  assert.match(tireHtml, /property="og:url" content="https:\/\/www\.autolauko\.cz\/pneuservis-brno-cernovice\/"/);
  for (const text of ['Přezutí pneumatik', 'Geometrie kol', 'Jak návštěva probíhá', 'Můžu u vás nechat pneumatiky přes sezónu?', 'IČO: 17815240']) {
    assert.ok(tireHtml.includes(text), `Missing tire service content: ${text}`);
  }
  const schemas = [...tireHtml.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
  const service = schemas.find((schema) => schema['@type'] === 'Service');
  assert.equal(service.url, `https://www.autolauko.cz${tirePath}`);
  assert.deepEqual(service.areaServed, { '@type': 'City', name: 'Brno' });
  assert.equal(service.provider['@id'], schemas.find((schema) => schema['@type'] === 'AutoRepair')['@id']);
  const breadcrumbs = schemas.find((schema) => schema['@type'] === 'BreadcrumbList');
  assert.equal(breadcrumbs.itemListElement.at(-1).item, service.url);
  assert.match(tireHtml, /aria-current="page"/);
  assert.ok(html.includes(`href="${tirePath}"`));
  assert.ok(sitemapContent.includes(`<loc>https://www.autolauko.cz${tirePath}</loc>`));
  assert.doesNotMatch(tireHtml, /<astro-island|id="root"|name="robots" content="noindex"/);
});

test('internal links on all pages resolve to existing files and anchors', () => {
  const pages = new Map([['/', html], [tirePath, tireHtml], ['/kontakt/', contactHtml], ['/odtah-vozidel-brno/', towHtml], ['/cookies/', cookieHtml]]);
  for (const [pathname, page] of pages) {
    for (const [, href] of page.matchAll(/href="([^"]+)"/g)) {
      const url = new URL(href.replaceAll('&amp;', '&'), `https://www.autolauko.cz${pathname}`);
      if (url.origin !== 'https://www.autolauko.cz') continue;
      const target = resolve(output, `.${decodeURIComponent(url.pathname)}`, url.pathname.endsWith('/') ? 'index.html' : '');
      assert.ok(target.startsWith(output + sep));
      assert.ok(existsSync(target), `Missing link target on ${pathname}: ${href}`);
      if (url.hash) assert.ok(readFileSync(target, 'utf8').includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `Missing anchor on ${pathname}: ${href}`);
    }
  }
});

test('contact page has its own metadata, working contact links and company details', () => {
  assert.equal((contactHtml.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  assert.match(contactHtml, /<title>Kontakt – autoservis Brno-Černovice/);
  assert.match(contactHtml, /rel="canonical" href="https:\/\/www\.autolauko\.cz\/kontakt\/"/);
  assert.match(contactHtml, /href="tel:\+420777801118"/);
  assert.match(contactHtml, /href="mailto:servis@autolauko.cz"/);
  for (const text of ['Firemní údaje', '17815240', 'Mírová 795/40', 'Termín po telefonické domluvě']) assert.ok(contactHtml.includes(text));
  const map = contactHtml.match(/<iframe[^>]+>/)?.[0];
  assert.ok(map);
  assert.match(map, /title="Google mapa/);
  assert.match(map, /loading="lazy"/);
  const schemas = [...contactHtml.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
  const page = schemas.find((schema) => schema['@type'] === 'ContactPage');
  assert.equal(page.url, 'https://www.autolauko.cz/kontakt/');
  assert.equal(page.mainEntity['@id'], schemas.find((schema) => schema['@type'] === 'AutoRepair')['@id']);
  assert.equal(schemas.find((schema) => schema['@type'] === 'BreadcrumbList').itemListElement.at(-1).item, page.url);
  assert.ok(html.includes('href="/kontakt/"'));
  assert.ok(tireHtml.includes('href="/kontakt/"'));
  assert.ok(sitemapContent.includes('<loc>https://www.autolauko.cz/kontakt/</loc>'));
});

test('towing page has its own SEO, real photo exports and deferred gallery', () => {
  assert.equal((towHtml.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  assert.match(towHtml, /<title>Odtah vozidel Brno/);
  assert.match(towHtml, /rel="canonical" href="https:\/\/www\.autolauko\.cz\/odtah-vozidel-brno\/"/);
  assert.match(towHtml, /property="og:image" content="https:\/\/www\.autolauko\.cz\/images\/odtah\/odtah-hero-v3\.jpg"/);
  assert.match(towHtml, /href="tel:\+420777801118"/);
  const towPhotos = [...towHtml.matchAll(/<img\b[^>]+src="(\/_astro\/(?:odtah-hero-v3|prevoz-vozu|odtahovka-zepredu)\.[^"]+)"[^>]*>/g)];
  assert.equal(towPhotos.length, 3);
  for (const [imageTag, src] of towPhotos) {
    assert.ok(existsSync(resolve(output, '.' + src)));
    assert.match(imageTag, /alt="[^"]+"/);
    assert.match(imageTag, /width="\d+"/);
    assert.match(imageTag, /height="\d+"/);
  }
  assert.match(towPhotos[0][0], /fetchpriority="high"/);
  assert.doesNotMatch(towPhotos[0][0], /loading="lazy"/);
  for (const [tag] of towPhotos.slice(1)) assert.match(tag, /loading="lazy"/);
  const srcset = towPhotos[0][0].match(/srcset="([^"]+)"/)[1];
  for (const candidate of srcset.split(',')) assert.ok(existsSync(resolve(output, '.' + candidate.trim().split(/\s+/)[0])));
  const schemas = [...towHtml.matchAll(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
  const service = schemas.find((schema) => schema['@type'] === 'Service');
  assert.equal(service.url, 'https://www.autolauko.cz/odtah-vozidel-brno/');
  assert.deepEqual(service.areaServed, { '@type': 'City', name: 'Brno' });
  assert.equal(service.provider['@id'], schemas.find((schema) => schema['@type'] === 'AutoRepair')['@id']);
  assert.ok(html.includes('href="/odtah-vozidel-brno/"'));
  assert.ok(sitemapContent.includes('<loc>https://www.autolauko.cz/odtah-vozidel-brno/</loc>'));
  assert.equal((towHtml.match(/<details(?:\s|>)/g) ?? []).length, 3);
});
