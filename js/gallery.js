/* Gallery filters + lightbox */
(function () {
  "use strict";
  var filters = document.querySelectorAll(".gallery-filter");
  var items = Array.prototype.slice.call(document.querySelectorAll(".masonry-item"));
  var lightbox = document.querySelector(".lightbox");
  var lightboxImg = document.querySelector(".lightbox-img");
  var lightboxCaption = document.querySelector(".lightbox-caption");
  var closeBtn = document.querySelector(".lightbox-close");
  var prevBtn = document.querySelector(".lightbox-prev");
  var nextBtn = document.querySelector(".lightbox-next");
  var visibleItems = items.slice();
  var currentIndex = 0;

  /* stagger fade-in on load */
  items.forEach(function (item, i) {
    setTimeout(function () {
      item.style.opacity = "1";
      item.style.transform = "translateY(0)";
    }, 60 * i);
  });

  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filters.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      var cat = btn.dataset.filter;

      visibleItems = [];
      items.forEach(function (item) {
        var match = cat === "all" || item.dataset.category === cat;
        item.classList.toggle("is-hidden", !match);
        item.classList.toggle("is-shown", match);
        if (match) visibleItems.push(item);
      });
    });
  });

  function openLightbox(item) {
    currentIndex = visibleItems.indexOf(item);
    updateLightbox();
    lightbox.classList.add("is-open");
    document.body.classList.add("nav-open");
  }
  function updateLightbox() {
    var item = visibleItems[currentIndex];
    if (!item) return;
    var img = item.querySelector("img");
    lightboxImg.src = img.src.replace(/\/\d+\/\d+$/, "/1200/900");
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.alt;
  }
  function closeLightbox() {
    lightbox.classList.remove("is-open");
    document.body.classList.remove("nav-open");
  }

  items.forEach(function (item) {
    item.addEventListener("click", function () { openLightbox(item); });
  });
  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  if (prevBtn) prevBtn.addEventListener("click", function () {
    currentIndex = (currentIndex - 1 + visibleItems.length) % visibleItems.length;
    updateLightbox();
  });
  if (nextBtn) nextBtn.addEventListener("click", function () {
    currentIndex = (currentIndex + 1) % visibleItems.length;
    updateLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft" && prevBtn) prevBtn.click();
    if (e.key === "ArrowRight" && nextBtn) nextBtn.click();
  });
})();
