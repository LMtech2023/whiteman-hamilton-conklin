(function () {
  "use strict";

  var NAV_BREAKPOINT = 1500;

  var body = document.body;
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("primary-nav");
  var overlay = document.getElementById("nav-overlay");
  var chromeRoot = document.querySelector("[data-site-chrome]");

  if (!toggle || !nav || !overlay) {
    return;
  }

  function isDesktop() {
    return window.matchMedia("(min-width: " + (NAV_BREAKPOINT + 0.02) + "px)").matches;
  }

  function setOpen(open) {
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
    nav.setAttribute("aria-hidden", isDesktop() ? "false" : open ? "false" : "true");
    overlay.classList.toggle("is-active", open);
    overlay.hidden = !open;
    overlay.setAttribute("aria-hidden", open ? "false" : "true");
    body.classList.toggle("is-nav-open", open);
  }

  function closeMenu() {
    setOpen(false);
  }

  function openMenu() {
    setOpen(true);
  }

  function toggleMenu() {
    var isOpen = toggle.getAttribute("aria-expanded") === "true";
    setOpen(!isOpen);
  }

  toggle.addEventListener("click", toggleMenu);

  overlay.addEventListener("click", closeMenu);

  nav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("resize", function () {
    if (isDesktop()) {
      closeMenu();
      nav.setAttribute("aria-hidden", "false");
    } else if (toggle.getAttribute("aria-expanded") !== "true") {
      nav.setAttribute("aria-hidden", "true");
    }
  });

  // Initial ARIA state for mobile
  if (!isDesktop()) {
    nav.setAttribute("aria-hidden", "true");
  }

  function updateSiteChromeHeight() {
    if (!chromeRoot) {
      return;
    }

    var height = chromeRoot.getBoundingClientRect().height;
    document.documentElement.style.setProperty(
      "--site-chrome-height",
      Math.ceil(height) + "px"
    );
  }

  updateSiteChromeHeight();

  if (typeof ResizeObserver !== "undefined" && chromeRoot) {
    var observer = new ResizeObserver(function () {
      updateSiteChromeHeight();
    });
    observer.observe(chromeRoot);
  }

  window.addEventListener("resize", updateSiteChromeHeight);
  window.addEventListener("load", updateSiteChromeHeight);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(updateSiteChromeHeight).catch(function () {});
  }
})();
