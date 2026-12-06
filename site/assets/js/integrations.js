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

  /* ── WhatsApp contact-page link (static, not floating) ───── */
  function initWhatsAppLink() {
    var cfg = getConfig();
    var block = document.querySelector('[data-whatsapp-block]');
    var link = document.querySelector('[data-whatsapp-link]');
    if (!block || !link || !cfg.whatsappNumber) return;

    var msg = encodeURIComponent(cfg.whatsappMessage || 'Hello!');
    link.href = 'https://wa.me/' + cfg.whatsappNumber + '?text=' + msg;
    block.hidden = false;
  }

  /* ── Boot ────────────────────────────────────── */
  ready(function () {
    initTawk();
    initWhatsAppLink();
  });
})();
