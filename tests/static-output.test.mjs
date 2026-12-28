import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import test from 'node:test';

const output = resolve('dist');
const html = readFileSync(resolve(output, 'index.html'), 'utf8');
const sitemap = readFileSync(resolve(output, 'sitemap.xml'), 'utf8') + readFileSync(resolve(output, 'sitemap-0.xml'), 'utf8');

test('only the homepage is published and discovery files contain no retired pages', () => {
  const llms = readFileSync(resolve(output, 'llms.txt'), 'utf8');
  assert.match(llms.trimStart(), /^# AUTO LAUKÓ/);
  assert.ok(existsSync(resolve(output, 'llms-full.txt')));
  assert.equal(readFileSync(resolve(output, 'sitemap.xml'), 'utf8'), readFileSync(resolve(output, 'sitemap-index.xml'), 'utf8'));
  assert.ok(sitemap.includes('<loc>https://www.autolauko.cz/</loc>'));
  for (const path of ['kontakt', 'cookies', 'pneuservis-brno-cernovice', 'odtah-vozidel-brno']) {
    assert.ok(!existsSync(resolve(output, path)), `Retired page still published: ${path}`);
    assert.ok(!(sitemap + llms).includes(`https://www.autolauko.cz/${path}/`));
  }
  assert.doesNotMatch(sitemap + llms, /https:\/\/www\.autolauko\.cz\/404/);
});

test('homepage provides phone, towing and service without a workshop location', () => {
  assert.match(html, /<html[^>]+lang="cs"/);
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  for (const text of ['Odtah vozidel', 'Autoservis', 'Pneuservis', 'Brno-Černovice', 'Přezutí pneumatik', '+420 777 801 118', 'Diagnostika'.toLowerCase(), 'příprava na STK']) assert.ok(html.includes(text), `Missing content: ${text}`);
  assert.match(html, /href="tel:\+420777801118"/);
  assert.match(html, /href="mailto:servis@autolauko.cz"/);
  assert.doesNotMatch(html, /Mírová|795\/40|618 00|<iframe|PostalAddress|streetAddress|provozovn/i);
  assert.doesNotMatch(readFileSync(resolve(output, 'llms-full.txt'), 'utf8'), /Mírová|795\/40|618 00/i);
  assert.doesNotMatch(html, /<astro-island|id="root"|react-dom/);
});

test('metadata describes current services without a physical address', () => {
  assert.match(html, /<title>Odtah vozidel Brno \| AUTO LAUKÓ – Brno-Černovice/);
  assert.match(html, /rel="canonical" href="https:\/\/www\.autolauko\.cz\/"/);
  const match = html.match(/<script[^>]+type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/);
  assert.ok(match);
  const business = JSON.parse(match[1]);
  assert.equal(business['@type'], 'AutoRepair');
  assert.equal(business.telephone, '+420777801118');
  assert.equal(business.address, undefined);
  assert.ok(business.areaServed.some(area => area.name === 'Brno-Černovice'));
  for (const offer of business.hasOfferCatalog.itemListElement) {
    assert.deepEqual(offer.itemOffered.areaServed, business.areaServed);
    const anchor = new URL(offer.itemOffered.url).hash.slice(1);
    assert.ok(html.includes(`id="${anchor}"`));
  }
  assert.match(html, /<h1\b[^>]*>Odtah vozidel <span[^>]*>Brno<\/span><\/h1>/);
  assert.match(html, /name="description" content="Odtah vozidel Brno[^"]*Černovic[^"]*autoservis a pneuservis/);
  assert.equal(business.hasOfferCatalog.itemListElement.length, 3);
  assert.equal(business.hasOfferCatalog.itemListElement[0].itemOffered.serviceType, 'Odtah a převoz vozidel');
  assert.equal(readFileSync(resolve(output, 'CNAME'), 'utf8').trim(), 'www.autolauko.cz');
  assert.match(readFileSync(resolve(output, 'robots.txt'), 'utf8'), /Sitemap: https:\/\/www\.autolauko\.cz\/sitemap\.xml/i);
});

test('local assets, links and anchors resolve', () => {
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    const url = new URL(href.replaceAll('&amp;', '&'), 'https://www.autolauko.cz/');
    if (url.origin !== 'https://www.autolauko.cz') continue;
    const target = resolve(output, `.${decodeURIComponent(url.pathname)}`, url.pathname.endsWith('/') ? 'index.html' : '');
    assert.ok(target.startsWith(output + sep));
    assert.ok(existsSync(target), `Missing link: ${href}`);
    if (url.hash) assert.ok(readFileSync(target, 'utf8').includes(`id="${url.hash.slice(1)}"`));
  }
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    assert.match(tag, /\balt="[^"]*"/);
    assert.match(tag, /\bwidth="\d+"/);
    assert.match(tag, /\bheight="\d+"/);
    const src = tag.match(/\bsrc="([^"]+)"/)[1];
    assert.ok(existsSync(resolve(output, '.' + src)));
  }
  const photo = html.match(/<img\b[^>]+src="\/_astro\/odtah-hero-v3\.[^>]+>/)?.[0];
  assert.ok(photo);
  assert.match(photo, /fetchpriority="high"/);
  assert.match(photo, /\bsizes="[^"]+"/);
  const candidates = photo.match(/\bsrcset="([^"]+)"/)[1].split(',');
  assert.ok(candidates.length >= 3);
  for (const candidate of candidates) assert.ok(existsSync(resolve(output, '.' + candidate.trim().split(/\s+/)[0])));
});

test('homepage ships without cookie controls or analytics scripts', () => {
  assert.doesNotMatch(html, /cookies|data-cc|autolauko_consent|googletagmanager|google-analytics/i);
  const bundles = readdirSync(resolve(output, '_astro')).filter(name => name.endsWith('.js')).map(name => readFileSync(resolve(output, '_astro', name), 'utf8')).join('');
  assert.doesNotMatch(bundles, /autolauko_consent|googletagmanager|google-analytics|show-preferencesModal/i);
});

test('GitHub Pages retains a standalone Czech 404', () => {
  const notFound = readFileSync(resolve(output, '404.html'), 'utf8');
  assert.match(notFound, /lang="cs"/);
  assert.match(notFound, /name="robots" content="noindex"/);
  assert.match(notFound, /Tuhle stránku jsme nenašli/);
  assert.match(notFound, /href="\/"/);
});
