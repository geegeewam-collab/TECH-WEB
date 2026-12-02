(() => {
  "use strict";
  document.documentElement.classList.remove("no-js");

  /* ── Mobile menu ── */
  const menuButton = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-primary-nav]");

  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove("is-open");
      menuButton.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    };
    menuButton.addEventListener("click", () => {
      const willOpen = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", willOpen);
      menuButton.setAttribute("aria-expanded", String(willOpen));
      document.body.classList.toggle("menu-open", willOpen);
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });
    document.addEventListener("click", (e) => {
      if (!nav.contains(e.target) && !menuButton.contains(e.target)) closeMenu();
    });
  }

  /* ── Active nav link ── */
  const currentPath = location.pathname.replace(/index\.html$/, "").replace(/\/$/, "") || "/";
  document.querySelectorAll("[data-nav-link]").forEach((link) => {
    const target = new URL(link.href, location.origin).pathname.replace(/index\.html$/, "").replace(/\/$/, "") || "/";
    if (target === currentPath || (target !== "/" && currentPath.startsWith(target + "/"))) {
      link.setAttribute("aria-current", "page");
    }
  });

  /* ── Scroll reveal ── */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ── Footer year ── */
  document.querySelectorAll("[data-current-year]").forEach((node) => {
    node.textContent = String(new Date().getFullYear());
  });

  /* ── Ticker pause on hover ── */
  document.querySelectorAll(".ticker-track").forEach((track) => {
    track.addEventListener("mouseenter", () => { track.style.animationPlayState = "paused"; });
    track.addEventListener("mouseleave", () => { track.style.animationPlayState = "running"; });
  });

  /* ── Navbar scroll state ── */
  let ticking = false;
  const header = document.querySelector(".nav-shell");
  if (header) {
    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          header.style.borderColor = scrollY > 60
            ? "rgba(245,240,235,.14)"
            : "";
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }
})();
