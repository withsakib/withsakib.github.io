// reveal.js
// Scroll reveal: elements with data-reveal fade in once, the first time they scroll
// into view. The look of it is in css/motion.css. This file only adds the classes.

(function () {
  const items = document.querySelectorAll("[data-reveal]");

  function showItem(item) {
    item.classList.add("visible");

    // When the fade-in is finished, add "done". That switches the item to
    // its faster hover transitions (see motion.css).
    setTimeout(function () {
      item.classList.add("done");
    }, 1000);
  }

  // Visitor wants less motion, or the browser is too old for IntersectionObserver:
  // skip the animation and show everything straight away
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach(showItem);
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;

      showItem(entry.target);
      observer.unobserve(entry.target);   // only once, so it never hides again
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });

  items.forEach(function (item) {
    observer.observe(item);
  });
})();
