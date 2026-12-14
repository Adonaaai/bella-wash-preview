/* ==========================================================================
   Bella Wash — Acordeão de serviços (um aberto por vez)
   ========================================================================== */

(function () {
  "use strict";

  var services = Array.prototype.slice.call(document.querySelectorAll("[data-service]"));
  if (!services.length) return;

  function setState(service, open) {
    var trigger = service.querySelector(".service__trigger");
    var panel = service.querySelector(".service__panel");
    if (!trigger || !panel) return;

    service.classList.toggle("is-open", open);
    trigger.setAttribute("aria-expanded", open ? "true" : "false");
    panel.hidden = false;
  }

  services.forEach(function (service) {
    var trigger = service.querySelector(".service__trigger");
    if (!trigger) return;

    setState(service, service.classList.contains("is-open"));

    trigger.addEventListener("click", function () {
      var willOpen = !service.classList.contains("is-open");

      services.forEach(function (other) {
        if (other !== service) setState(other, false);
      });

      setState(service, willOpen);
    });

    trigger.addEventListener("keydown", function (event) {
      var index = services.indexOf(service);
      var target = null;

      if (event.key === "ArrowDown") {
        target = services[(index + 1) % services.length];
      } else if (event.key === "ArrowUp") {
        target = services[(index - 1 + services.length) % services.length];
      } else if (event.key === "Home") {
        target = services[0];
      } else if (event.key === "End") {
        target = services[services.length - 1];
      }

      if (!target) return;
      event.preventDefault();
      var targetTrigger = target.querySelector(".service__trigger");
      if (targetTrigger) targetTrigger.focus();
    });
  });
})();
