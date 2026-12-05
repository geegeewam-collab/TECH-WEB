(function () {
  'use strict';

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  function getConfig() {
    return window.GG_SITE_CONFIG || {};
  }

  /* ── Tawk.to live chat ──────────────────────── */
  function initTawk() {
    var cfg = getConfig();
    if (!cfg.tawkPropertyId || !cfg.tawkWidgetId) return;

    var Tawk_API = window.Tawk_API || {};
    var Tawk_LoadStart = new Date();
    window.Tawk_API = Tawk_API;
    window.Tawk_LoadStart = Tawk_LoadStart;

    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://embed.tawk.to/' + cfg.tawkPropertyId + '/' + cfg.tawkWidgetId;
    s.charset = 'UTF-8';
    s.setAttribute('crossorigin', '*');
    document.head.appendChild(s);
  }

  /* ── Google Analytics 4 ─────────────────────── */
  function initGA4() {
    var cfg = getConfig();
    if (!cfg.ga4MeasurementId) return;

    var gs = document.createElement('script');
    gs.async = true;
    gs.src = 'https://www.googletagmanager.com/gtag/js?id=' + cfg.ga4MeasurementId;
    document.head.appendChild(gs);

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    window.gtag = gtag;
    gtag('js', new Date());
    gtag('config', cfg.ga4MeasurementId, { send_page_view: true });
  }

  /* ── WhatsApp floating button ───────────────── */
  function initWhatsApp() {
    var cfg = getConfig();
    if (!cfg.whatsappNumber) return;

    var msg = encodeURIComponent(cfg.whatsappMessage || 'Hello!');
    var url = 'https://wa.me/' + cfg.whatsappNumber + '?text=' + msg;

    var btn = document.createElement('a');
    btn.href = url;
    btn.target = '_blank';
    btn.rel = 'noopener noreferrer';
    btn.className = 'gg-whatsapp-fab';
    btn.setAttribute('aria-label', 'Chat on WhatsApp');
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">' +
      '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.019-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>' +
      '</svg>';

    var dot = document.createElement('span');
    dot.className = 'gg-whatsapp-fab__pulse';
    btn.appendChild(dot);

    document.body.appendChild(btn);
  }

  /* ── Boot ────────────────────────────────────── */
  initGA4();
  ready(function () {
    initTawk();
    initWhatsApp();
  });
})();
