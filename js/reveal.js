// Scroll reveal: elements marked with data-reveal fade in once, the first
// time they scroll into view. The styling lives in css/motion.css; this file
// only adds the classes.

(function () {
  const items = document.querySelectorAll("[data-reveal]");

  // After the fade-in has finished we add "done", which switches the element
  // to its faster hover transition (see motion.css).
  function markDone(el) {
    setTimeout(() => el.classList.add("done"), 1000);
  }

  function show(el) {
    el.classList.add("visible");
    markDone(el);
  }

  // Reduced motion, or a browser without IntersectionObserver:
  // skip the animation and show everything straight away
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach(show);
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      show(entry.target);
      observer.unobserve(entry.target);   // one time only, never re-hides
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });

  items.forEach((el) => observer.observe(el));
})();
