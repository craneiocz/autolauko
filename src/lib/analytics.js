export const MEASUREMENT_ID = 'G-FN5S2C0VKD';

// Basic consent mode: no Google script or request until analytics is accepted.
export function createAnalyticsController(win, doc) {
  let started = false;
  let allowed = false;
  const disableKey = `ga-disable-${MEASUREMENT_ID}`;
  win.dataLayer = win.dataLayer || [];
  win.gtag = function () { win.dataLayer.push(arguments); };
  win.gtag('consent', 'default', {
    analytics_storage: 'denied', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied',
  });
  win[disableKey] = true;

  function updateConsent(granted) {
    allowed = granted;
    win[disableKey] = !granted;
    if (!granted) {
      // Reload after withdrawal unloads gtag and prevents cookieless pings.
      if (started) win.location.reload();
      return;
    }
    // Keep local previews out of the production Analytics property.
    if (!['www.autolauko.cz', 'autolauko.cz'].includes(win.location.hostname) || started) return;
    started = true;
    win.gtag('consent', 'update', { analytics_storage: 'granted' });
    win.gtag('js', new Date());
    let referrer = '';
    try { const url = new URL(doc.referrer); referrer = url.origin + url.pathname; } catch { /* No referrer. */ }
    win.gtag('config', MEASUREMENT_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: 60 * 60 * 24 * 180,
      page_location: win.location.origin + win.location.pathname,
      page_referrer: referrer,
    });
    const tag = doc.createElement('script');
    tag.async = true;
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
    doc.head.appendChild(tag);
  }

  function trackLink(href) {
    if (!allowed || !started) return;
    if (href.startsWith('tel:') || href.startsWith('mailto:')) {
      win.gtag('event', 'contact_click', { contact_method: href.startsWith('tel:') ? 'phone' : 'email' });
    } else if (href.startsWith('https://www.google.com/maps/dir/')) {
      win.gtag('event', 'directions_click');
    }
  }
  return { updateConsent, trackLink };
}
