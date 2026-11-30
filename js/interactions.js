// interactions.js
// Three small interactions, each in its own function:
//   1. the glow that follows the mouse over cards
//   2. the hero moving a little as you scroll away from it
//   3. the "Copy email" button

(function () {
  // ---------- 1. Card glow ----------
  // Tells the CSS where the mouse is inside each card (see css/components/card-glow.css)
  function setUpCardGlow() {
    document.querySelectorAll(".card-glow").forEach(function (card) {
      card.addEventListener("pointermove", function (event) {
        const box = card.getBoundingClientRect();
        card.style.setProperty("--mx", event.clientX - box.left + "px");
        card.style.setProperty("--my", event.clientY - box.top + "px");
      });
    });
  }

  // ---------- 2. Hero scroll effect ----------
  // As you scroll away from the hero, the photo moves down a little slower than the
  // page and the text moves up and fades out. Only transform and opacity change,
  // so it stays smooth. The entrance animation in motion.css uses "backwards"
  // so it hands the transform over to this code when it finishes.
  function setUpHeroScroll() {
    const hero = document.getElementById("home");
    const heroPhoto = document.querySelector(".hero-photo");
    const heroText = document.querySelector(".hero-text");
    if (!hero || !heroPhoto || !heroText) return;

    let updateQueued = false;

    function updateHero() {
      updateQueued = false;
      const scrollY = window.scrollY;
      const heroHeight = hero.offsetHeight;

      if (scrollY > 0 && scrollY < heroHeight) {
        // Still on the hero: move the photo and the text
        heroPhoto.style.transform = "translateY(" + (scrollY * 0.12).toFixed(1) + "px)";
        heroText.style.transform = "translateY(" + (scrollY * -0.08).toFixed(1) + "px)";
        heroText.style.opacity = Math.max(0, 1 - scrollY / 650).toFixed(2);
      } else {
        // At the very top, or past the hero: put everything back
        heroPhoto.style.transform = "";
        heroText.style.transform = "";
        heroText.style.opacity = "";
      }
    }

    // One update per frame, same idea as in header.js
    window.addEventListener("scroll", function () {
      if (updateQueued) return;
      updateQueued = true;
      requestAnimationFrame(updateHero);
    }, { passive: true });
  }

  // ---------- 3. Copy email button ----------
  function setUpCopyEmail() {
    const copyButton = document.getElementById("copy-email");
    if (!copyButton) return;

    const email = "abdullahsakiib@gmail.com";

    // The button is only an icon, so the tooltip (data-tip) carries the message
    function showCopied() {
      copyButton.classList.add("copied");
      copyButton.setAttribute("data-tip", "Copied!");

      // Go back to normal after a moment
      setTimeout(function () {
        copyButton.classList.remove("copied");
        copyButton.setAttribute("data-tip", "Copy email");
      }, 1800);
    }

    copyButton.addEventListener("click", function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        // Show "Copied!" even if the copy fails, because some browsers block clipboard access
        navigator.clipboard.writeText(email).then(showCopied, showCopied);
      } else {
        showCopied();
      }
    });
  }

  // ---------- Start everything ----------
  // The two mouse and scroll effects are skipped for people who want less motion
  if (!reduceMotion) {
    setUpCardGlow();
    setUpHeroScroll();
  }

  setUpCopyEmail();
})();
