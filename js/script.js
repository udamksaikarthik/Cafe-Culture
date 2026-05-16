/* =============================================================
   CAFE CULTURE — Prototype website
   Vanilla JavaScript by Karthik Digital Services
   -------------------------------------------------------------
   Contents:
   1. Sticky header shadow
   2. Mobile navigation toggle
   3. Active nav link on scroll (scrollspy)
   4. Menu accordion (expand / collapse)
   5. Menu category filter chips
   6. Today's opening hours highlight + status banner
   7. Lightbox (menu cards + gallery)
   8. Print menu
   ============================================================= */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {

    /* ---------- 1. STICKY HEADER SHADOW ---------- */
    var header = document.getElementById("siteHeader");
    function onScrollHeader() {
      if (window.scrollY > 10) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    }
    window.addEventListener("scroll", onScrollHeader, { passive: true });
    onScrollHeader();

    /* ---------- 2. MOBILE NAVIGATION TOGGLE ---------- */
    var navToggle = document.getElementById("navToggle");
    var mainNav = document.getElementById("mainNav");

    function closeNav() {
      mainNav.classList.remove("is-open");
      navToggle.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open menu");
    }
    function openNav() {
      mainNav.classList.add("is-open");
      navToggle.classList.add("is-open");
      navToggle.setAttribute("aria-expanded", "true");
      navToggle.setAttribute("aria-label", "Close menu");
    }

    navToggle.addEventListener("click", function () {
      if (mainNav.classList.contains("is-open")) {
        closeNav();
      } else {
        openNav();
      }
    });

    // Close the mobile menu after a link is tapped
    mainNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        closeNav();
      }
    });

    // Close on Escape, and when resizing back to desktop
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeNav();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 820) {
        closeNav();
      }
    });

    /* ---------- 3. ACTIVE NAV LINK ON SCROLL (SCROLLSPY) ---------- */
    var navLinks = Array.prototype.slice.call(
      document.querySelectorAll(".nav-link")
    );
    var sectionIds = navLinks
      .map(function (link) {
        return link.getAttribute("href");
      })
      .filter(function (href) {
        return href && href.charAt(0) === "#";
      });

    function setActiveLink() {
      var pos = window.scrollY + 120;
      var currentId = sectionIds[0];
      sectionIds.forEach(function (id) {
        var sec = document.querySelector(id);
        if (sec && sec.offsetTop <= pos) {
          currentId = id;
        }
      });
      navLinks.forEach(function (link) {
        link.classList.toggle(
          "is-active",
          link.getAttribute("href") === currentId
        );
      });
    }
    window.addEventListener("scroll", setActiveLink, { passive: true });
    setActiveLink();

    /* ---------- 4. MENU ACCORDION ---------- */
    var accItems = Array.prototype.slice.call(
      document.querySelectorAll(".acc-item")
    );

    function openPanel(panel) {
      panel.classList.add("is-open");
      panel.style.maxHeight = panel.scrollHeight + "px";
    }
    function closePanel(panel) {
      panel.classList.remove("is-open");
      panel.style.maxHeight = null;
    }

    accItems.forEach(function (item) {
      var headerBtn = item.querySelector(".acc-header");
      var panel = item.querySelector(".acc-panel");

      // Honour the default-open item from the HTML
      if (headerBtn.getAttribute("aria-expanded") === "true") {
        openPanel(panel);
      }

      headerBtn.addEventListener("click", function () {
        var isOpen = headerBtn.getAttribute("aria-expanded") === "true";
        if (isOpen) {
          headerBtn.setAttribute("aria-expanded", "false");
          closePanel(panel);
        } else {
          headerBtn.setAttribute("aria-expanded", "true");
          openPanel(panel);
        }
      });
    });

    // Keep an open panel's height correct if the viewport changes
    window.addEventListener("resize", function () {
      accItems.forEach(function (item) {
        var panel = item.querySelector(".acc-panel");
        if (panel.classList.contains("is-open")) {
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });

    /* ---------- 5. MENU CATEGORY FILTER CHIPS ---------- */
    var chips = Array.prototype.slice.call(
      document.querySelectorAll(".menu-filters .chip")
    );

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var filter = chip.getAttribute("data-filter");

        chips.forEach(function (c) {
          c.classList.toggle("is-active", c === chip);
        });

        accItems.forEach(function (item) {
          var match =
            filter === "all" || item.getAttribute("data-cat") === filter;
          item.classList.toggle("is-hidden", !match);

          // Recalculate height for any open & visible panel
          var panel = item.querySelector(".acc-panel");
          if (match && panel.classList.contains("is-open")) {
            panel.style.maxHeight = panel.scrollHeight + "px";
          }
        });
      });
    });

    /* ---------- 6. TODAY'S OPENING HOURS ---------- */
    // Hours in 24h decimal: open at 9.0; close 17.0 Mon–Sat, 15.5 Sunday
    var HOURS = {
      0: { open: 9, close: 15.5, label: "9:00am – 3:30pm" }, // Sunday
      1: { open: 9, close: 17, label: "9:00am – 5:00pm" },
      2: { open: 9, close: 17, label: "9:00am – 5:00pm" },
      3: { open: 9, close: 17, label: "9:00am – 5:00pm" },
      4: { open: 9, close: 17, label: "9:00am – 5:00pm" },
      5: { open: 9, close: 17, label: "9:00am – 5:00pm" },
      6: { open: 9, close: 17, label: "9:00am – 5:00pm" }
    };

    var now = new Date();
    var todayIndex = now.getDay();
    var nowDecimal = now.getHours() + now.getMinutes() / 60;
    var today = HOURS[todayIndex];
    var banner = document.getElementById("todayBanner");

    // Highlight today's row in the table
    var todayRow = document.querySelector(
      '#hoursTable tr[data-day="' + todayIndex + '"]'
    );
    if (todayRow) {
      todayRow.classList.add("is-today");
    }

    // Build the status banner message
    if (banner && today) {
      var message;
      if (nowDecimal < today.open) {
        message = "Closed now · Opens today at " + formatTime(today.open);
      } else if (nowDecimal >= today.close) {
        var tomorrow = HOURS[(todayIndex + 1) % 7];
        message =
          "Closed now · Opens tomorrow at " + formatTime(tomorrow.open);
      } else {
        message = "Open now · Today: " + today.label;
      }
      banner.textContent = message;
    }

    function formatTime(decimal) {
      var h = Math.floor(decimal);
      var m = Math.round((decimal - h) * 60);
      var suffix = h >= 12 ? "pm" : "am";
      var h12 = h % 12;
      if (h12 === 0) h12 = 12;
      return h12 + ":" + (m < 10 ? "0" + m : m) + suffix;
    }

    /* ---------- 7. LIGHTBOX (menu cards + gallery) ---------- */
    var lightbox = document.getElementById("lightbox");
    var lightboxImg = document.getElementById("lightboxImg");
    var lightboxCaption = document.getElementById("lightboxCaption");
    var lightboxClose = document.getElementById("lightboxClose");
    var lightboxPrev = document.getElementById("lightboxPrev");
    var lightboxNext = document.getElementById("lightboxNext");

    var zoomables = Array.prototype.slice.call(
      document.querySelectorAll(".menucard, .gallery-item")
    );
    var currentIndex = 0;

    function showImage(index) {
      if (index < 0) index = zoomables.length - 1;
      if (index >= zoomables.length) index = 0;
      currentIndex = index;
      var trigger = zoomables[currentIndex];
      var src = trigger.getAttribute("data-img");
      var caption = trigger.getAttribute("data-caption") || "";
      lightboxImg.setAttribute("src", src);
      lightboxImg.setAttribute("alt", caption);
      lightboxCaption.textContent = caption;
    }

    function openLightbox(index) {
      showImage(index);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      lightboxClose.focus();
    }
    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    zoomables.forEach(function (el, i) {
      el.addEventListener("click", function () {
        openLightbox(i);
      });
    });

    lightboxClose.addEventListener("click", closeLightbox);
    lightboxPrev.addEventListener("click", function () {
      showImage(currentIndex - 1);
    });
    lightboxNext.addEventListener("click", function () {
      showImage(currentIndex + 1);
    });

    // Click on the dark backdrop closes the viewer
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    // Keyboard controls
    document.addEventListener("keydown", function (e) {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showImage(currentIndex - 1);
      if (e.key === "ArrowRight") showImage(currentIndex + 1);
    });

    /* ---------- 8. PRINT MENU ---------- */
    var printBtn = document.getElementById("printMenuBtn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        // Expand every panel so the printed menu is complete
        accItems.forEach(function (item) {
          item.classList.remove("is-hidden");
          var headerBtn = item.querySelector(".acc-header");
          var panel = item.querySelector(".acc-panel");
          headerBtn.setAttribute("aria-expanded", "true");
          openPanel(panel);
        });
        window.print();
      });
    }
  });
})();
