/* Menu category tabs */
(function () {
  "use strict";
  var tabs = document.querySelectorAll(".menu-tab");
  var cats = document.querySelectorAll(".menu-category");

  function activate(id, updateHash) {
    tabs.forEach(function (t) {
      t.classList.toggle("is-active", t.dataset.target === id);
    });
    cats.forEach(function (c) {
      c.classList.toggle("is-active", c.id === id);
    });
    if (updateHash) history.replaceState(null, "", "#" + id);
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      activate(tab.dataset.target, true);
      var top = tab.closest(".menu-tabs").getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: top, behavior: "smooth" });
    });
  });

  var initial = location.hash ? location.hash.replace("#", "") : null;
  if (initial && document.getElementById(initial)) {
    activate(initial, false);
  }
})();
