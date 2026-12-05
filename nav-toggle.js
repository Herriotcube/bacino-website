// Seasonal look (Christmas logo, festive specials button, festive photos):
// on until the end of 4 Jan 2027 (SGT), then everything reverts by itself.
(function () {
  if (Date.now() >= Date.parse("2027-01-04T23:59:59+08:00")) return;
  document.documentElement.classList.add("festive");
  [].forEach.call(document.querySelectorAll(".nav-logo"), function (img) {
    img.src = img.getAttribute("src").replace("bacino-logo-small.png", "bacino-logo-christmas.png");
    img.alt = "Bacino wax seal wearing a Santa hat";
  });
  [].forEach.call(document.querySelectorAll("img[data-festive-src]"), function (img) {
    img.src = img.getAttribute("data-festive-src");
    if (img.hasAttribute("data-festive-alt")) img.alt = img.getAttribute("data-festive-alt");
  });
})();

(function () {
  "use strict";
  var toggle = document.getElementById("navToggle");
  var links = document.getElementById("navLinks");
  var closeBtn = document.getElementById("navClose");
  var overlay = document.getElementById("navOverlay");
  if (!toggle || !links || !overlay) return;

  function openDrawer() {
    links.classList.add("open");
    overlay.classList.add("open");
    toggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeDrawer() {
    links.classList.remove("open");
    overlay.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  toggle.addEventListener("click", function () {
    if (links.classList.contains("open")) closeDrawer();
    else openDrawer();
  });
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);
  links.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeDrawer);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeDrawer();
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 1080) closeDrawer();
  });
})();
