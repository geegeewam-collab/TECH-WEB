(() => {
  "use strict";

  const config = window.GG_SITE_CONFIG || {};

  const initGA4 = () => {
    const measurementId = String(config.ga4MeasurementId || "").trim();
    if (!measurementId) return;

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }
    window.gtag = window.gtag || gtag;
    window.gtag("js", new Date());
    window.gtag("config", measurementId);
  };

  const initTawk = () => {
    const propertyId = String(config.tawkPropertyId || "").trim();
    const widgetId = String(config.tawkWidgetId || "").trim();
    if (!propertyId || !widgetId) return;

    window.Tawk_API = window.Tawk_API || {};
    window.Tawk_LoadStart = new Date();

    const script = document.createElement("script");
    script.async = true;
    script.src = `https://embed.tawk.to/${encodeURIComponent(propertyId)}/${encodeURIComponent(widgetId)}`;
    script.charset = "UTF-8";
    script.setAttribute("crossorigin", "*");
    const firstScript = document.getElementsByTagName("script")[0];
    if (firstScript && firstScript.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript);
    } else {
      document.head.appendChild(script);
    }
  };

  const initWhatsApp = () => {
    const number = String(config.whatsappNumber || "").replace(/[^\d]/g, "");
    if (!number) return;

    const message = String(config.whatsappMessage || "").trim();
    const href = `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

    const link = document.createElement("a");
    link.className = "gg-whatsapp-fab";
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "Chat with us on WhatsApp");
    link.innerHTML = `
      <span class="gg-whatsapp-fab__pulse" aria-hidden="true"></span>
      <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M16 3C9.373 3 4 8.149 4 14.5c0 2.022.557 3.996 1.615 5.735L4.5 27.5l7.46-1.957A12.37 12.37 0 0 0 16 26c6.627 0 12-5.149 12-11.5S22.627 3 16 3zm0 20.9c-1.786 0-3.537-.47-5.063-1.36l-.363-.207-4.428 1.162 1.182-4.2-.236-.38A9.34 9.34 0 0 1 5.6 14.5c0-5.197 4.665-9.426 10.4-9.426 5.735 0 10.4 4.229 10.4 9.426 0 5.197-4.665 9.426-10.4 9.426zm5.7-7.047c-.312-.15-1.847-.886-2.133-.987-.286-.1-.494-.15-.702.15-.208.3-.806.987-.988 1.19-.182.202-.364.227-.676.076-.312-.151-1.318-.47-2.51-1.5-.928-.8-1.554-1.788-1.736-2.09-.182-.3-.02-.463.137-.613.14-.135.312-.352.468-.528.156-.176.208-.302.312-.503.104-.201.052-.377-.026-.528-.078-.151-.702-1.64-.962-2.247-.253-.59-.51-.51-.702-.52l-.598-.01c-.208 0-.546.076-.832.377-.286.3-1.092 1.035-1.092 2.525 0 1.49 1.118 2.93 1.274 3.133.156.201 2.2 3.26 5.33 4.57.745.312 1.326.498 1.779.638.748.23 1.429.198 1.967.12.6-.087 1.847-.732 2.107-1.44.26-.707.26-1.314.182-1.44-.078-.126-.286-.201-.598-.352z"/>
      </svg>
    `;

    document.body.appendChild(link);
  };

  initGA4();

  const onReady = () => {
    initTawk();
    initWhatsApp();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", onReady, { once: true });
  } else {
    onReady();
  }
})();
