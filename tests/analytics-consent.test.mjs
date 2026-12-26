import assert from 'node:assert/strict';
import test from 'node:test';
import { createAnalyticsController, MEASUREMENT_ID } from '../src/lib/analytics.js';

function fixture(hostname = 'www.autolauko.cz') {
  const scripts = [];
  let reloads = 0;
  const win = { location: { hostname, origin: `https://${hostname}`, pathname: '/kontakt/', search: '?email=private', hash: '#secret', reload() { reloads++; } } };
  const doc = { referrer: 'https://example.com/stranka?private=value#secret', createElement() { return {}; }, head: { appendChild(tag) { scripts.push(tag); } } };
  return { win, scripts, reloads: () => reloads, controller: createAnalyticsController(win, doc) };
}

test('no tag, config or event is sent before consent or after rejection', () => {
  const f = fixture();
  f.controller.trackLink('tel:+420777801118');
  f.controller.updateConsent(false);
  assert.equal(f.scripts.length, 0);
  assert.equal(f.win[`ga-disable-${MEASUREMENT_ID}`], true);
  assert.deepEqual(Array.from(f.win.dataLayer[0]), ['consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  }]);
  assert.equal(f.win.dataLayer.length, 1);
});

test('consent loads one GA4 tag and strips query strings from page and referrer', () => {
  const f = fixture();
  f.controller.updateConsent(true);
  f.controller.updateConsent(true);
  assert.equal(f.scripts.length, 1);
  assert.equal(f.scripts[0].src, `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`);
  const config = f.win.dataLayer.find(command => command[0] === 'config')[2];
  assert.equal(config.page_location, 'https://www.autolauko.cz/kontakt/');
  assert.equal(config.page_referrer, 'https://example.com/stranka');
  assert.equal(config.allow_google_signals, false);
  assert.equal(config.allow_ad_personalization_signals, false);
});

test('withdrawal disables measurement before reloading and blocks further events', () => {
  const f = fixture();
  f.controller.updateConsent(true);
  f.controller.trackLink('tel:+420777801118');
  assert.equal(f.win.dataLayer.at(-1)[1], 'contact_click');
  f.controller.updateConsent(false);
  const count = f.win.dataLayer.length;
  f.controller.trackLink('mailto:servis@autolauko.cz');
  assert.equal(f.win.dataLayer.length, count);
  assert.equal(f.win[`ga-disable-${MEASUREMENT_ID}`], true);
  assert.equal(f.reloads(), 1);
});

test('local previews never load the production tag even after acceptance', () => {
  for (const host of ['localhost', '127.0.0.1']) {
    const f = fixture(host);
    f.controller.updateConsent(true);
    f.controller.trackLink('tel:+420777801118');
    assert.equal(f.scripts.length, 0);
    assert.equal(f.win.dataLayer.length, 1);
  }
});
