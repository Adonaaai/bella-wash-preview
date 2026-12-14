/* ==========================================================================
   Bella Wash — Galeria ampliada com <dialog> nativo
   ========================================================================== */

(function () {
  "use strict";

  var dialog = document.getElementById("lightbox");
  var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  if (!dialog || !triggers.length) return;

  var image = dialog.querySelector("[data-lightbox-image]");
  var caption = dialog.querySelector("[data-lightbox-caption]");
  var counter = dialog.querySelector("[data-lightbox-count]");
  var closeBtn = dialog.querySelector("[data-lightbox-close]");
  var prevBtn = dialog.querySelector("[data-lightbox-prev]");
  var nextBtn = dialog.querySelector("[data-lightbox-next]");

  var items = triggers.map(function (trigger, index) {
    return {
      src: trigger.getAttribute("data-full"),
      width: Number(trigger.getAttribute("data-width")) || 1000,
      height: Number(trigger.getAttribute("data-height")) || 1000,
      title: trigger.getAttribute("data-title") || "Bella Wash",
      meta: trigger.getAttribute("data-meta") || "",
      alt: trigger.getAttribute("data-alt") || "",
      index: index
    };
  });

  var current = 0;
  var supportsDialog = typeof dialog.showModal === "function";

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  function render(index) {
    var item = items[index];
    if (!item) return;

    current = index;
    image.src = item.src;
    image.alt = item.alt;
    image.width = item.width;
    image.height = item.height;

    caption.innerHTML = "";
    var strong = document.createElement("strong");
    strong.textContent = item.title;
    caption.appendChild(strong);
    if (item.meta) {
      var meta = document.createElement("span");
      meta.textContent = " — " + item.meta;
      caption.appendChild(meta);
    }

    counter.textContent = pad(index + 1) + " / " + pad(items.length);
  }

  function open(index) {
    render(index);

    if (supportsDialog) {
      dialog.showModal();
    } else {
      window.open(items[index].src, "_blank", "noopener");
    }
  }

  function close() {
    if (supportsDialog && dialog.open) {
      dialog.close();
    }
  }

  function step(direction) {
    var next = (current + direction + items.length) % items.length;
    render(next);
  }

  triggers.forEach(function (trigger, index) {
    trigger.addEventListener("click", function () {
      open(index);
    });
  });

  if (!supportsDialog) return;

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", function () {
    step(-1);
  });
  nextBtn.addEventListener("click", function () {
    step(1);
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) close();
  });

  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  });

  dialog.addEventListener("close", function () {
    document.body.classList.remove("lightbox-open");
  });

  dialog.addEventListener("cancel", function () {
    document.body.classList.remove("lightbox-open");
  });

  var originalShow = dialog.showModal.bind(dialog);
  dialog.showModal = function () {
    originalShow();
    document.body.classList.add("lightbox-open");
  };
})();
