// scroll3d.js
// 3D movement driven by scrolling: elements marked data-scroll3d lean back as they
// come into view, stand straight in the middle of the screen and tip away as they
// leave (the CSS is at the end of css/motion.css).
// It only sets one CSS variable (--st). One update per frame, and nothing is
// calculated for things that are far off screen. Skipped for reduced motion.

(function () {
  if (reduceMotion) return;

  const items = Array.prototype.slice.call(document.querySelectorAll("[data-scroll3d]"));
  const heroPhoto = document.querySelector(".hero-photo-cut");

  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

  // -1 .. 1: how far the middle of an element is from the middle of the screen
  function position(box, vh) {
    return clamp((box.top + box.height / 2 - vh / 2) / (vh / 2 + Math.min(box.height, vh) / 2), -1, 1);
  }

  let queued = false;

  function update() {
    queued = false;
    const vh = window.innerHeight;
    // Hero portrait drifts slower than the page (parallax) while scrolling away
    if (heroPhoto && window.scrollY < vh) {
      heroPhoto.style.translate = "0 " + (window.scrollY * 0.14).toFixed(1) + "px";
    }

    items.forEach(function (el) {
      const box = el.getBoundingClientRect();
      if (box.bottom < -300 || box.top > vh + 300) return;   // far away: skip
      el.style.setProperty("--st", position(box, vh).toFixed(3));
    });
  }

  function request() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }

  window.addEventListener("scroll", request, { passive: true });
  window.addEventListener("resize", request);
  update();
})();
