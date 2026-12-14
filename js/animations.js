/* ==========================================================================
   Bella Wash — Revelações de scroll e parallax discreto
   ========================================================================== */

(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Revelações ------------------------------------------------------------- */

  var revealables = document.querySelectorAll("[data-reveal]");

  document.querySelectorAll('[data-reveal="stagger"]').forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (child, index) {
      child.style.setProperty("--i", index);
    });
  });

  if (!revealables.length) {
    /* nada a fazer */
  } else if (!("IntersectionObserver" in window) || reduced.matches) {
    revealables.forEach(function (element) {
      element.classList.add("is-visible");
    });
  } else {
    var reveal = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;

          /* Máscaras são observadas pelo contêiner: o clip-path inicial zera
             a área de interseção do próprio elemento e impediria o gatilho. */
          if (entry.target.hasAttribute("data-reveal-host")) {
            Array.prototype.forEach.call(
              entry.target.querySelectorAll('[data-reveal="mask"]'),
              function (mask) {
                mask.classList.add("is-visible");
                /* A máscara só se torna visível agora; garante que a foto
                   preguiçosa comece a carregar junto com a revelação. */
                Array.prototype.forEach.call(
                  mask.querySelectorAll('img[loading="lazy"]'),
                  function (image) {
                    image.loading = "eager";
                  }
                );
              }
            );
          } else {
            entry.target.classList.add("is-visible");
          }

          reveal.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );

    revealables.forEach(function (element) {
      var host = element.parentElement;
      if (element.getAttribute("data-reveal") === "mask" && host) {
        host.setAttribute("data-reveal-host", "");
        reveal.observe(host);
      } else {
        reveal.observe(element);
      }
    });
  }

  /* Parallax suave na foto da experiência ---------------------------------- */

  var parallax = document.querySelector("[data-parallax]");
  if (!parallax || reduced.matches) return;

  var media = window.matchMedia("(min-width: 960px)");
  var frame = null;
  var ticking = false;

  function apply() {
    ticking = false;
    if (!frame) return;

    var rect = frame.getBoundingClientRect();
    var viewport = window.innerHeight || 0;

    if (rect.bottom < 0 || rect.top > viewport) return;

    var progress = (rect.top + rect.height / 2 - viewport / 2) / viewport;
    var offset = Math.max(-22, Math.min(22, progress * -30));

    parallax.style.setProperty("--parallax-y", offset.toFixed(2) + "px");
  }

  function request() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(apply);
  }

  function enable() {
    frame = parallax.parentElement;
    apply();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request, { passive: true });
  }

  function disable() {
    window.removeEventListener("scroll", request);
    window.removeEventListener("resize", request);
    parallax.style.removeProperty("--parallax-y");
    frame = null;
  }

  function sync() {
    if (media.matches && !reduced.matches) {
      enable();
    } else {
      disable();
    }
  }

  sync();
  media.addEventListener("change", sync);
  reduced.addEventListener("change", function () {
    sync();
    if (reduced.matches) {
      revealables.forEach(function (element) {
        element.classList.add("is-visible");
      });
    }
  });
})();
