// main.js — gentle reveal as each page of the portfolio scrolls into view.
(function () {
  "use strict";
  var els = document.querySelectorAll(".page, .cover-inner");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("done");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add("done"); });
  }
})();
