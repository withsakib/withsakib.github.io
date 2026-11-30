// Small interactions: the glow that follows the mouse on cards,
// and the "Copy email" button.

(function () {
  // --- Card glow -------------------------------------------------------
  // Tells the CSS where the pointer is inside each card (see card-glow.css)
  if (!reduceMotion) {
    document.querySelectorAll(".card-glow").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const box = card.getBoundingClientRect();
        card.style.setProperty("--mx", event.clientX - box.left + "px");
        card.style.setProperty("--my", event.clientY - box.top + "px");
      });
    });
  }

  // --- Hero scroll animation -------------------------------------------
  // As you scroll away from the hero, the photo drifts down a little
  // slower than the page (parallax) and the intro text lifts and fades.
  // Transform + opacity only, so it stays smooth. The entrance animation
  // in motion.css uses fill "backwards" so it hands the transform over
  // to this once it finishes.
  const hero = document.getElementById("home");
  const heroPhoto = document.querySelector(".hero-photo");
  const heroText = document.querySelector(".hero-text");

  if (!reduceMotion && hero && heroPhoto && heroText) {
    let heroWaiting = false;

    function updateHeroOnScroll() {
      heroWaiting = false;
      const y = window.scrollY;
      const heroHeight = hero.offsetHeight;

      if (y > 0 && y < heroHeight) {
        heroPhoto.style.transform = "translateY(" + (y * 0.12).toFixed(1) + "px)";
        heroText.style.transform = "translateY(" + (y * -0.08).toFixed(1) + "px)";
        heroText.style.opacity = Math.max(0, 1 - y / 650).toFixed(2);
      } else {
        heroPhoto.style.transform = "";
        heroText.style.transform = "";
        heroText.style.opacity = "";
      }
    }

    window.addEventListener("scroll", () => {
      if (heroWaiting) return;
      heroWaiting = true;
      requestAnimationFrame(updateHeroOnScroll);
    }, { passive: true });
  }

  // --- Copy email ------------------------------------------------------
  const copyButton = document.getElementById("copy-email");
  if (!copyButton) return;

  const email = "abdullahsakiib@gmail.com";

  // The button is just an icon, so the tooltip text (data-tip) carries the message
  function showCopied() {
    copyButton.classList.add("copied");
    copyButton.setAttribute("data-tip", "Copied!");
    setTimeout(() => {
      copyButton.classList.remove("copied");
      copyButton.setAttribute("data-tip", "Copy email");
    }, 1800);
  }

  copyButton.addEventListener("click", () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      // Show the confirmation either way; some browsers block clipboard access
      navigator.clipboard.writeText(email).then(showCopied, showCopied);
    } else {
      showCopied();
    }
  });
})();
