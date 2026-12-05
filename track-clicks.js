/* Booking-click tracking: sends named events to the Google Analytics tag already on every page.
   Events (visible in GA4 under Reports > Engagement > Events):
     reserve_modal_open   - a Book/Reserve button on the homepage opened the booking pop-up
     reserve_google_click - a click that goes to Google's booking system (the pop-up's
                            "Continue with Google Reservations" button, or a direct Reserve link on other pages)
   Parameters: click_location (where on the page), link_text (button label).
   No personal data is collected. */
(function () {
  "use strict";

  var SELECTOR = '.reserve-btn, .reserve-cta, a[href^="https://www.google.com/maps/reserve"]';

  function send(name, params) {
    try {
      if (typeof window.gtag === "function") window.gtag("event", name, params);
    } catch (e) { /* never break the page for analytics */ }
  }

  function clean(s, n) {
    return String(s || "").replace(/\s+/g, " ").trim().slice(0, n || 60);
  }

  function locationOf(el) {
    if (el.closest("#nav")) return "nav";
    if (el.closest(".reserve-modal")) return "booking_popup";
    var slide = el.closest(".hero-slide");
    if (slide) {
      if (slide.classList.contains("hero-slide-promo")) return "hero_anniversary_banner";
      var t = clean((slide.querySelector("h1") || {}).textContent, 40).toLowerCase();
      if (t.indexOf("natale") > -1) return "hero_christmas";
      if (t.indexOf("turin") > -1) return "hero_intro";
      if (t.indexOf("happy hour") > -1) return "hero_happy_hour";
      if (t.indexOf("take a taste") > -1) return "hero_takeaway";
      return "hero_other";
    }
    if (el.closest(".faq-answer-row, #faq")) return "faq";
    if (el.closest("footer")) return "footer";
    var sec = el.closest("section[id], header[id]");
    if (sec && sec.id) return sec.id;
    if (el.closest(".club-hero, .club-form-section, .club-info-strip")) return "club_88_page";
    return "page_content";
  }

  // Capture phase so we still see clicks inside the booking pop-up (it stops propagation on bubble).
  document.addEventListener("click", function (e) {
    var el = e.target && e.target.closest ? e.target.closest(SELECTOR) : null;
    if (!el) return;

    var hasModal = !!document.getElementById("reserve-overlay");
    var opensModal = hasModal && el.classList.contains("reserve-btn");

    send(opensModal ? "reserve_modal_open" : "reserve_google_click", {
      click_location: locationOf(el),
      link_text: clean(el.textContent)
    });
  }, true);
})();
