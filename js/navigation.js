/* ==========================================================================
   Bella Wash — Header, menu móvel e navegação
   ========================================================================== */

(function () {
  "use strict";

  var body = document.body;
  var header = document.querySelector("[data-header]");
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");
  var label = document.querySelector("[data-menu-label]");
  var desktop = window.matchMedia("(min-width: 1024px)");

  /* Header: estado ao rolar ------------------------------------------------ */

  var scrolling = false;

  function updateHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 24);
    scrolling = false;
  }

  window.addEventListener(
    "scroll",
    function () {
      if (scrolling) return;
      scrolling = true;
      window.requestAnimationFrame(updateHeader);
    },
    { passive: true }
  );

  updateHeader();

  /* Menu móvel ------------------------------------------------------------- */

  if (!toggle || !menu) return;

  function isOpen() {
    return menu.classList.contains("is-open");
  }

  function openMenu() {
    menu.classList.add("is-open");
    menu.removeAttribute("inert");
    menu.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Fechar menu");
    if (label) label.textContent = "Fechar";
    body.classList.add("menu-open");

    var first = menu.querySelector(".mobile-menu__link");
    if (first) first.focus({ preventScroll: true });
  }

  function closeMenu(restoreFocus) {
    if (!isOpen()) return;
    menu.classList.remove("is-open");
    menu.setAttribute("inert", "");
    menu.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
    if (label) label.textContent = "Menu";
    body.classList.remove("menu-open");
    if (restoreFocus) toggle.focus({ preventScroll: true });
  }

  toggle.addEventListener("click", function () {
    if (isOpen()) {
      closeMenu(true);
    } else {
      openMenu();
    }
  });

  menu.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      closeMenu(false);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (!isOpen()) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu(true);
      return;
    }

    if (event.key !== "Tab") return;

    var focusable = menu.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable.length) return;

    var first = focusable[0];
    var last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  desktop.addEventListener("change", function (event) {
    if (event.matches) closeMenu(false);
  });

  /* Navegação: seção ativa ------------------------------------------------ */

  var sections = [];
  document.querySelectorAll("main section[id]").forEach(function (section) {
    sections.push(section);
  });

  if ("IntersectionObserver" in window && sections.length) {
    var navLinks = document.querySelectorAll(".nav__link");

    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            link.classList.toggle(
              "is-active",
              link.getAttribute("href") === "#" + entry.target.id
            );
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach(function (section) {
      spy.observe(section);
    });
  }
})();
