/* ==========================================================================
   Bella Wash — Contato centralizado
   Aplica WhatsApp, telefone e mapa a partir de BELLA_WASH_CONFIG.
   ========================================================================== */

(function () {
  "use strict";

  var config = window.BELLA_WASH_CONFIG;
  if (!config) return;

  var whatsappBase = "https://wa.me/" + config.whatsappNumber;

  function whatsappUrl(message) {
    return whatsappBase + "?text=" + encodeURIComponent(message);
  }

  document.querySelectorAll("[data-wa]").forEach(function (link) {
    var service = link.getAttribute("data-service");
    var custom = link.getAttribute("data-wa-message");
    var message = custom
      ? custom
      : service
        ? config.whatsappServiceMessage.replace("{servico}", service)
        : config.whatsappMessage;

    link.href = whatsappUrl(message);
    link.target = "_blank";
    link.rel = "noopener";
  });

  document.querySelectorAll("[data-phone-link]").forEach(function (link) {
    link.href = "tel:+" + config.whatsappNumber;
  });

  document.querySelectorAll("[data-phone-display]").forEach(function (node) {
    node.textContent = config.whatsappDisplay;
  });

  document.querySelectorAll("[data-instagram]").forEach(function (link) {
    link.href = config.instagramUrl;
    link.target = "_blank";
    link.rel = "noopener";
  });

  document.querySelectorAll("[data-maps]").forEach(function (link) {
    link.href = config.mapsUrl;
    link.target = "_blank";
    link.rel = "noopener";
  });
})();
