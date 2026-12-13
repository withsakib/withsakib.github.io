// tilt.js
// Cards marked data-tilt lean a little toward the mouse (3D).
// It only sets two CSS variables, --rx and --ry (in degrees). The CSS does the rest.
// Skipped for people who prefer reduced motion, and on touch screens.

(function () {
  if (reduceMotion) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  document.querySelectorAll("[data-tilt]").forEach(function (card) {
    const max = card.classList.contains("hero-photo") ? 7 : 5;

    card.addEventListener("pointermove", function (e) {
      const box = card.getBoundingClientRect();
      const px = (e.clientX - box.left) / box.width - 0.5;   // -0.5 .. 0.5
      const py = (e.clientY - box.top) / box.height - 0.5;
      card.style.setProperty("--ry", (px * max * 2).toFixed(2));
      card.style.setProperty("--rx", (py * -max * 2).toFixed(2));
    });
    card.addEventListener("pointerleave", function () {
      card.style.setProperty("--rx", 0);
      card.style.setProperty("--ry", 0);
    });
  });
})();
